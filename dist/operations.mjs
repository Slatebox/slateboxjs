import { SHAPE_LIMITS as sn, prepareShape as zn, storeCustomShape as di } from "./shapes.mjs";
import { N as fi } from "./NoteDefaults-5akIqTtM.mjs";
var pi = Object.create, De = Object.defineProperty, mi = Object.getOwnPropertyDescriptor, gi = Object.getOwnPropertyNames, yi = Object.getPrototypeOf, bi = Object.prototype.hasOwnProperty, k = (t, e) => () => (e || (t((e = { exports: {} }).exports, e), t = null), e.exports), oe = (t, e) => {
  let n = {};
  for (var r in t)
    De(n, r, {
      get: t[r],
      enumerable: !0
    });
  return De(n, Symbol.toStringTag, { value: "Module" }), n;
}, wi = (t, e, n, r) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (var s = gi(e), i = 0, o = s.length, a; i < o; i++)
      a = s[i], !bi.call(t, a) && a !== n && De(t, a, {
        get: ((u) => e[u]).bind(null, a),
        enumerable: !(r = mi(e, a)) || r.enumerable
      });
  return t;
}, vi = (t, e, n) => (n = t != null ? pi(yi(t)) : {}, wi(De(n, "default", {
  value: t,
  enumerable: !0
}), t));
const wn = {}, Br = [];
function A(t, e) {
  if (Array.isArray(t)) {
    for (const n of t) A(n, e);
    return;
  }
  if (typeof t == "object") {
    for (const n in t) A(n, t[n]);
    return;
  }
  Yr(Object.getOwnPropertyNames(e)), wn[t] = Object.assign(wn[t] || {}, e);
}
function st(t) {
  return wn[t] || {};
}
function xi() {
  return [...new Set(Br)];
}
function Yr(t) {
  Br.push(...t);
}
var Dt = /* @__PURE__ */ k((t, e) => {
  e.exports = function(n) {
    try {
      return !!n();
    } catch {
      return !0;
    }
  };
}), Ge = /* @__PURE__ */ k((t, e) => {
  var n = Dt();
  e.exports = !n(function() {
    var r = function() {
    }.bind();
    return typeof r != "function" || r.hasOwnProperty("prototype");
  });
}), Gt = /* @__PURE__ */ k((t, e) => {
  var n = Ge(), r = Function.prototype, s = r.call, i = n && r.bind.bind(s, s);
  e.exports = n ? i : function(o) {
    return function() {
      return s.apply(o, arguments);
    };
  };
}), Fr = /* @__PURE__ */ k((t, e) => {
  var n = Gt();
  e.exports = n({}.isPrototypeOf);
}), kt = /* @__PURE__ */ k((t, e) => {
  var n = function(r) {
    return r && r.Math === Math && r;
  };
  e.exports = n(typeof globalThis == "object" && globalThis) || n(typeof window == "object" && window) || n(typeof self == "object" && self) || n(typeof global == "object" && global) || n(typeof t == "object" && t) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), _i = /* @__PURE__ */ k((t, e) => {
  var n = Ge(), r = Function.prototype, s = r.apply, i = r.call;
  e.exports = typeof Reflect == "object" && Reflect.apply || (n ? i.bind(s) : function() {
    return i.apply(s, arguments);
  });
}), Xe = /* @__PURE__ */ k((t, e) => {
  var n = Gt(), r = n({}.toString), s = n("".slice);
  e.exports = function(i) {
    return s(r(i), 8, -1);
  };
}), Hr = /* @__PURE__ */ k((t, e) => {
  var n = Xe(), r = Gt();
  e.exports = function(s) {
    if (n(s) === "Function") return r(s);
  };
}), qt = /* @__PURE__ */ k((t, e) => {
  var n = typeof document == "object" && document.all;
  e.exports = typeof n > "u" && n !== void 0 ? function(r) {
    return typeof r == "function" || r === n;
  } : function(r) {
    return typeof r == "function";
  };
}), xe = /* @__PURE__ */ k((t, e) => {
  var n = Dt();
  e.exports = !n(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), Bn = /* @__PURE__ */ k((t, e) => {
  var n = Ge(), r = Function.prototype.call;
  e.exports = n ? r.bind(r) : function() {
    return r.apply(r, arguments);
  };
}), ki = /* @__PURE__ */ k((t) => {
  var e = {}.propertyIsEnumerable, n = Object.getOwnPropertyDescriptor, r = n && !e.call({ 1: 2 }, 1);
  t.f = r ? function(i) {
    var o = n(this, i);
    return !!o && o.enumerable;
  } : e;
}), Ur = /* @__PURE__ */ k((t, e) => {
  e.exports = function(n, r) {
    return {
      enumerable: !(n & 1),
      configurable: !(n & 2),
      writable: !(n & 4),
      value: r
    };
  };
}), Si = /* @__PURE__ */ k((t, e) => {
  var n = Gt(), r = Dt(), s = Xe(), i = Object, o = n("".split);
  e.exports = r(function() {
    return !i("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return s(a) === "String" ? o(a, "") : i(a);
  } : i;
}), Gr = /* @__PURE__ */ k((t, e) => {
  e.exports = function(n) {
    return n == null;
  };
}), Yn = /* @__PURE__ */ k((t, e) => {
  var n = Gr(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("Can't call method on " + s);
    return s;
  };
}), Xr = /* @__PURE__ */ k((t, e) => {
  var n = Si(), r = Yn();
  e.exports = function(s) {
    return n(r(s));
  };
}), _e = /* @__PURE__ */ k((t, e) => {
  var n = qt();
  e.exports = function(r) {
    return typeof r == "object" ? r !== null : n(r);
  };
}), Fn = /* @__PURE__ */ k((t, e) => {
  e.exports = {};
}), Oi = /* @__PURE__ */ k((t, e) => {
  var n = Fn(), r = kt(), s = qt(), i = function(o) {
    return s(o) ? o : void 0;
  };
  e.exports = function(o, a) {
    return arguments.length < 2 ? i(n[o]) || i(r[o]) : n[o] && n[o][a] || r[o] && r[o][a];
  };
}), $i = /* @__PURE__ */ k((t, e) => {
  var n = kt().navigator, r = n && n.userAgent;
  e.exports = r ? String(r) : "";
}), Ti = /* @__PURE__ */ k((t, e) => {
  var n = kt(), r = $i(), s = n.process, i = n.Deno, o = s && s.versions || i && i.version, a = o && o.v8, u, d;
  a && (u = a.split("."), d = u[0] > 0 && u[0] < 4 ? 1 : +(u[0] + u[1])), !d && r && (u = r.match(/Edge\/(\d+)/), (!u || u[1] >= 74) && (u = r.match(/Chrome\/(\d+)/), u && (d = +u[1]))), e.exports = d;
}), Vr = /* @__PURE__ */ k((t, e) => {
  var n = Ti(), r = Dt(), s = kt().String;
  e.exports = !!Object.getOwnPropertySymbols && !r(function() {
    var i = Symbol("symbol detection");
    return !s(i) || !(Object(i) instanceof Symbol) || !Symbol.sham && n && n < 41;
  });
}), Wr = /* @__PURE__ */ k((t, e) => {
  var n = Vr();
  e.exports = n && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), Kr = /* @__PURE__ */ k((t, e) => {
  var n = Oi(), r = qt(), s = Fr(), i = Wr(), o = Object;
  e.exports = i ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var u = n("Symbol");
    return r(u) && s(u.prototype, o(a));
  };
}), Ei = /* @__PURE__ */ k((t, e) => {
  var n = String;
  e.exports = function(r) {
    try {
      return n(r);
    } catch {
      return "Object";
    }
  };
}), Zr = /* @__PURE__ */ k((t, e) => {
  var n = qt(), r = Ei(), s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not a function");
  };
}), Ii = /* @__PURE__ */ k((t, e) => {
  var n = Zr(), r = Gr();
  e.exports = function(s, i) {
    var o = s[i];
    return r(o) ? void 0 : n(o);
  };
}), Ai = /* @__PURE__ */ k((t, e) => {
  var n = Bn(), r = qt(), s = _e(), i = TypeError;
  e.exports = function(o, a) {
    var u, d;
    if (a === "string" && r(u = o.toString) && !s(d = n(u, o)) || r(u = o.valueOf) && !s(d = n(u, o)) || a !== "string" && r(u = o.toString) && !s(d = n(u, o))) return d;
    throw new i("Can't convert object to primitive value");
  };
}), Mi = /* @__PURE__ */ k((t, e) => {
  e.exports = !0;
}), Ni = /* @__PURE__ */ k((t, e) => {
  var n = kt(), r = Object.defineProperty;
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
}), Jr = /* @__PURE__ */ k((t, e) => {
  var n = Mi(), r = kt(), s = Ni(), i = "__core-js_shared__", o = e.exports = r[i] || s(i, {});
  (o.versions || (o.versions = [])).push({
    version: "3.49.0",
    mode: n ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), Pi = /* @__PURE__ */ k((t, e) => {
  var n = Jr();
  e.exports = function(r, s) {
    return n[r] || (n[r] = s || {});
  };
}), Ci = /* @__PURE__ */ k((t, e) => {
  var n = Yn(), r = Object;
  e.exports = function(s) {
    return r(n(s));
  };
}), Hn = /* @__PURE__ */ k((t, e) => {
  var n = Gt(), r = Ci(), s = n({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(o, a) {
    return s(r(o), a);
  };
}), ji = /* @__PURE__ */ k((t, e) => {
  var n = Gt(), r = 0, s = Math.random(), i = n(1.1.toString);
  e.exports = function(o) {
    return "Symbol(" + (o === void 0 ? "" : o) + ")_" + i(++r + s, 36);
  };
}), ke = /* @__PURE__ */ k((t, e) => {
  var n = kt(), r = Pi(), s = Hn(), i = ji(), o = Vr(), a = Wr(), u = n.Symbol, d = r("wks"), f = a ? u.for || u : u && u.withoutSetter || i;
  e.exports = function(c) {
    return s(d, c) || (d[c] = o && s(u, c) ? u[c] : f("Symbol." + c)), d[c];
  };
}), Li = /* @__PURE__ */ k((t, e) => {
  var n = Bn(), r = _e(), s = Kr(), i = Ii(), o = Ai(), a = ke(), u = TypeError, d = a("toPrimitive");
  e.exports = function(f, c) {
    if (!r(f) || s(f)) return f;
    var l = i(f, d), h;
    if (l) {
      if (c === void 0 && (c = "default"), h = n(l, f, c), !r(h) || s(h)) return h;
      throw new u("Can't convert object to primitive value");
    }
    return c === void 0 && (c = "number"), o(f, c);
  };
}), Qr = /* @__PURE__ */ k((t, e) => {
  var n = Li(), r = Kr();
  e.exports = function(s) {
    var i = n(s, "string");
    return r(i) ? i : i + "";
  };
}), Ri = /* @__PURE__ */ k((t, e) => {
  var n = kt(), r = _e(), s = n.document, i = r(s) && r(s.createElement);
  e.exports = function(o) {
    return i ? s.createElement(o) : {};
  };
}), ts = /* @__PURE__ */ k((t, e) => {
  var n = xe(), r = Dt(), s = Ri();
  e.exports = !n && !r(function() {
    return Object.defineProperty(s("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), Di = /* @__PURE__ */ k((t) => {
  var e = xe(), n = Bn(), r = ki(), s = Ur(), i = Xr(), o = Qr(), a = Hn(), u = ts(), d = Object.getOwnPropertyDescriptor;
  t.f = e ? d : function(c, l) {
    if (c = i(c), l = o(l), u) try {
      return d(c, l);
    } catch {
    }
    if (a(c, l)) return s(!n(r.f, c, l), c[l]);
  };
}), qi = /* @__PURE__ */ k((t, e) => {
  var n = Dt(), r = qt(), s = /#|\.prototype\./, i = function(f, c) {
    var l = a[o(f)];
    return l === d ? !0 : l === u ? !1 : r(c) ? n(c) : !!c;
  }, o = i.normalize = function(f) {
    return String(f).replace(s, ".").toLowerCase();
  }, a = i.data = {}, u = i.NATIVE = "N", d = i.POLYFILL = "P";
  e.exports = i;
}), zi = /* @__PURE__ */ k((t, e) => {
  var n = Hr(), r = Zr(), s = Ge(), i = n(n.bind);
  e.exports = function(o, a) {
    return r(o), a === void 0 ? o : s ? i(o, a) : function() {
      return o.apply(a, arguments);
    };
  };
}), Bi = /* @__PURE__ */ k((t, e) => {
  var n = xe(), r = Dt();
  e.exports = n && r(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), Yi = /* @__PURE__ */ k((t, e) => {
  var n = _e(), r = String, s = TypeError;
  e.exports = function(i) {
    if (n(i)) return i;
    throw new s(r(i) + " is not an object");
  };
}), Fi = /* @__PURE__ */ k((t) => {
  var e = xe(), n = ts(), r = Bi(), s = Yi(), i = Qr(), o = TypeError, a = Object.defineProperty, u = Object.getOwnPropertyDescriptor, d = "enumerable", f = "configurable", c = "writable";
  t.f = e ? r ? function(h, b, m) {
    if (s(h), b = i(b), s(m), typeof h == "function" && b === "prototype" && "value" in m && c in m && !m[c]) {
      var y = u(h, b);
      y && y[c] && (h[b] = m.value, m = {
        configurable: f in m ? m[f] : y[f],
        enumerable: d in m ? m[d] : y[d],
        writable: !1
      });
    }
    return a(h, b, m);
  } : a : function(h, b, m) {
    if (s(h), b = i(b), s(m), n) try {
      return a(h, b, m);
    } catch {
    }
    if ("get" in m || "set" in m) throw new o("Accessors not supported");
    return "value" in m && (h[b] = m.value), h;
  };
}), Hi = /* @__PURE__ */ k((t, e) => {
  var n = xe(), r = Fi(), s = Ur();
  e.exports = n ? function(i, o, a) {
    return r.f(i, o, s(1, a));
  } : function(i, o, a) {
    return i[o] = a, i;
  };
}), es = /* @__PURE__ */ k((t, e) => {
  var n = kt(), r = _i(), s = Hr(), i = qt(), o = Di().f, a = qi(), u = Fn(), d = zi(), f = Hi(), c = Hn();
  Jr();
  var l = function(h) {
    var b = function(m, y, x) {
      if (this instanceof b) {
        switch (arguments.length) {
          case 0:
            return new h();
          case 1:
            return new h(m);
          case 2:
            return new h(m, y);
        }
        return new h(m, y, x);
      }
      return r(h, this, arguments);
    };
    return b.prototype = h.prototype, b;
  };
  e.exports = function(h, b) {
    var m = h.target, y = h.global, x = h.stat, _ = h.proto, S = y ? n : x ? n[m] : n[m] && n[m].prototype, $ = y ? u : u[m] || f(u, m, {})[m], p = $.prototype, g, w, v, E, I, M, L, B, C;
    for (E in b)
      g = a(y ? E : m + (x ? "." : "#") + E, h.forced), w = !g && S && c(S, E), M = $[E], w && (h.dontCallGetSet ? (C = o(S, E), L = C && C.value) : L = S[E]), I = w && L ? L : b[E], !(!g && !_ && typeof M == typeof I) && (h.bind && w ? B = d(I, n) : h.wrap && w ? B = l(I) : _ && i(I) ? B = s(I) : B = I, (h.sham || I && I.sham || M && M.sham) && f(B, "sham", !0), f($, E, B), _ && (v = m + "Prototype", c(u, v) || f(u, v, {}), f(u[v], E, I), h.real && p && (g || !p[E]) && f(p, E, I)));
  };
}), Ui = /* @__PURE__ */ k((t, e) => {
  var n = Math.ceil, r = Math.floor;
  e.exports = Math.trunc || function(i) {
    var o = +i;
    return (o > 0 ? r : n)(o);
  };
}), ns = /* @__PURE__ */ k((t, e) => {
  var n = Ui();
  e.exports = function(r) {
    var s = +r;
    return s !== s || s === 0 ? 0 : n(s);
  };
}), Gi = /* @__PURE__ */ k((t, e) => {
  var n = ns(), r = Math.max, s = Math.min;
  e.exports = function(i, o) {
    var a = n(i);
    return a < 0 ? r(a + o, 0) : s(a, o);
  };
}), Xi = /* @__PURE__ */ k((t, e) => {
  var n = ns(), r = Math.min;
  e.exports = function(s) {
    var i = n(s);
    return i > 0 ? r(i, 9007199254740991) : 0;
  };
}), Vi = /* @__PURE__ */ k((t, e) => {
  var n = Xi();
  e.exports = function(r) {
    return n(r.length);
  };
}), Wi = /* @__PURE__ */ k((t, e) => {
  var n = Xr(), r = Gi(), s = Vi(), i = function(o) {
    return function(a, u, d) {
      var f = n(a), c = s(f);
      if (c === 0) return !o && -1;
      var l = r(d, c), h;
      if (o && u !== u) {
        for (; c > l; )
          if (h = f[l++], h !== h) return !0;
      } else for (; c > l; l++) if ((o || l in f) && f[l] === u) return o || l || 0;
      return !o && -1;
    };
  };
  e.exports = {
    includes: i(!0),
    indexOf: i(!1)
  };
}), Ki = /* @__PURE__ */ k((t, e) => {
  e.exports = function() {
  };
}), Zi = /* @__PURE__ */ k(() => {
  var t = es(), e = Wi().includes, n = Dt(), r = Ki(), s = n(function() {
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
}), rs = /* @__PURE__ */ k((t, e) => {
  var n = kt(), r = Fn();
  e.exports = function(s, i) {
    var o = r[s + "Prototype"], a = o && o[i];
    if (a) return a;
    var u = n[s], d = u && u.prototype;
    return d && d[i];
  };
}), Ji = /* @__PURE__ */ k((t, e) => {
  Zi();
  var n = rs();
  e.exports = n("Array", "includes");
}), Qi = /* @__PURE__ */ k((t, e) => {
  var n = _e(), r = Xe(), s = ke()("match");
  e.exports = function(i) {
    var o;
    return n(i) && ((o = i[s]) !== void 0 ? !!o : r(i) === "RegExp");
  };
}), to = /* @__PURE__ */ k((t, e) => {
  var n = Qi(), r = TypeError;
  e.exports = function(s) {
    if (n(s)) throw new r("The method doesn't accept regular expressions");
    return s;
  };
}), eo = /* @__PURE__ */ k((t, e) => {
  var n = ke()("toStringTag"), r = {};
  r[n] = "z", e.exports = String(r) === "[object z]";
}), no = /* @__PURE__ */ k((t, e) => {
  var n = eo(), r = qt(), s = Xe(), i = ke()("toStringTag"), o = Object, a = s(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", u = function(d, f) {
    try {
      return d[f];
    } catch {
    }
  };
  e.exports = n ? s : function(d) {
    var f, c, l;
    return d === void 0 ? "Undefined" : d === null ? "Null" : typeof (c = u(f = o(d), i)) == "string" ? c : a ? s(f) : (l = s(f)) === "Object" && r(f.callee) ? "Arguments" : l;
  };
}), ro = /* @__PURE__ */ k((t, e) => {
  var n = no(), r = String;
  e.exports = function(s) {
    if (n(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return r(s);
  };
}), so = /* @__PURE__ */ k((t, e) => {
  var n = ke()("match");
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
}), io = /* @__PURE__ */ k(() => {
  var t = es(), e = Gt(), n = to(), r = Yn(), s = ro(), i = so(), o = e("".indexOf);
  t({
    target: "String",
    proto: !0,
    forced: !i("includes")
  }, { includes: function(u) {
    return !!~o(s(r(this)), s(n(u)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), oo = /* @__PURE__ */ k((t, e) => {
  io();
  var n = rs();
  e.exports = n("String", "includes");
}), ao = /* @__PURE__ */ k((t, e) => {
  var n = Fr(), r = Ji(), s = oo(), i = Array.prototype, o = String.prototype;
  e.exports = function(a) {
    var u = a.includes;
    return a === i || n(i, a) && u === i.includes ? r : typeof a == "string" || a === o || n(o, a) && u === o.includes ? s : u;
  };
}), co = /* @__PURE__ */ k((t, e) => {
  var n = ao();
  e.exports = n;
}), Ft = /* @__PURE__ */ vi(co());
function Un(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) s.push(e(t[n]));
  return s;
}
function uo(t, e) {
  let n;
  const r = t.length, s = [];
  for (n = 0; n < r; n++) e(t[n]) && s.push(t[n]);
  return s;
}
function on(t) {
  return t % 360 * Math.PI / 180;
}
function ss(t) {
  return t.replace(/([A-Z])/g, function(e, n) {
    return "-" + n.toLowerCase();
  });
}
function is(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function Xt(t, e, n, r) {
  return (e == null || n == null) && (r = r || t.bbox(), e == null ? e = r.width / r.height * n : n == null && (n = r.height / r.width * e)), {
    width: e,
    height: n
  };
}
function vn(t, e) {
  const n = t.origin;
  let r = t.ox != null ? t.ox : t.originX != null ? t.originX : "center", s = t.oy != null ? t.oy : t.originY != null ? t.originY : "center";
  n != null && ([r, s] = Array.isArray(n) ? n : typeof n == "object" ? [n.x, n.y] : [n, n]);
  const i = typeof r == "string", o = typeof s == "string";
  if (i || o) {
    const { height: a, width: u, x: d, y: f } = e.bbox();
    i && (r = (0, Ft.default)(r).call(r, "left") ? d : (0, Ft.default)(r).call(r, "right") ? d + u : d + u / 2), o && (s = (0, Ft.default)(s).call(s, "top") ? f : (0, Ft.default)(s).call(s, "bottom") ? f + a : f + a / 2);
  }
  return [r, s];
}
const ho = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), xn = (t) => ho.has(t.nodeName), lo = (t, e, n = {}) => {
  const r = { ...e };
  for (const s in r) r[s].valueOf() === n[s] && delete r[s];
  Object.keys(r).length ? t.node.setAttribute("data-svgjs", JSON.stringify(r)) : (t.node.removeAttribute("data-svgjs"), t.node.removeAttribute("svgjs:data"));
}, Gn = "http://www.w3.org/2000/svg", fo = "http://www.w3.org/1999/xhtml", an = "http://www.w3.org/2000/xmlns/", Se = "http://www.w3.org/1999/xlink", R = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function po() {
  return R.window;
}
var Xn = class {
};
const Ht = {}, Vn = "___SYMBOL___ROOT___";
function me(t, e = Gn) {
  return R.document.createElementNS(e, t);
}
function rt(t, e = !1) {
  if (t instanceof Xn) return t;
  if (typeof t == "object") return cn(t);
  if (t == null) return new Ht[Vn]();
  if (typeof t == "string" && t.trim().charAt(0) !== "<") return cn(R.document.querySelector(t));
  const n = e ? R.document.createElement("div") : me("svg");
  return n.innerHTML = t.trim(), t = cn(n.firstElementChild), n.removeChild(n.firstElementChild), t;
}
function X(t, e) {
  return e && (e instanceof R.window.Node || e.ownerDocument && e instanceof e.ownerDocument.defaultView.Node) ? e : me(t);
}
function nt(t) {
  if (!t) return null;
  if (t.instance instanceof Xn) return t.instance;
  if (t.nodeName === "#document-fragment") return new Ht.Fragment(t);
  let e = is(t.nodeName || "Dom");
  return e === "LinearGradient" || e === "RadialGradient" ? e = "Gradient" : Ht[e] || (e = "Dom"), new Ht[e](t);
}
let cn = nt;
function D(t, e = t.name, n = !1) {
  return Ht[e] = t, n && (Ht[Vn] = t), Yr(Object.getOwnPropertyNames(t.prototype)), t;
}
function mo(t) {
  return Ht[t];
}
let go = 1e3;
function os(t) {
  return "Svgjs" + is(t) + go++;
}
function as(t) {
  for (let e = t.children.length - 1; e >= 0; e--) as(t.children[e]);
  return t.id && (t.id = os(t.nodeName)), t;
}
function P(t, e) {
  let n, r;
  for (t = Array.isArray(t) ? t : [t], r = t.length - 1; r >= 0; r--) for (n in e) t[r].prototype[n] = e[n];
}
function G(t) {
  return function(...e) {
    const n = e[e.length - 1];
    return n && n.constructor === Object && !(n instanceof Array) ? t.apply(this, e.slice(0, -1)).attr(n) : t.apply(this, e);
  };
}
function yo() {
  return this.parent().children();
}
function bo() {
  return this.parent().index(this);
}
function wo() {
  return this.siblings()[this.position() + 1];
}
function vo() {
  return this.siblings()[this.position() - 1];
}
function xo() {
  const t = this.position();
  return this.parent().add(this.remove(), t + 1), this;
}
function _o() {
  const t = this.position();
  return this.parent().add(this.remove(), t ? t - 1 : 0), this;
}
function ko() {
  return this.parent().add(this.remove()), this;
}
function So() {
  return this.parent().add(this.remove(), 0), this;
}
function Oo(t) {
  t = rt(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e), this;
}
function $o(t) {
  t = rt(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e + 1), this;
}
function To(t) {
  return t = rt(t), t.before(this), this;
}
function Eo(t) {
  return t = rt(t), t.after(this), this;
}
A("Dom", {
  siblings: yo,
  position: bo,
  next: wo,
  prev: vo,
  forward: xo,
  backward: _o,
  front: ko,
  back: So,
  before: Oo,
  after: $o,
  insertBefore: To,
  insertAfter: Eo
});
const cs = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Io = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Ao = /rgb\((\d+),(\d+),(\d+)\)/, Mo = /^(#[^\s]+)$/, No = /\)\s*,?\s*/, Po = /\s/g, wr = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, vr = /^rgb\(/, xr = /^(\s+)?$/, _r = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Co = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Nt = /[\s,]+/, Wn = /[MLHVCSQTAZ]/i;
function jo() {
  const t = this.attr("class");
  return t == null ? [] : t.trim().split(Nt);
}
function Lo(t) {
  return this.classes().indexOf(t) !== -1;
}
function Ro(t) {
  if (!this.hasClass(t)) {
    const e = this.classes();
    e.push(t), this.attr("class", e.join(" "));
  }
  return this;
}
function Do(t) {
  return this.hasClass(t) && this.attr("class", this.classes().filter(function(e) {
    return e !== t;
  }).join(" ")), this;
}
function qo(t) {
  return this.hasClass(t) ? this.removeClass(t) : this.addClass(t);
}
A("Dom", {
  classes: jo,
  hasClass: Lo,
  addClass: Ro,
  removeClass: Do,
  toggleClass: qo
});
const Ne = (t) => t.startsWith("--") ? t : ss(t);
function zo(t, e) {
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
        const s = Ne(r);
        n[r] = this.node.style.getPropertyValue(s);
      }
      return n;
    }
    if (typeof t == "string") return this.node.style.getPropertyValue(Ne(t));
    if (typeof t == "object") for (const r in t) this.node.style.setProperty(Ne(r), t[r] == null || xr.test(t[r]) ? "" : t[r]);
  }
  return arguments.length === 2 && this.node.style.setProperty(Ne(t), e == null || xr.test(e) ? "" : e), this;
}
function Bo() {
  return this.css("display", "");
}
function Yo() {
  return this.css("display", "none");
}
function Fo() {
  return this.css("display") !== "none";
}
A("Dom", {
  css: zo,
  show: Bo,
  hide: Yo,
  visible: Fo
});
function Ho(t, e, n) {
  if (t == null) return this.data(Un(uo(this.node.attributes, (r) => r.nodeName.indexOf("data-") === 0), (r) => r.nodeName.slice(5)));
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
A("Dom", { data: Ho });
function Uo(t, e) {
  if (typeof arguments[0] == "object") for (const n in t) this.remember(n, t[n]);
  else {
    if (arguments.length === 1) return this.memory()[t];
    this.memory()[t] = e;
  }
  return this;
}
function Go() {
  if (arguments.length === 0) this._memory = {};
  else for (let t = arguments.length - 1; t >= 0; t--) delete this.memory()[arguments[t]];
  return this;
}
function Xo() {
  return this._memory = this._memory || {};
}
A("Dom", {
  remember: Uo,
  forget: Go,
  memory: Xo
});
function Vo(t) {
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
function Wo(t) {
  const e = Math.max(0, Math.min(255, Math.round(t))).toString(16);
  return e.length === 1 ? "0" + e : e;
}
function Vt(t, e) {
  for (let n = e.length; n--; ) if (t[e[n]] == null) return !1;
  return !0;
}
function Ko(t, e) {
  const n = Vt(t, "rgb") ? {
    _a: t.r,
    _b: t.g,
    _c: t.b,
    _d: 0,
    space: "rgb"
  } : Vt(t, "xyz") ? {
    _a: t.x,
    _b: t.y,
    _c: t.z,
    _d: 0,
    space: "xyz"
  } : Vt(t, "hsl") ? {
    _a: t.h,
    _b: t.s,
    _c: t.l,
    _d: 0,
    space: "hsl"
  } : Vt(t, "lab") ? {
    _a: t.l,
    _b: t.a,
    _c: t.b,
    _d: 0,
    space: "lab"
  } : Vt(t, "lch") ? {
    _a: t.l,
    _b: t.c,
    _c: t.h,
    _d: 0,
    space: "lch"
  } : Vt(t, "cmyk") ? {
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
function Zo(t) {
  return t === "lab" || t === "xyz" || t === "lch";
}
function un(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
var _t = class K {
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
      const a = 24 * r() + 57, u = 38 * r() + 45, d = 360 * r();
      return new K(a, u, d, "lch");
    } else if (e === "sine") {
      n = n ?? r();
      const a = s(80 * i(2 * o * n / 0.5 + 0.01) + 150), u = s(50 * i(2 * o * n / 0.5 + 4.6) + 200), d = s(100 * i(2 * o * n / 0.5 + 2.3) + 150);
      return new K(a, u, d);
    } else if (e === "pastel") {
      const a = 8 * r() + 86, u = 17 * r() + 9, d = 360 * r();
      return new K(a, u, d, "lch");
    } else if (e === "dark") {
      const a = 10 + 10 * r(), u = 50 * r() + 86, d = 360 * r();
      return new K(a, u, d, "lch");
    } else if (e === "rgb") {
      const a = 255 * r(), u = 255 * r(), d = 255 * r();
      return new K(a, u, d);
    } else if (e === "lab") {
      const a = 100 * r(), u = 256 * r() - 128, d = 256 * r() - 128;
      return new K(a, u, d, "lab");
    } else if (e === "grey") {
      const a = 255 * r();
      return new K(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(e) {
    return typeof e == "string" && (wr.test(e) || vr.test(e));
  }
  cmyk() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((c) => c / 255), a = Math.min(1 - s, 1 - i, 1 - o);
    if (a === 1) return new K(0, 0, 0, 1, "cmyk");
    const u = (1 - s - a) / (1 - a), d = (1 - i - a) / (1 - a), f = (1 - o - a) / (1 - a);
    return new K(u, d, f, a, "cmyk");
  }
  hsl() {
    const { _a: e, _b: n, _c: r } = this.rgb(), [s, i, o] = [
      e,
      n,
      r
    ].map((b) => b / 255), a = Math.max(s, i, o), u = Math.min(s, i, o), d = (a + u) / 2, f = a === u, c = a - u, l = f ? 0 : d > 0.5 ? c / (2 - a - u) : c / (a + u), h = f ? 0 : a === s ? ((i - o) / c + (i < o ? 6 : 0)) / 6 : a === i ? ((o - s) / c + 2) / 6 : a === o ? ((s - i) / c + 4) / 6 : 0;
    return new K(360 * h, 100 * l, 100 * d, "hsl");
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
      const c = Ko(e, n);
      Object.assign(this, c);
    } else if (typeof e == "string") if (vr.test(e)) {
      const c = e.replace(Po, ""), [l, h, b] = Ao.exec(c).slice(1, 4).map((m) => parseInt(m));
      Object.assign(this, {
        _a: l,
        _b: h,
        _c: b,
        _d: 0,
        space: "rgb"
      });
    } else if (wr.test(e)) {
      const c = (m) => parseInt(m, 16), [, l, h, b] = Io.exec(Vo(e)).map(c);
      Object.assign(this, {
        _a: l,
        _b: h,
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
    return new K(s, i, o, "lab");
  }
  lch() {
    const { l: e, a: n, b: r } = this.lab(), s = Math.sqrt(n ** 2 + r ** 2);
    let i = 180 * Math.atan2(r, n) / Math.PI;
    return i < 0 && (i *= -1, i = 360 - i), new K(e, s, i, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (Zo(this.space)) {
      let { x: e, y: n, z: r } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l, a: h, b } = this;
        if (this.space === "lch") {
          const { c: p, h: g } = this, w = Math.PI / 180;
          h = p * Math.cos(w * g), b = p * Math.sin(w * g);
        }
        const m = (l + 16) / 116, y = h / 500 + m, x = m - b / 200, _ = 16 / 116, S = 8856e-6, $ = 7.787;
        e = 0.95047 * (y ** 3 > S ? y ** 3 : (y - _) / $), n = 1 * (m ** 3 > S ? m ** 3 : (m - _) / $), r = 1.08883 * (x ** 3 > S ? x ** 3 : (x - _) / $);
      }
      const s = e * 3.2406 + n * -1.5372 + r * -0.4986, i = e * -0.9689 + n * 1.8758 + r * 0.0415, o = e * 0.0557 + n * -0.204 + r * 1.057, a = Math.pow, u = 31308e-7, d = s > u ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, f = i > u ? 1.055 * a(i, 1 / 2.4) - 0.055 : 12.92 * i, c = o > u ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o;
      return new K(255 * d, 255 * f, 255 * c);
    } else if (this.space === "hsl") {
      let { h: e, s: n, l: r } = this;
      if (e /= 360, n /= 100, r /= 100, n === 0)
        return r *= 255, new K(r, r, r);
      const s = r < 0.5 ? r * (1 + n) : r + n - r * n, i = 2 * r - s, o = 255 * un(i, s, e + 1 / 3), a = 255 * un(i, s, e), u = 255 * un(i, s, e - 1 / 3);
      return new K(o, a, u);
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
    const [e, n, r] = this._clamped().map(Wo);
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
    ].map((y) => y / 255), a = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, u = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, d = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, f = (a * 0.4124 + u * 0.3576 + d * 0.1805) / 0.95047, c = (a * 0.2126 + u * 0.7152 + d * 0.0722) / 1, l = (a * 0.0193 + u * 0.1192 + d * 0.9505) / 1.08883, h = f > 8856e-6 ? Math.pow(f, 1 / 3) : 7.787 * f + 16 / 116, b = c > 8856e-6 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116, m = l > 8856e-6 ? Math.pow(l, 1 / 3) : 7.787 * l + 16 / 116;
    return new K(h, b, m, "xyz");
  }
  _clamped() {
    const { _a: e, _b: n, _c: r } = this.rgb(), { max: s, min: i, round: o } = Math, a = (u) => s(0, i(o(u), 255));
    return [
      e,
      n,
      r
    ].map(a);
  }
}, J = class us {
  constructor(...e) {
    this.init(...e);
  }
  clone() {
    return new us(this);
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
    j.isMatrixLike(e) || (e = new j(e));
    const { x: n, y: r } = this;
    return this.x = e.a * n + e.c * r + e.e, this.y = e.b * n + e.d * r + e.f, this;
  }
};
function Jo(t, e) {
  return new J(t, e).transformO(this.screenCTM().inverseO());
}
function Wt(t, e, n) {
  return Math.abs(e - t) < 1e-6;
}
var j = class Z {
  constructor(...e) {
    this.init(...e);
  }
  static formatTransforms(e) {
    const n = e.flip === "both" || e.flip === !0, r = e.flip && (n || e.flip === "x") ? -1 : 1, s = e.flip && (n || e.flip === "y") ? -1 : 1, i = e.skew && e.skew.length ? e.skew[0] : isFinite(e.skew) ? e.skew : isFinite(e.skewX) ? e.skewX : 0, o = e.skew && e.skew.length ? e.skew[1] : isFinite(e.skew) ? e.skew : isFinite(e.skewY) ? e.skewY : 0, a = e.scale && e.scale.length ? e.scale[0] * r : isFinite(e.scale) ? e.scale * r : isFinite(e.scaleX) ? e.scaleX * r : r, u = e.scale && e.scale.length ? e.scale[1] * s : isFinite(e.scale) ? e.scale * s : isFinite(e.scaleY) ? e.scaleY * s : s, d = e.shear || 0, f = e.rotate || e.theta || 0, c = new J(e.origin || e.around || e.ox || e.originX, e.oy || e.originY), l = c.x, h = c.y, b = new J(e.position ?? e.px ?? e.positionX ?? NaN, e.py ?? e.positionY ?? NaN), m = b.x, y = b.y, x = new J(e.translate || e.tx || e.translateX, e.ty || e.translateY), _ = x.x, S = x.y, $ = new J(e.relative || e.rx || e.relativeX, e.ry || e.relativeY);
    return {
      scaleX: a,
      scaleY: u,
      skewX: i,
      skewY: o,
      shear: d,
      theta: f,
      rx: $.x,
      ry: $.y,
      tx: _,
      ty: S,
      ox: l,
      oy: h,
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
    return new Z(this);
  }
  decompose(e = 0, n = 0) {
    const r = this.a, s = this.b, i = this.c, o = this.d, a = this.e, u = this.f, d = r * o - s * i, f = d > 0 ? 1 : -1, c = f * Math.sqrt(r * r + s * s), l = Math.atan2(f * s, f * r), h = 180 / Math.PI * l, b = (r * i + s * o) / d;
    return {
      scaleX: c,
      scaleY: i * c / (b * r - s) || o * c / (b * s + r),
      shear: b,
      rotate: h,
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
    const n = new Z(e);
    return Wt(this.a, n.a) && Wt(this.b, n.b) && Wt(this.c, n.c) && Wt(this.d, n.d) && Wt(this.e, n.e) && Wt(this.f, n.f);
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
    return e = e instanceof St ? e.matrixify() : typeof e == "string" ? Z.fromArray(e.split(Nt).map(parseFloat)) : Array.isArray(e) ? Z.fromArray(e) : typeof e == "object" && Z.isMatrixLike(e) ? e : typeof e == "object" ? new Z().transform(e) : arguments.length === 6 ? Z.fromArray([].slice.call(arguments)) : n, this.a = e.a != null ? e.a : n.a, this.b = e.b != null ? e.b : n.b, this.c = e.c != null ? e.c : n.c, this.d = e.d != null ? e.d : n.d, this.e = e.e != null ? e.e : n.e, this.f = e.f != null ? e.f : n.f, this;
  }
  inverse() {
    return this.clone().inverseO();
  }
  inverseO() {
    const e = this.a, n = this.b, r = this.c, s = this.d, i = this.e, o = this.f, a = e * s - n * r;
    if (!a) throw new Error("Cannot invert " + this);
    const u = s / a, d = -n / a, f = -r / a, c = e / a, l = -(u * i + f * o), h = -(d * i + c * o);
    return this.a = u, this.b = d, this.c = f, this.d = c, this.e = l, this.f = h, this;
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
    e = on(e);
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
    arguments.length === 3 && (s = r, r = n, n = e), e = on(e), n = on(n);
    const i = Math.tan(e), o = Math.tan(n), { a, b: u, c: d, d: f, e: c, f: l } = this;
    return this.a = a + u * i, this.b = u + a * o, this.c = d + f * i, this.d = f + d * o, this.e = c + l * i - s * i, this.f = l + c * o - r * o, this;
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
      const a = new J(s, i).transform(o), u = isFinite(n.px) ? n.px - a.x : 0, d = isFinite(n.py) ? n.py - a.y : 0;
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
function Qo() {
  return new j(this.node.getCTM());
}
function ta() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const t = this.rect(1, 1), e = t.node.getScreenCTM();
      return t.remove(), new j(e);
    }
    return new j(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new j();
  }
}
D(j, "Matrix");
function It() {
  if (!It.nodes || It.nodes.svg.node.ownerDocument !== R.document) {
    const t = rt().size(2, 0);
    t.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), t.attr("focusable", "false"), t.attr("aria-hidden", "true"), It.nodes = {
      svg: t,
      path: t.path().node
    };
  }
  return It.nodes.svg.node.parentNode || It.nodes.svg.addTo(R.document.body || R.document.documentElement), It.nodes;
}
function hs(t) {
  return !t.width && !t.height && !t.x && !t.y;
}
function ea(t) {
  return t === R.document || (R.document.documentElement.contains || function(e) {
    for (; e.parentNode; ) e = e.parentNode;
    return e === R.document;
  }).call(R.document.documentElement, t);
}
var ot = class Le {
  constructor(...e) {
    this.init(...e);
  }
  addOffset() {
    return this.x += R.window.pageXOffset, this.y += R.window.pageYOffset, new Le(this);
  }
  init(e) {
    return e = typeof e == "string" ? e.split(Nt).map(parseFloat) : Array.isArray(e) ? e : typeof e == "object" ? [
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
    return hs(this);
  }
  merge(e) {
    const n = Math.min(this.x, e.x), r = Math.min(this.y, e.y), s = Math.max(this.x + this.width, e.x + e.width) - n, i = Math.max(this.y + this.height, e.y + e.height) - r;
    return new Le(n, r, s, i);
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
    e instanceof j || (e = new j(e));
    let n = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
    return [
      new J(this.x, this.y),
      new J(this.x2, this.y),
      new J(this.x, this.y2),
      new J(this.x2, this.y2)
    ].forEach(function(o) {
      o = o.transform(e), n = Math.min(n, o.x), r = Math.max(r, o.x), s = Math.min(s, o.y), i = Math.max(i, o.y);
    }), new Le(n, s, r - n, i - s);
  }
};
function ls(t, e, n) {
  let r;
  try {
    if (r = e(t.node), hs(r) && !ea(t.node)) throw new Error("Element not in the dom");
  } catch {
    r = n(t);
  }
  return r;
}
function na() {
  const n = ls(this, (r) => r.getBBox(), (r) => {
    try {
      const s = r.clone().addTo(It().svg).show(), i = s.node.getBBox();
      return s.remove(), i;
    } catch (s) {
      throw new Error(`Getting bbox of element "${r.node.nodeName}" is not possible: ${s.toString()}`);
    }
  });
  return new ot(n);
}
function ra(t) {
  const r = ls(this, (i) => i.getBoundingClientRect(), (i) => {
    throw new Error(`Getting rbox of element "${i.node.nodeName}" is not possible`);
  }), s = new ot(r);
  return t ? s.transform(t.screenCTM().inverseO()) : s.addOffset();
}
function sa(t, e) {
  const n = this.bbox();
  return t > n.x && e > n.y && t < n.x + n.width && e < n.y + n.height;
}
A({ viewbox: {
  viewbox(t, e, n, r) {
    return t == null ? new ot(this.attr("viewBox")) : this.attr("viewBox", new ot(t, e, n, r));
  },
  zoom(t, e) {
    let { width: n, height: r } = this.attr(["width", "height"]);
    if ((!n && !r || typeof n == "string" || typeof r == "string") && (n = this.node.clientWidth, r = this.node.clientHeight), !n || !r) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const s = this.viewbox(), i = n / s.width, o = r / s.height, a = Math.min(i, o);
    if (t == null) return a;
    let u = a / t;
    u === 1 / 0 && (u = Number.MAX_SAFE_INTEGER / 100), e = e || new J(n / 2 / i + s.x, r / 2 / o + s.y);
    const d = new ot(s).transform(new j({
      scale: u,
      origin: e
    }));
    return this.viewbox(d);
  }
} });
D(ot, "Box");
var At = class extends Array {
  constructor(t = [], ...e) {
    if (super(t, ...e), typeof t == "number") return this;
    this.length = 0, this.push(...t);
  }
};
P([At], {
  each(t, ...e) {
    return typeof t == "function" ? this.map((n, r, s) => t.call(n, n, r, s)) : this.map((n) => n[t](...e));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const kr = [
  "toArray",
  "constructor",
  "each"
];
At.extend = function(t) {
  t = t.reduce((e, n) => ((0, Ft.default)(kr).call(kr, n) || n[0] === "_" || (n in Array.prototype && (e["$" + n] = Array.prototype[n]), e[n] = function(...r) {
    return this.each(n, ...r);
  }), e), {}), P([At], t);
};
function _n(t) {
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
  const r = e.match(Mo);
  return r ? r[1].slice(1) : null;
}
function ds(t, e) {
  const n = `#${R.window.CSS.escape(e)}`;
  return t.nodeType === 1 && t.matches(n) ? t : t.querySelector(n);
}
function ia(t, e) {
  const n = _n(e);
  return n ? ds(t.getRootNode(), n) : null;
}
function Oe(t, e, n = `[${e}]`) {
  const r = t.getAttribute("id"), s = t.getRootNode();
  if (!r || ds(s, r) !== t) return new At();
  const i = [];
  s.nodeType === 1 && s.matches(n) && _n(s.getAttribute(e)) === r && i.push(nt(s));
  for (const o of s.querySelectorAll(n)) _n(o.getAttribute(e)) === r && i.push(nt(o));
  return new At(i);
}
function oa(t, e) {
  return new At(Un((e || R.document).querySelectorAll(t), function(n) {
    return nt(n);
  }));
}
function aa(t) {
  return oa(t, this.node);
}
function ca(t) {
  return nt(this.node.querySelector(t));
}
let ua = 0;
const kn = /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap(), On = () => /* @__PURE__ */ Object.create(null);
function Kn(t) {
  const e = t.getEventHolder();
  let n = kn.get(e);
  return n || (n = On(), kn.set(e, n)), n;
}
function Zn(t) {
  return t.getEventTarget();
}
function ha(t) {
  kn.delete(t.getEventHolder());
}
function $n(t, e, n, r, s) {
  const i = n.bind(r || t), o = s || !1, a = rt(t), u = Kn(a), d = Zn(a);
  e = Array.isArray(e) ? e : e.split(Nt);
  let f = Sn.get(n);
  f || (f = ++ua, Sn.set(n, f)), e.forEach(function(c) {
    const l = c.split(".")[0], h = c.split(".")[1] || "*";
    u[l] = u[l] || On(), u[l][h] = u[l][h] || On(), u[l][h][f] = u[l][h][f] || [], u[l][h][f].push({
      listener: i,
      options: o
    }), d.addEventListener(l, i, o);
  });
}
function Jt(t, e, n, r) {
  const s = rt(t), i = Kn(s), o = Zn(s);
  typeof n == "function" && (n = Sn.get(n), !n) || (e = Array.isArray(e) ? e : (e || "").split(Nt), e.forEach(function(a) {
    const u = a && a.split(".")[0], d = a && a.split(".")[1];
    let f, c;
    if (n) {
      if (i[u] && i[u][d || "*"]) {
        const l = i[u][d || "*"][n];
        if (!l) return;
        l.forEach(function(h) {
          o.removeEventListener(u, h.listener, h.options ?? r ?? !1);
        }), delete i[u][d || "*"][n];
      }
    } else if (u && d) {
      if (i[u] && i[u][d]) {
        for (c in i[u][d]) Jt(o, [u, d].join("."), c);
        delete i[u][d];
      }
    } else if (d)
      for (a in i) for (f in i[a]) d === f && Jt(o, [a, d].join("."));
    else if (u) {
      if (i[u]) {
        for (f in i[u]) Jt(o, [u, f].join("."));
        delete i[u];
      }
    } else {
      for (a in i) Jt(o, a);
      ha(s);
    }
  }));
}
function la(t, e, n, r) {
  const s = Zn(t);
  return e instanceof R.window.Event || (e = new R.window.CustomEvent(e, {
    detail: n,
    cancelable: !0,
    ...r
  })), s.dispatchEvent(e), e;
}
var $e = class extends Xn {
  addEventListener() {
  }
  dispatch(t, e, n) {
    return la(this, t, e, n);
  }
  dispatchEvent(t) {
    const e = Kn(this)[t.type];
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
    return Jt(this, t, e, n), this;
  }
  on(t, e, n, r) {
    return $n(this, t, e, n, r), this;
  }
  removeEventListener() {
  }
};
D($e, "EventTarget");
function Sr() {
}
const de = {
  duration: 400,
  ease: ">",
  delay: 0
}, da = {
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
var ee = class extends Array {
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
    return t instanceof Array ? t : t.trim().split(Nt).map(parseFloat);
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
}, z = class mt {
  constructor(...e) {
    this.init(...e);
  }
  convert(e) {
    return new mt(this.value, e);
  }
  divide(e) {
    return e = new mt(e), new mt(this / e, this.unit || e.unit);
  }
  init(e, n) {
    return n = Array.isArray(e) ? e[1] : n, e = Array.isArray(e) ? e[0] : e, this.value = 0, this.unit = n || "", typeof e == "number" ? this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37 : typeof e == "string" ? (n = e.match(cs), n && (this.value = parseFloat(n[1]), n[5] === "%" ? this.value /= 100 : n[5] === "s" && (this.value *= 1e3), this.unit = n[5])) : e instanceof mt && (this.value = e.valueOf(), this.unit = e.unit), this;
  }
  minus(e) {
    return e = new mt(e), new mt(this - e, this.unit || e.unit);
  }
  plus(e) {
    return e = new mt(e), new mt(this + e, this.unit || e.unit);
  }
  times(e) {
    return e = new mt(e), new mt(this * e, this.unit || e.unit);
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
const fa = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), fs = [];
function pa(t) {
  fs.push(t);
}
function ma(t, e, n) {
  if (t == null) {
    t = {}, e = this.node.attributes;
    for (const r of e) t[r.nodeName] = _r.test(r.nodeValue) ? parseFloat(r.nodeValue) : r.nodeValue;
    return t;
  } else {
    if (t instanceof Array) return t.reduce((r, s) => (r[s] = this.attr(s), r), {});
    if (typeof t == "object" && t.constructor === Object) for (e in t) this.attr(e, t[e]);
    else if (e === null) this.node.removeAttribute(t);
    else {
      if (e == null)
        return e = this.node.getAttribute(t), e == null ? da[t] : _r.test(e) ? parseFloat(e) : e;
      e = fs.reduce((r, s) => s(t, r, this), e), typeof e == "number" ? e = new z(e) : fa.has(t) && _t.isColor(e) ? e = new _t(e) : e.constructor === Array && (e = new ee(e)), t === "leading" ? this.leading && this.leading(e) : typeof n == "string" ? this.node.setAttributeNS(n, t, e.toString()) : this.node.setAttribute(t, e.toString()), this.rebuild && (t === "font-size" || t === "x") && this.rebuild();
    }
  }
  return this;
}
var ne = class ps extends $e {
  constructor(e, n) {
    super(), this.node = e, this.type = e.nodeName, n && e !== n && this.attr(n);
  }
  add(e, n) {
    return e = rt(e), e.removeNamespace && this.node instanceof R.window.SVGElement && e.removeNamespace(), n == null ? this.node.appendChild(e.node) : e.node !== this.node.childNodes[n] && this.node.insertBefore(e.node, this.node.childNodes[n]), this;
  }
  addTo(e, n) {
    return rt(e).put(this, n);
  }
  children() {
    return new At(Un(this.node.children, function(e) {
      return nt(e);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(e = !0, n = !0) {
    this.writeDataToDom();
    let r = this.node.cloneNode(e);
    return n && (r = as(r)), new this.constructor(r);
  }
  each(e, n) {
    const r = this.children();
    let s, i;
    for (s = 0, i = r.length; s < i; s++)
      e.apply(r[s], [s, r]), n && r[s].each(e, n);
    return this;
  }
  element(e, n) {
    return this.put(new ps(me(e), n));
  }
  first() {
    return nt(this.node.firstChild);
  }
  get(e) {
    return nt(this.node.childNodes[e]);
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
    return this.xml(e, n, fo);
  }
  id(e) {
    return typeof e > "u" && !this.node.id && (this.node.id = os(this.type)), this.attr("id", e);
  }
  index(e) {
    return [].slice.call(this.node.childNodes).indexOf(e.node);
  }
  last() {
    return nt(this.node.lastChild);
  }
  matches(e) {
    const n = this.node, r = n.matches || n.matchesSelector || n.msMatchesSelector || n.mozMatchesSelector || n.webkitMatchesSelector || n.oMatchesSelector || null;
    return r && r.call(n, e);
  }
  parent(e) {
    let n = this;
    if (!n.node.parentNode) return null;
    if (n = nt(n.node.parentNode), !e) return n;
    do
      if (typeof e == "string" ? n.matches(e) : n instanceof e) return n;
    while (n = nt(n.node.parentNode));
    return n;
  }
  put(e, n) {
    return e = rt(e), this.add(e, n), e;
  }
  putIn(e, n) {
    return rt(e).add(this, n);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(e) {
    return this.node.removeChild(e.node), this;
  }
  replace(e) {
    return e = rt(e), this.node.parentNode && this.node.parentNode.replaceChild(e.node, this.node), e;
  }
  round(e = 2, n = null) {
    const r = 10 ** e, s = this.attr(n);
    for (const i in s) typeof s[i] == "number" && (s[i] = Math.round(s[i] * r) / r);
    return this.attr(s), this;
  }
  svg(e, n) {
    return this.xml(e, n, Gn);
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
        if (a = nt(a.node.cloneNode(!0)), n) {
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
    const s = me("wrapper", r), i = R.document.createDocumentFragment();
    s.innerHTML = e;
    for (let a = s.children.length; a--; ) i.appendChild(s.firstElementChild);
    const o = this.parent();
    return n ? this.replace(i) && o : this.add(i);
  }
};
P(ne, {
  attr: ma,
  find: aa,
  findOne: ca
});
D(ne, "Dom");
var St = class extends ne {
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
    return this.x(new z(t).plus(this.x()));
  }
  dy(t = 0) {
    return this.y(new z(t).plus(this.y()));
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
    e || (t = t && rt(t).node);
    const s = new At();
    let i = this;
    for (; (i = i.parent()) && i.node !== R.document && i.node.nodeName !== "#document-fragment" && (s.push(i), !(!e && i.node === t || e && i.matches(t))); )
      if (r && i.node === r) return null;
    return s;
  }
  reference(t) {
    if (t = this.attr(t), !t) return null;
    const e = ia(this.node, t);
    return e ? rt(e) : null;
  }
  root() {
    const t = this.parent(mo(Vn));
    return t && t.root();
  }
  setData(t) {
    return this.dom = t, this;
  }
  size(t, e) {
    const n = Xt(this, t, e);
    return this.width(new z(n.width)).height(new z(n.height));
  }
  width(t) {
    return this.attr("width", t);
  }
  writeDataToDom(t) {
    return lo(this, this.dom, t), super.writeDataToDom();
  }
  x(t) {
    return this.attr("x", t);
  }
  y(t) {
    return this.attr("y", t);
  }
};
P(St, {
  bbox: na,
  rbox: ra,
  inside: sa,
  point: Jo,
  ctm: Qo,
  screenCTM: ta
});
D(St, "Element");
const he = {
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
    if (typeof r == "string" || r instanceof _t || _t.isRgb(r) || r instanceof St) this.attr(t, r);
    else for (n = he[t].length - 1; n >= 0; n--) r[he[t][n]] != null && this.attr(he.prefix(t, he[t][n]), r[he[t][n]]);
    return this;
  }, A(["Element", "Runner"], e);
});
A(["Element", "Runner"], {
  matrix: function(t, e, n, r, s, i) {
    return t == null ? new j(this) : this.attr("transform", new j(t, e, n, r, s, i));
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
A("radius", { radius: function(t, e = t) {
  return (this._element || this).type === "radialGradient" ? this.attr("r", new z(t)) : this.rx(t).ry(e);
} });
A("Path", {
  length: function() {
    return this.node.getTotalLength();
  },
  pointAt: function(t) {
    return new J(this.node.getPointAtLength(t));
  }
});
A(["Element", "Runner"], { font: function(t, e) {
  if (typeof t == "object") {
    for (e in t) this.font(e, t[e]);
    return this;
  }
  return t === "leading" ? this.leading(e) : t === "anchor" ? this.attr("text-anchor", e) : t === "size" || t === "family" || t === "weight" || t === "stretch" || t === "variant" || t === "style" ? this.attr("font-" + t, e) : this.attr(t, e);
} });
A("Element", [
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
function ga() {
  return this.attr("transform", null);
}
function ya() {
  return (this.attr("transform") || "").split(No).slice(0, -1).map(function(t) {
    const e = t.trim().split("(");
    return [e[0].trim(), e[1].split(Nt).map(function(n) {
      return parseFloat(n);
    })];
  }).reverse().reduce(function(t, e) {
    return e[0] === "matrix" ? t.lmultiply(j.fromArray(e[1])) : t[e[0]].apply(t, e[1]);
  }, new j());
}
function ba(t, e) {
  if (this === t) return this;
  if (xn(this.node)) return this.addTo(t, e);
  const n = this.screenCTM(), r = t.screenCTM().inverse();
  return this.addTo(t, e).untransform().transform(r.multiply(n)), this;
}
function wa(t) {
  return this.toParent(this.root(), t);
}
function va(t, e) {
  if (t == null || typeof t == "string") {
    const r = new j(this).decompose();
    return t == null ? r : r[t];
  }
  j.isMatrixLike(t) || (t = {
    ...t,
    origin: vn(t, this)
  });
  const n = new j(e === !0 ? this : e || !1).transform(t);
  return this.attr("transform", n);
}
A("Element", {
  untransform: ga,
  matrixify: ya,
  toParent: ba,
  toRoot: wa,
  transform: va
});
var ft = class ms extends St {
  flatten() {
    return this.each(function() {
      if (this instanceof ms) return this.flatten().ungroup();
    }), this;
  }
  ungroup(e = this.parent(), n = e.index(this)) {
    return n = n === -1 ? e.children().length : n, this.each(function(r, s) {
      return s[s.length - r - 1].toParent(e, n);
    }), this.remove();
  }
};
D(ft, "Container");
var Jn = class extends ft {
  constructor(t, e = t) {
    super(X("defs", t), e);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
D(Jn, "Defs");
var at = class extends St {
};
D(at, "Shape");
var xa = /* @__PURE__ */ oe({
  cx: () => bs,
  cy: () => ws,
  height: () => xs,
  rx: () => Qn,
  ry: () => tr,
  width: () => vs,
  x: () => gs,
  y: () => ys
});
function Qn(t) {
  return this.attr("rx", t);
}
function tr(t) {
  return this.attr("ry", t);
}
function gs(t) {
  return t == null ? this.cx() - this.rx() : this.cx(t + this.rx());
}
function ys(t) {
  return t == null ? this.cy() - this.ry() : this.cy(t + this.ry());
}
function bs(t) {
  return this.attr("cx", t);
}
function ws(t) {
  return this.attr("cy", t);
}
function vs(t) {
  return t == null ? this.rx() * 2 : this.rx(new z(t).divide(2));
}
function xs(t) {
  return t == null ? this.ry() * 2 : this.ry(new z(t).divide(2));
}
var Ve = class extends at {
  constructor(t, e = t) {
    super(X("ellipse", t), e);
  }
  size(t, e) {
    const n = Xt(this, t, e);
    return this.rx(new z(n.width).divide(2)).ry(new z(n.height).divide(2));
  }
};
P(Ve, xa);
A("Container", { ellipse: G(function(t = 0, e = t) {
  return this.put(new Ve()).size(t, e).move(0, 0);
}) });
D(Ve, "Ellipse");
var _s = class extends ne {
  constructor(t = R.document.createDocumentFragment()) {
    super(t);
  }
  xml(t, e, n) {
    if (typeof t == "boolean" && (n = e, e = t, t = null), t == null || typeof t == "function") {
      const r = new ne(me("wrapper", n));
      return r.add(this.node.cloneNode(!0)), r.xml(!1, n);
    }
    return super.xml(t, !1, n);
  }
};
D(_s, "Fragment");
var _a = /* @__PURE__ */ oe({
  from: () => ks,
  to: () => Ss
});
function ks(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new z(t),
    fy: new z(e)
  }) : this.attr({
    x1: new z(t),
    y1: new z(e)
  });
}
function Ss(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new z(t),
    cy: new z(e)
  }) : this.attr({
    x2: new z(t),
    y2: new z(e)
  });
}
var Te = class extends ft {
  constructor(t, e) {
    super(X(t + "Gradient", typeof t == "string" ? null : t), e);
  }
  attr(t, e, n) {
    return t === "transform" && (t = "gradientTransform"), super.attr(t, e, n);
  }
  bbox() {
    return new ot();
  }
  targets() {
    return Oe(this.node, "fill");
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
P(Te, _a);
A({
  Container: { gradient(...t) {
    return this.defs().gradient(...t);
  } },
  Defs: { gradient: G(function(t, e) {
    return this.put(new Te(t)).update(e);
  }) }
});
D(Te, "Gradient");
var ge = class extends ft {
  constructor(t, e = t) {
    super(X("pattern", t), e);
  }
  attr(t, e, n) {
    return t === "transform" && (t = "patternTransform"), super.attr(t, e, n);
  }
  bbox() {
    return new ot();
  }
  targets() {
    return Oe(this.node, "fill");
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
A({
  Container: { pattern(...t) {
    return this.defs().pattern(...t);
  } },
  Defs: { pattern: G(function(t, e, n) {
    return this.put(new ge()).update(n).attr({
      x: 0,
      y: 0,
      width: t,
      height: e,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
D(ge, "Pattern");
var We = class extends at {
  constructor(t, e = t) {
    super(X("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const n = new R.window.Image();
    return $n(n, "load", function(r) {
      const s = this.parent(ge);
      this.width() === 0 && this.height() === 0 && this.size(n.width, n.height), s instanceof ge && s.width() === 0 && s.height() === 0 && s.size(this.width(), this.height()), typeof e == "function" && e.call(this, r);
    }, this), $n(n, "load error", function() {
      Jt(n);
    }), this.attr("href", n.src = t, Se);
  }
};
pa(function(t, e, n) {
  return (t === "fill" || t === "stroke") && Co.test(e) && (e = n.root().defs().image(e)), e instanceof We && (e = n.root().defs().pattern(0, 0, (r) => {
    r.add(e);
  })), e;
});
A({ Container: { image: G(function(t, e) {
  return this.put(new We()).size(0, 0).load(t, e);
}) } });
D(We, "Image");
var Lt = class extends ee {
  bbox() {
    let t = -1 / 0, e = -1 / 0, n = 1 / 0, r = 1 / 0;
    return this.forEach(function(s) {
      t = Math.max(s[0], t), e = Math.max(s[1], e), n = Math.min(s[0], n), r = Math.min(s[1], r);
    }), new ot(n, r, t - n, e - r);
  }
  move(t, e) {
    const n = this.bbox();
    if (t -= n.x, e -= n.y, !isNaN(t) && !isNaN(e)) for (let r = this.length - 1; r >= 0; r--) this[r] = [this[r][0] + t, this[r][1] + e];
    return this;
  }
  parse(t = [0, 0]) {
    const e = [];
    t instanceof Array ? t = Array.prototype.concat.apply([], t) : t = t.trim().split(Nt).map(parseFloat), t.length % 2 !== 0 && t.pop();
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
    j.isMatrixLike(t) || (t = new j(t));
    for (let e = this.length; e--; ) {
      const [n, r] = this[e];
      this[e][0] = t.a * n + t.c * r + t.e, this[e][1] = t.b * n + t.d * r + t.f;
    }
    return this;
  }
}, er = /* @__PURE__ */ oe({
  MorphArray: () => ka,
  height: () => Ta,
  width: () => $a,
  x: () => Sa,
  y: () => Oa
});
const ka = Lt;
function Sa(t) {
  return t == null ? this.bbox().x : this.move(t, this.bbox().y);
}
function Oa(t) {
  return t == null ? this.bbox().y : this.move(this.bbox().x, t);
}
function $a(t) {
  const e = this.bbox();
  return t == null ? e.width : this.size(t, e.height);
}
function Ta(t) {
  const e = this.bbox();
  return t == null ? e.height : this.size(e.width, t);
}
var ye = class extends at {
  constructor(t, e = t) {
    super(X("line", t), e);
  }
  array() {
    return new Lt([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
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
    } : t = new Lt(t).toLine(), this.attr(t));
  }
  size(t, e) {
    const n = Xt(this, t, e);
    return this.attr(this.array().size(n.width, n.height).toLine());
  }
};
P(ye, er);
A({ Container: { line: G(function(...t) {
  return ye.prototype.plot.apply(this.put(new ye()), t[0] != null ? t : [
    0,
    0,
    0,
    0
  ]);
}) } });
D(ye, "Line");
var qe = class extends ft {
  constructor(t, e = t) {
    super(X("marker", t), e);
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
A({
  Container: { marker(...t) {
    return this.defs().marker(...t);
  } },
  Defs: { marker: G(function(t, e, n) {
    return this.put(new qe()).size(t, e).ref(t / 2, e / 2).viewbox(0, 0, t, e).attr("orient", "auto").update(n);
  }) },
  marker: { marker(t, e, n, r) {
    let s = ["marker"];
    return t !== "all" && s.push(t), s = s.join("-"), t = arguments[1] instanceof qe ? arguments[1] : this.defs().marker(e, n, r), this.attr(s, t);
  } }
});
D(qe, "Marker");
function Qt(t, e) {
  return function(n) {
    return n == null ? this[t] : (this[t] = n, e && e.call(this), this);
  };
}
const Ea = {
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
var nr = class {
  done() {
    return !1;
  }
}, Tn = class extends nr {
  constructor(t = de.ease) {
    super(), this.ease = Ea[t] || t;
  }
  step(t, e, n) {
    return typeof t != "number" ? n < 1 ? t : e : t + (e - t) * this.ease(n);
  }
}, ze = class extends nr {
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
function Or() {
  const t = (this._duration || 500) / 1e3, e = this._overshoot || 0, n = 1e-10, r = Math.PI, s = Math.log(e / 100 + n), i = -s / Math.sqrt(r * r + s * s), o = 3.9 / (i * t);
  this.d = 2 * i * o, this.k = o * o;
}
var Ia = class extends ze {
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
P(Ia, {
  duration: Qt("_duration", Or),
  overshoot: Qt("_overshoot", Or)
});
var Aa = class extends ze {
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
P(Aa, {
  windup: Qt("_windup"),
  p: Qt("P"),
  i: Qt("I"),
  d: Qt("D")
});
const Ma = {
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
}, En = {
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
}, hn = "mlhvqtcsaz".split("");
for (let t = 0, e = hn.length; t < e; ++t) En[hn[t]] = /* @__PURE__ */ function(n) {
  return function(r, s, i) {
    if (n === "H") r[0] = r[0] + s.x;
    else if (n === "V") r[0] = r[0] + s.y;
    else if (n === "A")
      r[5] = r[5] + s.x, r[6] = r[6] + s.y;
    else for (let o = 0, a = r.length; o < a; ++o) r[o] = r[o] + (o % 2 ? s.y : s.x);
    return En[n](r, s, i);
  };
}(hn[t].toUpperCase());
function Na(t) {
  return En[t.segment[0]](t.segment.slice(1), t.p, t.p0);
}
function In(t) {
  return t.segment.length && t.segment.length - 1 === Ma[t.segment[0].toUpperCase()];
}
function Pa(t, e) {
  t.inNumber && Yt(t, !1);
  const n = Wn.test(e);
  if (n) t.segment = [e];
  else {
    const r = t.lastCommand, s = r.toLowerCase();
    t.segment = [s === "m" ? r === s ? "l" : "L" : r];
  }
  return t.inSegment = !0, t.lastCommand = t.segment[0], n;
}
function Yt(t, e) {
  if (!t.inNumber) throw new Error("Parser Error");
  t.number && t.segment.push(parseFloat(t.number)), t.inNumber = e, t.number = "", t.pointSeen = !1, t.hasExponent = !1, In(t) && An(t);
}
function An(t) {
  t.inSegment = !1, t.absolute && (t.segment = Na(t)), t.segments.push(t.segment);
}
function Ca(t) {
  if (!t.segment.length) return !1;
  const e = t.segment[0].toUpperCase() === "A", n = t.segment.length;
  return e && (n === 4 || n === 5);
}
function ja(t) {
  return t.lastToken.toUpperCase() === "E";
}
const La = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function Ra(t, e = !0) {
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
    if (!(!s.inSegment && Pa(s, r))) {
      if (r === ".") {
        if (s.pointSeen || s.hasExponent) {
          Yt(s, !1), --n;
          continue;
        }
        s.inNumber = !0, s.pointSeen = !0, s.number += r;
        continue;
      }
      if (!isNaN(parseInt(r))) {
        if (s.number === "0" || Ca(s)) {
          s.inNumber = !0, s.number = r, Yt(s, !0);
          continue;
        }
        s.inNumber = !0, s.number += r;
        continue;
      }
      if (La.has(r)) {
        s.inNumber && Yt(s, !1);
        continue;
      }
      if (r === "-" || r === "+") {
        if (s.inNumber && !ja(s)) {
          Yt(s, !1), --n;
          continue;
        }
        s.number += r, s.inNumber = !0;
        continue;
      }
      if (r.toUpperCase() === "E") {
        s.number += r, s.hasExponent = !0;
        continue;
      }
      if (Wn.test(r)) {
        if (s.inNumber) Yt(s, !1);
        else if (In(s)) An(s);
        else throw new Error("parser Error");
        --n;
      }
    }
  return s.inNumber && Yt(s, !1), s.inSegment && In(s) && An(s), s.segments;
}
function Da(t) {
  let e = "";
  for (let n = 0, r = t.length; n < r; n++)
    e += t[n][0], t[n][1] != null && (e += t[n][1], t[n][2] != null && (e += " ", e += t[n][2], t[n][3] != null && (e += " ", e += t[n][3], e += " ", e += t[n][4], t[n][5] != null && (e += " ", e += t[n][5], e += " ", e += t[n][6], t[n][7] != null && (e += " ", e += t[n][7])))));
  return e + " ";
}
var Ut = class extends ee {
  bbox() {
    return It().path.setAttribute("d", this.toString()), new ot(It.nodes.path.getBBox());
  }
  move(t, e) {
    const n = this.bbox();
    if (t -= n.x, e -= n.y, !isNaN(t) && !isNaN(e)) for (let r, s = this.length - 1; s >= 0; s--)
      r = this[s][0], r === "M" || r === "L" || r === "T" ? (this[s][1] += t, this[s][2] += e) : r === "H" ? this[s][1] += t : r === "V" ? this[s][1] += e : r === "C" || r === "S" || r === "Q" ? (this[s][1] += t, this[s][2] += e, this[s][3] += t, this[s][4] += e, r === "C" && (this[s][5] += t, this[s][6] += e)) : r === "A" && (this[s][6] += t, this[s][7] += e);
    return this;
  }
  parse(t = "M0 0") {
    return Array.isArray(t) && (t = Array.prototype.concat.apply([], t).toString()), Ra(t);
  }
  size(t, e) {
    const n = this.bbox();
    let r, s;
    for (n.width = n.width === 0 ? 1 : n.width, n.height = n.height === 0 ? 1 : n.height, r = this.length - 1; r >= 0; r--)
      s = this[r][0], s === "M" || s === "L" || s === "T" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y) : s === "H" ? this[r][1] = (this[r][1] - n.x) * t / n.width + n.x : s === "V" ? this[r][1] = (this[r][1] - n.y) * e / n.height + n.y : s === "C" || s === "S" || s === "Q" ? (this[r][1] = (this[r][1] - n.x) * t / n.width + n.x, this[r][2] = (this[r][2] - n.y) * e / n.height + n.y, this[r][3] = (this[r][3] - n.x) * t / n.width + n.x, this[r][4] = (this[r][4] - n.y) * e / n.height + n.y, s === "C" && (this[r][5] = (this[r][5] - n.x) * t / n.width + n.x, this[r][6] = (this[r][6] - n.y) * e / n.height + n.y)) : s === "A" && (this[r][1] = this[r][1] * t / n.width, this[r][2] = this[r][2] * e / n.height, this[r][6] = (this[r][6] - n.x) * t / n.width + n.x, this[r][7] = (this[r][7] - n.y) * e / n.height + n.y);
    return this;
  }
  toString() {
    return Da(this);
  }
};
const Os = (t) => {
  const e = typeof t;
  return e === "number" ? z : e === "string" ? _t.isColor(t) ? _t : Nt.test(t) ? Wn.test(t) ? Ut : ee : cs.test(t) ? z : Mn : rr.indexOf(t.constructor) > -1 ? t.constructor : Array.isArray(t) ? ee : e === "object" ? be : Mn;
};
var Ct = class {
  constructor(t) {
    this._stepper = t || new Tn("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
    this._type || this.type(Os(t));
    let e = new this._type(t);
    return this._type === _t && (e = this._to ? e[this._to[4]]() : this._from ? e[this._from[4]]() : e), this._type === be && (e = this._to ? e.align(this._to) : this._from ? e.align(this._from) : e), e = e.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(e.length)).map(Object).map(function(n) {
      return n.done = !0, n;
    }), e;
  }
}, Mn = class {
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
}, pe = class $s {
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
    }), Object.assign(this, $s.defaults, e), this;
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
pe.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const qa = (t, e) => t[0] < e[0] ? -1 : t[0] > e[0] ? 1 : 0;
var be = class {
  constructor(...t) {
    this.init(...t);
  }
  align(t) {
    const e = this.values;
    for (let n = 0, r = e.length; n < r; ++n) {
      if (e[n + 1] === t[n + 1]) {
        if (e[n + 1] === _t && t[n + 7] !== e[n + 7]) {
          const o = t[n + 7], a = new _t(this.values.splice(n + 3, 5))[o]().toArray();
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
      const r = Os(t[n]), s = new r(t[n]).toArray();
      e.push([
        n,
        r,
        s.length,
        ...s
      ]);
    }
    return e.sort(qa), this.values = e.reduce((n, r) => n.concat(r), []), this;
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
const rr = [
  Mn,
  pe,
  be
];
function za(t = []) {
  rr.push(...[].concat(t));
}
function Ba() {
  P(rr, {
    to(t) {
      return new Ct().type(this.constructor).from(this.toArray()).to(t);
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
var ae = class extends at {
  constructor(t, e = t) {
    super(X("path", t), e);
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
    const n = Xt(this, t, e);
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
ae.prototype.MorphArray = Ut;
A({ Container: { path: G(function(t) {
  return this.put(new ae()).plot(t || new Ut());
}) } });
D(ae, "Path");
var Ts = /* @__PURE__ */ oe({
  array: () => Ya,
  clear: () => Fa,
  move: () => Ha,
  plot: () => Ua,
  size: () => Ga
});
function Ya() {
  return this._array || (this._array = new Lt(this.attr("points")));
}
function Fa() {
  return delete this._array, this;
}
function Ha(t, e) {
  return this.attr("points", this.array().move(t, e));
}
function Ua(t) {
  return t == null ? this.array() : this.clear().attr("points", typeof t == "string" ? t : this._array = new Lt(t));
}
function Ga(t, e) {
  const n = Xt(this, t, e);
  return this.attr("points", this.array().size(n.width, n.height));
}
var Ee = class extends at {
  constructor(t, e = t) {
    super(X("polygon", t), e);
  }
};
A({ Container: { polygon: G(function(t) {
  return this.put(new Ee()).plot(t || new Lt());
}) } });
P(Ee, er);
P(Ee, Ts);
D(Ee, "Polygon");
var Ie = class extends at {
  constructor(t, e = t) {
    super(X("polyline", t), e);
  }
};
A({ Container: { polyline: G(function(t) {
  return this.put(new Ie()).plot(t || new Lt());
}) } });
P(Ie, er);
P(Ie, Ts);
D(Ie, "Polyline");
var Ke = class extends at {
  constructor(t, e = t) {
    super(X("rect", t), e);
  }
};
P(Ke, {
  rx: Qn,
  ry: tr
});
A({ Container: { rect: G(function(t, e) {
  return this.put(new Ke()).size(t, e);
}) } });
D(Ke, "Rect");
var ln = class {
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
const Y = {
  nextDraw: null,
  frames: new ln(),
  timeouts: new ln(),
  immediates: new ln(),
  timer: () => R.window.performance || R.window.Date,
  frame(t) {
    const e = Y.frames.push({ run: t });
    return Y.nextDraw === null && (Y.nextDraw = R.window.requestAnimationFrame(Y._draw)), e;
  },
  timeout(t, e) {
    e = e || 0;
    const n = Y.timer().now() + e, r = Y.timeouts.push({
      run: t,
      time: n
    });
    return Y.nextDraw === null && (Y.nextDraw = R.window.requestAnimationFrame(Y._draw)), r;
  },
  immediate(t) {
    const e = Y.immediates.push(t);
    return Y.nextDraw === null && (Y.nextDraw = R.window.requestAnimationFrame(Y._draw)), e;
  },
  cancelFrame(t) {
    t != null && Y.frames.remove(t);
  },
  clearTimeout(t) {
    t != null && Y.timeouts.remove(t);
  },
  cancelImmediate(t) {
    t != null && Y.immediates.remove(t);
  },
  _draw(t) {
    try {
      let e = null;
      const n = Y.timeouts.last();
      for (; (e = Y.timeouts.shift()) && (t >= e.time ? e.run() : Y.timeouts.push(e), e !== n); )
        ;
      let r = null;
      const s = Y.frames.last();
      for (; r !== s && (r = Y.frames.shift()); ) r.run(t);
      let i = null;
      for (; i = Y.immediates.shift(); ) i();
    } finally {
      const e = Y.timeouts.first() || Y.frames.first() || Y.immediates.first();
      Y.nextDraw = e ? R.window.requestAnimationFrame(Y._draw) : null;
    }
  }
}, Xa = function(t) {
  const e = t.start, n = t.runner.duration();
  return {
    start: e,
    duration: n,
    end: e + n,
    runner: t.runner
  };
}, Va = function() {
  const t = R.window;
  return (t.performance || t.Date).now();
};
var Es = class extends $e {
  constructor(t = Va) {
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
    if (t == null) return this._runners.map(Xa);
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
    return Y.cancelFrame(this._nextFrame), this._nextFrame = null, t ? this._stepImmediate() : this._paused ? this : (this._nextFrame = Y.frame(this._step), this);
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
    Y.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: t } of this._runners || [])
      t._retired = !0, t._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
A({ Element: { timeline: function(t) {
  return t == null ? (this._timeline = this._timeline || new Es(), this._timeline) : (this._timeline = t, this);
} } });
var Mt = class Re extends $e {
  constructor(e) {
    super(), this.id = Re.id++, e = e ?? de.duration, e = typeof e == "function" ? new ze(e) : e, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof e == "number" && e, this._isDeclarative = e instanceof ze, this._stepper = this._isDeclarative ? e : new Tn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new j(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(e, n, r) {
    let s = 1, i = !1, o = 0;
    return e = e ?? de.duration, n = n ?? de.delay, r = r || "last", typeof e == "object" && !(e instanceof nr) && (n = e.delay ?? n, r = e.when ?? r, i = e.swing || i, s = e.times ?? s, o = e.wait ?? o, e = e.duration ?? de.duration), {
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
    const s = Re.sanitise(e, n, r), i = new Re(s.duration);
    return this._timeline && i.timeline(this._timeline), this._element && i.element(this._element), i.loop(s).schedule(s.delay, s.when);
  }
  clearTransform() {
    return this.transforms = new j(), this;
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
    return this._stepper = new Tn(e), this;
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
      const c = function(h) {
        const b = o * Math.floor(h % (2 * (s + r)) / (s + r)), m = b && !a || !b && a, y = Math.pow(-1, m) * (h % (s + r)) / r + m;
        return Math.max(Math.min(y, 1), 0);
      }, l = i * (s + r) - s;
      return u = n <= 0 ? Math.round(c(1e-5)) : n < l ? c(n) : Math.round(c(l - 1e-5)), u;
    }
    const d = Math.floor(this.loops()), f = o && d % 2 === 0;
    return u = d + (f && !a || a && f ? e : 1 - e), this.loops(u);
  }
  progress(e) {
    return e == null ? Math.min(1, this._time / this.duration()) : this.time(e * this.duration());
  }
  queue(e, n, r, s) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: e || Sr,
      runner: n || Sr,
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
    if (e instanceof Es || (r = n, n = e, e = this.timeline()), !e) throw Error("Runner cannot be scheduled without timeline");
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
    return (s || a) && (this._initialise(s), this.transforms = new j(), d = this._run(a ? e : r), this._transformActive = u, this.fire("step", this)), this.done = this.done || d && a, this.done && !n && this.fire("finished", this), this;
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
Mt.id = 0;
var Nn = class {
  constructor(t = new j(), e = -1, n = !0, r = !1) {
    this.transforms = t, this.id = e, this.done = n, this._isAbsoluteTransform = r, this._transformActive = !0, this._retired = !0;
  }
};
P([Mt, Nn], { mergeWith(t) {
  return new Nn(this._isAbsoluteTransform ? this.transforms : t.transforms.lmultiply(this.transforms), t.id, !0, t._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Is = (t, e) => t.lmultiplyO(e), As = (t) => t.transforms, Wa = (t) => t._transformActive;
function Ms(t) {
  const e = t.filter(Wa);
  let n = 0;
  for (let r = 0; r < e.length; ++r) e[r]._isAbsoluteTransform && (n = r);
  return e.slice(n);
}
function Ka() {
  const t = Ms(this._transformationRunners.runners).map(As).reduce(Is, new j());
  this.transform(t), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var Za = class {
  constructor() {
    this.runners = [];
  }
  add(t) {
    var e;
    if (!(0, Ft.default)(e = this.runners).call(e, t))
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
A({ Element: {
  animate(t, e, n) {
    const r = Mt.sanitise(t, e, n), s = this.timeline();
    return new Mt(r.duration).loop(r).element(this).timeline(s.play()).schedule(r.delay, r.when);
  },
  delay(t, e) {
    return this.animate(0, t, e);
  },
  _currentTransform(t) {
    const e = this._transformationRunners.runners, n = e.indexOf(t);
    return Ms(e.slice(0, n + 1)).map(As).reduce(Is, new j());
  },
  _addRunner(t) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new j(this)), this._transformationRunners.add(t), Y.cancelImmediate(this._frameId), this._frameId = Y.immediate(Ka.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new Za().add(new Nn(new j(this))));
  }
} });
const Ja = (t, e) => t.filter((n) => !(0, Ft.default)(e).call(e, n));
P(Mt, {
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
    let i = new Ct(this._stepper).to(r), o = Object.keys(r);
    return this.queue(function() {
      i = i.from(this.element()[t](o));
    }, function(a) {
      return this.element()[t](i.at(a).valueOf()), i.done();
    }, function(a) {
      const u = Ja(Object.keys(a), o);
      if (u.length && i.from() != null) {
        const f = this.element()[t](u), c = new be(i.from()).valueOf();
        Object.assign(c, f), i.from(c);
      }
      const d = new be(i.to()).valueOf();
      Object.assign(d, a), i.to(d), o = Object.keys(d);
    }), this._rememberMorpher(t, i), this;
  },
  zoom(t, e) {
    if (this._tryRetarget("zoom", t, e)) return this;
    let n = new Ct(this._stepper).to(new z(t));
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
    const r = j.isMatrixLike(t);
    n = t.affine != null ? t.affine : n ?? !r;
    const s = new Ct(this._stepper).type(n ? pe : j), i = n ? new Ct(this._stepper).type(j) : s;
    let o, a, u, d, f;
    function c() {
      a = a || this.element(), o = o || vn(t, a), f = new j(e ? void 0 : a), a._addRunner(this);
    }
    function l(b) {
      e || this.clearTransform();
      const { x: m, y } = new J(o).transform(a._currentTransform(this)), x = {
        ...t,
        origin: [m, y]
      };
      x.relative === !0 && delete x.relative;
      let _ = new j(x), S = this._isDeclarative && u ? u : f, $ = s;
      if (n) {
        const g = _.decompose(m, y), w = S.decompose(m, y);
        if (!new pe(g).toArray().concat(new pe(w).toArray()).every(Number.isFinite)) $ = i;
        else {
          _ = g, S = w;
          const v = _.rotate, E = S.rotate, I = [
            v - 360,
            v,
            v + 360
          ], M = I.map((C) => Math.abs(C - E)), L = Math.min(...M), B = M.indexOf(L);
          _.rotate = I[B];
        }
      }
      e && $ === s && (r || (_.rotate = t.rotate || 0), this._isDeclarative && d && (S.rotate = d)), $.from(S), $.to(_);
      const p = $.at(b);
      return d = p.rotate, u = new j(p), this.addTransform(u), a._addRunner(this), $.done();
    }
    function h(b) {
      o = vn(b, a), t = { ...b };
    }
    return this.queue(c, l, h, !0), this._isDeclarative && this._rememberMorpher("transform", s), this;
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
    if (e = new z(e), this._tryRetarget(t, e)) return this;
    const n = new Ct(this._stepper).to(e);
    let r = null;
    return this.queue(function() {
      r = this.element()[t](), n.from(r), n.to(r + e);
    }, function(s) {
      return this.element()[t](n.at(s)), n.done();
    }, function(s) {
      n.to(r + new z(s));
    }), this._rememberMorpher(t, n), this;
  },
  _queueObject(t, e) {
    if (this._tryRetarget(t, e)) return this;
    const n = new Ct(this._stepper).to(e);
    return this.queue(function() {
      n.from(this.element()[t]());
    }, function(r) {
      return this.element()[t](n.at(r)), n.done();
    }), this._rememberMorpher(t, n), this;
  },
  _queueNumber(t, e) {
    return this._queueObject(t, new z(e));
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
    const n = Xt(this._element, t, e);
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
    const s = new Ct(this._stepper).type(this._element.MorphArray).to(t);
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
    return this._queueObject("viewbox", new ot(t, e, n, r));
  },
  update(t) {
    return typeof t != "object" ? this.update({
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }) : (t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", t.offset), this);
  }
});
P(Mt, {
  rx: Qn,
  ry: tr,
  from: ks,
  to: Ss
});
D(Mt, "Runner");
var sr = class extends ft {
  constructor(t, e = t) {
    super(X("svg", t), e), this.namespace();
  }
  defs() {
    return this.isRoot() ? nt(this.node.querySelector("defs")) || this.put(new Jn()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof R.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: Gn,
      version: "1.1"
    }).attr("xmlns:xlink", Se, an) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, an).attr("xmlns:svgjs", null, an);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
A({ Container: { nested: G(function() {
  return this.put(new sr());
}) } });
D(sr, "Svg", !0);
var ir = class extends ft {
  constructor(t, e = t) {
    super(X("symbol", t), e);
  }
};
A({ Container: { symbol: G(function() {
  return this.put(new ir());
}) } });
D(ir, "Symbol");
var Ns = /* @__PURE__ */ oe({
  amove: () => uc,
  ax: () => ac,
  ay: () => cc,
  build: () => hc,
  center: () => oc,
  cx: () => sc,
  cy: () => ic,
  length: () => tc,
  move: () => rc,
  plain: () => Qa,
  x: () => ec,
  y: () => nc
});
function Qa(t) {
  return this._build === !1 && this.clear(), this.node.appendChild(R.document.createTextNode(t)), this;
}
function tc() {
  return this.node.getComputedTextLength();
}
function ec(t, e = this.bbox()) {
  return t == null ? e.x : this.attr("x", this.attr("x") + t - e.x);
}
function nc(t, e = this.bbox()) {
  return t == null ? e.y : this.attr("y", this.attr("y") + t - e.y);
}
function rc(t, e, n = this.bbox()) {
  return this.x(t, n).y(e, n);
}
function sc(t, e = this.bbox()) {
  return t == null ? e.cx : this.attr("x", this.attr("x") + t - e.cx);
}
function ic(t, e = this.bbox()) {
  return t == null ? e.cy : this.attr("y", this.attr("y") + t - e.cy);
}
function oc(t, e, n = this.bbox()) {
  return this.cx(t, n).cy(e, n);
}
function ac(t) {
  return this.attr("x", t);
}
function cc(t) {
  return this.attr("y", t);
}
function uc(t, e) {
  return this.ax(t).ay(e);
}
function hc(t) {
  return this._build = !!t, this;
}
var yt = class extends at {
  constructor(t, e = t) {
    super(X("text", t), e), this.dom.leading = this.dom.leading ?? new z(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(t) {
    return t == null ? this.dom.leading : (this.dom.leading = new z(t), this.rebuild());
  }
  rebuild(t) {
    if (typeof t == "boolean" && (this._rebuild = t), this._rebuild) {
      const e = this;
      let n = 0;
      const r = this.dom.leading;
      this.each(function(s) {
        if (xn(this.node)) return;
        const i = R.window.getComputedStyle(this.node).getPropertyValue("font-size"), o = r * new z(i);
        this.dom.newLined && (this.attr("x", e.attr("x")), this.text() === `
` ? n += o : (this.attr("dy", s ? o + n : 0), n = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(t) {
    return this.dom = t, this.dom.leading = new z(t.leading || 1.3), this;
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
        if (e[r].nodeName === "textPath" || xn(e[r])) {
          r === 0 && (n = r + 1);
          continue;
        }
        r !== n && e[r].nodeType !== 3 && nt(e[r]).dom.newLined === !0 && (t += `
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
P(yt, Ns);
A({ Container: {
  text: G(function(t = "") {
    return this.put(new yt()).text(t);
  }),
  plain: G(function(t = "") {
    return this.put(new yt()).plain(t);
  })
} });
D(yt, "Text");
var Ze = class extends at {
  constructor(t, e = t) {
    super(X("tspan", t), e), this._build = !1;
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
    if (!(t instanceof yt)) return this;
    const e = t.index(this), n = R.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = t.dom.leading * new z(n);
    return this.dy(e ? r : 0).attr("x", t.x());
  }
  text(t) {
    return t == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof t == "function" ? (this.clear().build(!0), t.call(this, this), this.build(!1)) : this.plain(t), this);
  }
};
P(Ze, Ns);
A({
  Tspan: { tspan: G(function(t = "") {
    const e = new Ze();
    return this._build || this.clear(), this.put(e).text(t);
  }) },
  Text: { newLine: function(t = "") {
    return this.tspan(t).newLine();
  } }
});
D(Ze, "Tspan");
var or = class extends at {
  constructor(t, e = t) {
    super(X("circle", t), e);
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
    return this.radius(new z(t).divide(2));
  }
};
P(or, {
  x: gs,
  y: ys,
  cx: bs,
  cy: ws,
  width: vs,
  height: xs
});
A({ Container: { circle: G(function(t = 0) {
  return this.put(new or()).size(t).move(0, 0);
}) } });
D(or, "Circle");
var Pn = class extends ft {
  constructor(t, e = t) {
    super(X("clipPath", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unclip();
    }), super.remove();
  }
  targets() {
    return Oe(this.node, "clip-path");
  }
};
A({
  Container: { clip: G(function() {
    return this.defs().put(new Pn());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(t) {
      const e = t instanceof Pn ? t : this.parent().clip().add(t);
      return this.attr("clip-path", "url(#" + e.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
D(Pn, "ClipPath");
var Ps = class extends St {
  constructor(t, e = t) {
    super(X("foreignObject", t), e);
  }
};
A({ Container: { foreignObject: G(function(t, e) {
  return this.put(new Ps()).size(t, e);
}) } });
D(Ps, "ForeignObject");
var Cs = /* @__PURE__ */ oe({
  dmove: () => lc,
  dx: () => dc,
  dy: () => fc,
  height: () => pc,
  move: () => mc,
  size: () => gc,
  width: () => yc,
  x: () => bc,
  y: () => wc
});
function lc(t, e) {
  return this.children().forEach((n) => {
    let r;
    try {
      r = n.node instanceof po().SVGSVGElement ? new ot(n.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : n.bbox();
    } catch {
      return;
    }
    const s = new j(n), i = s.translate(t, e).transform(s.inverse()), o = new J(r.x, r.y).transform(i);
    n.dmove(o.x - r.x, o.y - r.y);
  }), this;
}
function dc(t) {
  return this.dmove(t, 0);
}
function fc(t) {
  return this.dmove(0, t);
}
function pc(t, e = this.bbox()) {
  return t == null ? e.height : this.size(e.width, t, e);
}
function mc(t = 0, e = 0, n = this.bbox()) {
  const r = t - n.x, s = e - n.y;
  return this.dmove(r, s);
}
function gc(t, e, n = this.bbox()) {
  const r = Xt(this, t, e, n), s = r.width / n.width, i = r.height / n.height;
  return this.children().forEach((o) => {
    const a = new J(n).transform(new j(o).inverse());
    o.scale(s, i, a.x, a.y);
  }), this;
}
function yc(t, e = this.bbox()) {
  return t == null ? e.width : this.size(t, e.height, e);
}
function bc(t, e = this.bbox()) {
  return t == null ? e.x : this.move(t, e.y, e);
}
function wc(t, e = this.bbox()) {
  return t == null ? e.y : this.move(e.x, t, e);
}
var ar = class extends ft {
  constructor(t, e = t) {
    super(X("g", t), e);
  }
};
P(ar, Cs);
A({ Container: { group: G(function() {
  return this.put(new ar());
}) } });
D(ar, "G");
var Be = class extends ft {
  constructor(t, e = t) {
    super(X("a", t), e);
  }
  target(t) {
    return this.attr("target", t);
  }
  to(t) {
    return this.attr("href", t, Se);
  }
};
P(Be, Cs);
A({
  Container: { link: G(function(t) {
    return this.put(new Be()).to(t);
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
      return e || (e = new Be(), this.wrap(e)), typeof t == "function" ? t.call(e, e) : e.to(t), this;
    },
    linker() {
      const t = this.parent();
      return t && t.node.nodeName.toLowerCase() === "a" ? t : null;
    }
  }
});
D(Be, "A");
var Cn = class extends ft {
  constructor(t, e = t) {
    super(X("mask", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unmask();
    }), super.remove();
  }
  targets() {
    return Oe(this.node, "mask");
  }
};
A({
  Container: { mask: G(function() {
    return this.defs().put(new Cn());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(t) {
      const e = t instanceof Cn ? t : this.parent().mask().add(t);
      return this.attr("mask", "url(#" + e.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
D(Cn, "Mask");
var js = class extends St {
  constructor(t, e = t) {
    super(X("stop", t), e);
  }
  update(t) {
    return (typeof t == "number" || t instanceof z) && (t = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", new z(t.offset)), this;
  }
};
A({ Gradient: { stop: function(t, e, n) {
  return this.put(new js()).update(t, e, n);
} } });
D(js, "Stop");
function vc(t, e) {
  if (!t) return "";
  if (!e) return t;
  let n = t + "{";
  for (const r in e) n += ss(r) + ":" + e[r] + ";";
  return n += "}", n;
}
var jn = class extends St {
  constructor(t, e = t) {
    super(X("style", t), e);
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
    return this.addText(vc(t, e));
  }
};
A("Dom", {
  style(t, e) {
    return this.put(new jn()).rule(t, e);
  },
  fontface(t, e, n) {
    return this.put(new jn()).font(t, e, n);
  }
});
D(jn, "Style");
var cr = class extends yt {
  constructor(t, e = t) {
    super(X("textPath", t), e);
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
A({
  Container: { textPath: G(function(t, e) {
    return t instanceof yt || (t = this.text(t)), t.path(e);
  }) },
  Text: {
    path: G(function(t, e = !0) {
      const n = new cr();
      t instanceof ae || (t = this.defs().path(t)), n.attr("href", "#" + t, Se);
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
      return t instanceof yt || (t = new yt().addTo(this.parent()).text(t)), t.path(this);
    }),
    targets() {
      return Oe(this.node, "href", "textPath");
    }
  }
});
cr.prototype.MorphArray = Ut;
D(cr, "TextPath");
var Ls = class extends at {
  constructor(t, e = t) {
    super(X("use", t), e);
  }
  use(t, e) {
    return this.attr("href", (e || "") + "#" + t, Se);
  }
};
A({ Container: { use: G(function(t, e) {
  return this.put(new Ls()).use(t, e);
}) } });
D(Ls, "Use");
P([
  sr,
  ir,
  We,
  ge,
  qe
], st("viewbox"));
P([
  ye,
  Ie,
  Ee,
  ae
], st("marker"));
P(yt, st("Text"));
P(ae, st("Path"));
P(Jn, st("Defs"));
P([yt, Ze], st("Tspan"));
P([
  Ke,
  Ve,
  Te,
  Mt
], st("radius"));
P($e, st("EventTarget"));
P(ne, st("Dom"));
P(St, st("Element"));
P(at, st("Shape"));
P([ft, _s], st("Container"));
P(Te, st("Gradient"));
P(Mt, st("Runner"));
At.extend(xi());
za([
  z,
  _t,
  ot,
  j,
  ee,
  Lt,
  Ut,
  J
]);
Ba();
const xc = 10, zt = (t) => String(Math.round(t * 1e3) / 1e3);
function $r(t, e, n = xc) {
  const r = Math.max(0, Number(t) || 0), s = Math.max(0, Number(e) || 0), i = Math.max(0, Math.min(Number(n) || 0, r / 2, s / 2));
  if (!i) return `M 0 0 H ${zt(r)} V ${zt(s)} H 0 Z`;
  const o = zt(i), a = (u, d) => `A ${o} ${o} 0 0 1 ${zt(u)} ${zt(d)}`;
  return [
    `M ${o} 0`,
    `H ${zt(r - i)}`,
    a(r, i),
    `V ${zt(s - i)}`,
    a(r - i, s),
    `H ${o}`,
    a(0, s - i),
    `V ${o}`,
    a(i, 0),
    "Z"
  ].join(" ");
}
const tt = /* @__PURE__ */ new Map();
tt.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
tt.set("roundedrectangle", {
  path: $r(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (t, e) => $r(t, e)
});
tt.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
tt.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
tt.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
tt.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
tt.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
tt.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
tt.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
tt.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
tt.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
tt.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
tt.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
tt.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
tt.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function _c() {
  return Array.from(tt.keys());
}
const Bt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", kc = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${Bt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${Bt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${Bt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${Bt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${Bt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${Bt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${Bt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
function Sc() {
  return { ...kc };
}
function U(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const Oc = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, $c = /^https?:\/\/[^\s]+$/i, Rs = 2e3, Tc = /^[A-Za-z0-9_-]{1,64}$/;
function Ye(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((r) => r.toLowerCase() === n);
}
function W(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? Ye(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const r = zn(e);
        return r.ok ? null : `${n} is not a usable custom shape: ${r.message}`;
      }
      return Ye(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((r) => typeof r == "string" && t.values.includes(r)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && Oc.test(e.trim()) ? null : `${n} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return U(e) && Object.keys(e).every((r) => r === "x" || r === "y") && [e.x, e.y].every((r) => typeof r == "number" && Number.isFinite(r) && Math.abs(r) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return U(e) ? null : `${n} must be an object.`;
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= Rs && $c.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && Tc.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
  }
}
function gt(t) {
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
      return { oneOf: [{ type: "string", enum: [...t.values] }, Ec()] };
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
        maxLength: Rs,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
  }
}
function Ec() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: sn.maxName },
      d: { type: "string", minLength: 1, maxLength: sn.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: sn.maxName } }
      }
    }
  };
}
function Ic(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const ut = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), Ac = ["solid", "dashed", "dotted", "combo"], Mc = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), Nc = ["front", "back"], Pc = ["left", "middle", "right"], Cc = ["top", "middle", "bottom"], Ln = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), Tr = Object.keys(Ln), H = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...ut("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (e && typeof e == "object") {
        const s = zn(e);
        s.ok && di(t, s.shape);
        return;
      }
      const r = Ye(n.shapes, e);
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
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...ut("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...ut("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...ut("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...ut("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...ut("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...ut("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: Ac }),
    description: "Border line style.",
    ...ut("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...ut("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = Ye(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...ut("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: Pc }), description: "Horizontal text alignment.", ...ut("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: Cc }), description: "Vertical text alignment.", ...ut("textYAlign") },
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
    spec: () => ({ type: "list", values: Tr }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, r] of Object.entries(Ln)) t[r] = !e.includes(n);
    },
    read: (t) => Tr.filter((e) => t[Ln[e]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (t, e) => {
      t.isLocked = e;
    },
    read: (t) => t.isLocked === !0
  }
}, Ae = {
  order: {
    spec: { type: "enum", values: Nc },
    description: "Bring the note to the front or send it to the back."
  }
}, jc = [...Object.keys(H), ...Object.keys(Ae)], Lc = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), ur = Object.keys(H).filter((t) => !Lc.has(t)), ce = [
  "add_nodes",
  "update_nodes",
  "delete_nodes",
  "duplicate_nodes",
  "connect_nodes",
  "disconnect_nodes",
  "update_connections",
  "arrange_nodes",
  "update_slate"
], Je = {
  add_nodes: ["kind", "count", "shape", "preset", "text", "ids", "x", "y", "width", "height", "placement", "style", "media", "photo"],
  update_nodes: ["kind", "target", "changes"],
  delete_nodes: ["kind", "target"],
  duplicate_nodes: ["kind", "target", "offset", "ids"],
  connect_nodes: ["kind", "from", "to", "ids", "style"],
  disconnect_nodes: ["kind", "from", "to", "connectionIds"],
  update_connections: ["kind", "from", "to", "connectionIds", "changes"],
  arrange_nodes: ["kind", "target", "layout", "gap"],
  update_slate: ["kind", "changes"]
}, Ds = ["left", "right", "above", "below", "center"], qs = ["row", "column", "grid"], Rc = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], Dc = ["distribute-horizontal", "distribute-vertical"], hr = ["row", "column", "grid", "circle", ...Rc, ...Dc, "tidy", "tree"], lr = ["text", "sticky"], qc = 75, zc = Object.freeze({ x: 20, y: 20 }), Bc = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), Er = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, Ir = 200, Yc = Object.freeze([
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
function Qe(t = {}) {
  return {
    shapes: [...t.shapes ?? _c()],
    fonts: [...t.fonts ?? Yc],
    animations: Object.keys(Sc()),
    effects: [...Mc]
  };
}
function tn(t = {}) {
  return { ...Bc, ...t.limits || {} };
}
class Q extends Error {
  constructor(e, n, r, s) {
    super(r), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const Fc = ["bezier", "orthogonal", "straight", "linear", "curved"], Hc = ["cubic", "quadratic"], Uc = ["solid", "dashed", "dotted"], Gc = ["follow", "pinned"], Ar = ["follow", "pinned", "top", "right", "bottom", "left"], Rt = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: Fc }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: Hc }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: Uc }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: Gc },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: Ar },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: Ar },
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
}, dr = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], fr = Object.keys(Rt).filter((t) => !dr.includes(t)), dn = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, we = "__free_", zs = ["linear", "radial"], Bs = ["horizontal", "vertical", "diagonal"], pr = ["cover", "contain", "repeat"], Fe = 0.8, Ys = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, Fs = 2e3;
function Xc(t) {
  return typeof t == "string" && t.length <= Fs && Ys.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const Pe = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), Mr = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), re = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...Pe("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...Pe("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors, direction?, angle?}} or {color, picture: {url, fit?, dim?}}. A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...Qc(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const r = t.options.style;
      if (U(r) && typeof r.id == "string") {
        const s = { ...U(r.overrides) ? r.overrides : {}, bg: e.color }, i = tu(e);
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
    ...Pe("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...Pe("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...Mr("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...Mr("snapToObjects") },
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
function Hs(t, e) {
  if (!U(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    s !== "color" && s !== "gradient" && s !== "picture" && n.push(`${e} has an unknown field: ${s}.`);
  const r = W({ type: "color" }, t.color, `${e}.color`);
  if (r && n.push(r), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...Vc(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!U(s)) return [...n, `${e}.gradient must be an object {type, colors, direction?, angle?}.`];
    for (const o of Object.keys(s))
      ["type", "colors", "direction", "angle"].includes(o) || n.push(`${e}.gradient has an unknown field: ${o}.`);
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const i = W({ type: "enum", values: zs }, s.type, `${e}.gradient.type`);
    if (i && n.push(i), s.direction !== void 0) {
      const o = W({ type: "enum", values: Bs }, s.direction, `${e}.gradient.direction`);
      o && n.push(o);
    }
    !Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colours.`) : s.colors.forEach((o, a) => {
      const u = W({ type: "color" }, o, `${e}.gradient.colors[${a}]`);
      u && n.push(u);
    });
  }
  return n;
}
function Vc(t, e) {
  if (!U(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const r of Object.keys(t))
    ["url", "fit", "dim"].includes(r) || n.push(`${e} has an unknown field: ${r}.`);
  if (Xc(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const r = W({ type: "enum", values: pr }, t.fit, `${e}.fit`);
    r && n.push(r);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > Fe) && n.push(`${e}.dim must be a number from 0 to ${Fe}.`), n;
}
const Wc = /^[a-z][a-z-]{0,39}$/, Kc = ["bg", "palette", "fonts", "background"];
function Zc(t, e, n) {
  if (t === null) return [];
  if (!U(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const r = [];
  for (const i of Object.keys(t))
    ["id", "overrides", "v"].includes(i) || r.push(`${e} has an unknown field: ${i}.`);
  (typeof t.id != "string" || !Wc.test(t.id)) && r.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && r.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return r;
  if (!U(s)) return [...r, `${e}.overrides must be an object.`];
  for (const i of Object.keys(s))
    Kc.includes(i) || r.push(`${e}.overrides has an unknown field: ${i}.`);
  if (s.bg !== void 0) {
    const i = W({ type: "color" }, s.bg, `${e}.overrides.bg`);
    i && r.push(i);
  }
  if (s.background !== void 0) {
    const i = s.background, o = `${e}.overrides.background`;
    if (!U(i) || Object.keys(i).length !== 1 || !["gradient", "picture"].includes(Object.keys(i)[0]))
      r.push(`${o} must be {gradient} or {picture}.`);
    else {
      const a = typeof s.bg == "string" ? s.bg : "#ffffff";
      r.push(...Hs({ color: a, ...i }, o).filter((u) => !u.startsWith(`${o}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? r.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((i, o) => {
    const a = typeof i == "string" ? i.split("-") : [i];
    a.length > 2 && r.push(`${e}.overrides.palette[${o}] must be a color or a "from-to" pair.`);
    for (const u of a) {
      const d = W({ type: "color" }, u, `${e}.overrides.palette[${o}]`);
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
const Jc = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function Qc(t) {
  const e = t.gradient, n = t.picture, r = typeof e?.angle == "number" ? e.angle : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    backgroundGradientColors: e?.colors ?? [],
    backgroundGradientStrategy: e?.direction ?? (r !== void 0 ? Jc(r) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? r : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function tu(t) {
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
function Us() {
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
          bg: gt({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: Gs(), picture: Xs() }
          }
        }
      }
    }
  };
}
function Gs() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type", "colors"],
    properties: {
      type: { type: "string", enum: [...zs] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: gt({ type: "color" }) },
      direction: { type: "string", enum: [...Bs] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function Xs() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: Fs, pattern: Ys.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...pr], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: Fe, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function Vs() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: gt({ type: "color" }),
      gradient: Gs(),
      picture: Xs()
    }
  };
}
function eu(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const s = pr.includes(t.backgroundSize) ? t.backgroundSize : "cover", i = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, Fe) : 0;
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
const nu = ["ids", "text", "match", "all", "within", "groupId"], ru = ["ids", "text", "within", "groupId"];
function Zt(t, e) {
  if (!U(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    nu.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const r = ru.filter((s) => t[s] !== void 0);
  if (r.length > 1 && n.push(`${e} must name notes one way, not by ${r.join(" and ")}.`), !r.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = W({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    U(s) && Object.keys(s).every((o) => ["x", "y", "width", "height"].includes(o)) && ["x", "y", "width", "height"].every((o) => typeof s[o] == "number" && Number.isFinite(s[o])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function Ws() {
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
const Ks = ["youtube", "vimeo", "loom"], su = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom"
}), ph = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com"
]), iu = Object.freeze({ width: 320, height: 180 }), lt = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), Zs = /^[A-Za-z0-9_-]{11}$/, Rn = /^\d{1,12}$/, Dn = /^[0-9a-f]{6,20}$/i, Js = /^[0-9a-f]{32}$/i, ou = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), au = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), cu = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]);
function mr(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const r = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!r || !r[0]) return;
    n = Number(r[1] || 0) * 3600 + Number(r[2] || 0) * 60 + Number(r[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= lt.startSeconds ? n : void 0;
}
function gr(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function uu(t) {
  const e = gr(t), n = t.pathname.split("/").filter(Boolean);
  let r;
  if (e === "youtu.be" ? r = n[0] : n[0] === "watch" ? r = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (r = n[1]), !r || !Zs.test(r)) return null;
  const s = mr(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: r, url: `https://www.youtube.com/watch?v=${r}`, ...s ? { start: s } : {} };
}
function hu(t) {
  const e = gr(t), n = t.pathname.split("/").filter(Boolean);
  let r, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    r = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const o = n.findIndex((u) => Rn.test(u));
    if (o < 0) return null;
    r = n[o];
    const a = n[o + 1];
    a && Dn.test(a) && (s = a);
  }
  if (!r || !Rn.test(r)) return null;
  s !== void 0 && !Dn.test(s) && (s = void 0);
  const i = mr((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: r,
    url: s ? `https://vimeo.com/${r}/${s}` : `https://vimeo.com/${r}`,
    ...s ? { hash: s } : {},
    ...i ? { start: i } : {}
  };
}
function lu(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !Js.test(n)) return null;
  const r = n.toLowerCase(), s = mr(t.searchParams.get("t"));
  return { provider: "loom", id: r, url: `https://www.loom.com/share/${r}`, ...s ? { start: s } : {} };
}
function Qs(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > lt.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const r = gr(n);
  return ou.has(r) ? uu(n) : au.has(r) ? hu(n) : cu.has(r) ? lu(n) : null;
}
const mh = (t) => Qs(t) !== null;
function gh(t, { play: e = !1 } = {}) {
  const n = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!Zs.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && r.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${r}`;
    }
    case "vimeo": {
      if (!Rn.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, dnt: "1" });
      return t.hash && Dn.test(t.hash) && r.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${r}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!Js.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: n, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && r.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${r}`;
    }
    default:
      return null;
  }
}
const du = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, Nr = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, Pr = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function ti(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], r = Object.keys(e).filter((f) => !n.includes(f));
  if (r.length) return { ok: !1, message: `has fields it does not take: ${r.join(", ")}.` };
  const s = Qs(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > lt.urlLength || !du.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const i = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= lt.startSeconds ? e.start : NaN;
  if (Number.isNaN(i)) return { ok: !1, message: `start must be whole seconds from 1 to ${lt.startSeconds}.` };
  const o = Nr(e.title, lt.titleLength), a = Nr(e.author, lt.authorLength), u = Pr(e.posterWidth), d = Pr(e.posterHeight);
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
function fu(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover", t.backgroundColor = "#111418", t.borderColor = "#111418", t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function pu(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !Ks.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function yh(t) {
  if (!t || !Ks.includes(t.provider)) return "Video";
  const e = su[t.provider];
  return t.title ? `Video: ${t.title} (${e})` : `${e} video`;
}
const xt = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), mu = 320, gu = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, se = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= xt.dimension ? Math.round(t) : void 0, yu = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function ei(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((o) => !["url", "width", "height", "alt"].includes(o));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > xt.urlLength || !gu.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const r = se(e.width), s = se(e.height);
  if (!r || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${xt.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > xt.altLength))
    return { ok: !1, message: `alt must be text of at most ${xt.altLength} characters.` };
  const i = yu(e.alt, xt.altLength);
  return { ok: !0, photo: { url: e.url, width: r, height: s, ...i ? { alt: i } : {} } };
}
function bu(t, e) {
  const n = se(t) ?? 1, r = se(e) ?? 1, s = mu / Math.max(n, r);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(r * s)) };
}
function wu(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function vu(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = se(e.width), r = se(e.height);
  return !n || !r ? null : { url: t.image, width: n, height: r, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const xu = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, ni = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function le(t, e, n, r, s, { required: i = !0, plural: o = `${r}s` } = {}) {
  const a = [];
  if (t === void 0 && !i) return a;
  if (!U(t) || i && !Object.keys(t).length)
    return [i ? `${n} requires at least one ${r}.` : `${n} ${o} must be an object.`];
  const u = Object.keys(t).filter((d) => !e.includes(d));
  u.length && a.push(`${n} contains unsupported ${o}: ${u.join(", ")}.`);
  for (const [d, f] of Object.entries(t))
    e.includes(d) && s(d, f, a);
  return a;
}
function Cr(t, e) {
  return (n, r, s) => {
    const i = Ae[n]?.spec ?? H[n].spec(t), o = W(i, r, `${e} ${n}`);
    o && s.push(o);
  };
}
function jr(t) {
  return (e, n, r) => {
    const s = W(Rt[e].spec, n, `${t} ${e}`);
    s && r.push(s);
  };
}
function vt(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function _u(t, e = {}) {
  const n = Qe(e), r = tn(e), s = e.userMessage || "";
  if (!U(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const i = [];
  for (const c of Object.keys(t))
    c !== "message" && c !== "operations" && i.push(`The plan has an unknown field: ${c}.`);
  (typeof t.message != "string" || !t.message.trim()) && i.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? i.push("At least one slate operation is required.") : t.operations.length > r.operationsPerPlan && i.push(`A plan cannot contain more than ${r.operationsPerPlan} operations.`);
  const o = !!e.existingNodeIds?.length, a = new Set((e.existingNodeIds || []).filter(Boolean)), u = !!e.existingConnectionIds?.length, d = new Set((e.existingConnectionIds || []).filter(Boolean)), f = (c, l) => {
    o && U(c) && Array.isArray(c.ids) && c.ids.some((h) => !a.has(h)) && i.push(`${l} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((c, l) => {
    const h = `Operation ${l + 1}`;
    if (!U(c) || !ce.includes(c.kind)) {
      i.push(`${h} has an unsupported kind.`);
      return;
    }
    const b = Je[c.kind], m = Object.keys(c).filter((y) => !b.includes(y));
    for (const y of m) i.push(`${h} has an unknown field: ${y}.`);
    switch (c.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(c.count) || c.count < 1 || c.count > r.notesPerAdd) && i.push(`${h} count must be an integer from 1 to ${r.notesPerAdd}.`), c.preset !== void 0) {
          const $ = W({ type: "enum", values: lr }, c.preset, `${h} preset`);
          $ && i.push($);
        }
        const y = U(c.placement) && c.placement.connect === !0, x = c.media !== void 0;
        if (x) {
          const $ = ti(c.media);
          $.ok || i.push(`${h} media ${$.message}`), c.count !== 1 && i.push(`${h} adds one media note at a time (count 1).`);
          for (const p of ["shape", "preset", "text"])
            c[p] !== void 0 && i.push(`${h} is a media note, so it takes no ${p}.`);
          y && i.push(`${h} is a media note, so it cannot copy and connect from another note.`);
        }
        const _ = c.photo !== void 0;
        if (_) {
          const $ = ei(c.photo);
          $.ok || i.push(`${h} photo ${$.message}`), c.count !== 1 && i.push(`${h} adds one photo note at a time (count 1).`);
          for (const p of ["shape", "preset", "text", "media"])
            c[p] !== void 0 && i.push(`${h} is a photo note, so it takes no ${p}.`);
          y && i.push(`${h} is a photo note, so it cannot copy and connect from another note.`);
        }
        if (!x && !_ && (c.shape !== void 0 || c.preset === void 0 && !y)) {
          const $ = W(H.shape.spec(n), c.shape, `${h} shape`);
          $ && i.push($);
        }
        for (const $ of ["text", "width", "height"]) {
          if (c[$] === void 0) continue;
          const p = W(H[$].spec(n), c[$], `${h} ${$}`);
          p && i.push(p);
        }
        c.x === void 0 != (c.y === void 0) && i.push(`${h} needs both x and y, or neither.`);
        for (const $ of ["x", "y"]) {
          if (c[$] === void 0) continue;
          const p = W(H[$].spec(n), c[$], `${h} ${$}`);
          p && i.push(p);
        }
        c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${h} ids must be a list of different note ids.`) : c.ids.some(($) => !Er.test($)) ? i.push(`${h} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(c.count) && c.ids.length > c.count && i.push(`${h} has more ids than notes to add.`));
        const S = c.placement;
        if (S !== void 0)
          if (!U(S))
            i.push(`${h} placement must be an object.`);
          else {
            const $ = c.x !== void 0 ? ["arrangement", "gap", ...S.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const p of Object.keys(S))
              $.includes(p) || i.push(
                c.x !== void 0 && ["relativeTo", "direction", "connect"].includes(p) ? `${h} gives x and y, so placement cannot also give ${p}.` : `${h} placement has an unknown field: ${p}.`
              );
            S.connect !== void 0 && (typeof S.connect != "boolean" ? i.push(`${h} placement.connect must be true or false.`) : S.connect && (S.relativeTo === void 0 && i.push(`${h} placement.connect needs relativeTo, the note to copy and connect from.`), S.direction === "center" && i.push(`${h} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), S.relativeTo !== void 0 && typeof S.relativeTo != "string" ? i.push(`${h} placement.relativeTo must be a note id.`) : S.relativeTo && o && !a.has(S.relativeTo) && i.push(`${h} references a note that is not in the slate.`);
            for (const [p, g] of [["direction", Ds], ["arrangement", qs]]) {
              if (S[p] === void 0) continue;
              const w = W({ type: "enum", values: g }, S[p], `${h} placement.${p}`);
              w && i.push(w);
            }
            if (S.gap !== void 0) {
              const p = W({ type: "number", min: 0, max: 2e3 }, S.gap, `${h} placement.gap`);
              p && i.push(p);
            }
          }
        i.push(...le(c.style, ur, h, "node style", Cr(n, h), { required: !1 })), vt(c.ids) && c.ids.forEach(($) => a.add($));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const y = Zt(c.target, `${h} target`);
        if (i.push(...y), y.length || f(c.target, h), c.kind === "update_nodes" && i.push(...le(c.changes, jc, h, "node change", Cr(n, h), { plural: "changes" })), c.kind === "delete_nodes" && U(c.target) && c.target.all === !0 && Object.keys(c.target).length === 1 && !ni.test(s) && i.push(`${h} cannot delete every note without an explicit request.`), c.kind === "arrange_nodes") {
          const x = W({ type: "enum", values: hr }, c.layout, `${h} layout`);
          if (x && i.push(x), c.gap !== void 0) {
            const _ = W({ type: "number", min: 0, max: 2e3 }, c.gap, `${h} gap`);
            _ && i.push(_);
          }
        }
        return;
      }
      case "duplicate_nodes": {
        const y = Zt(c.target, `${h} target`);
        if (i.push(...y), y.length || f(c.target, h), c.offset !== void 0) {
          const x = W({ type: "point" }, c.offset, `${h} offset`);
          x && i.push(x);
        }
        c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${h} ids must be a list of different note ids.`) : c.ids.some((x) => !Er.test(x)) ? i.push(`${h} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : U(c.target) && vt(c.target.ids) && c.ids.length > c.target.ids.length && i.push(`${h} has more ids than notes to copy.`)), vt(c.ids) && c.ids.forEach((x) => a.add(x));
        return;
      }
      case "connect_nodes": {
        const y = Zt(c.from, `${h} from`);
        if (i.push(...y), y.length || f(c.from, h), U(c.to) && c.to.point !== void 0) {
          Object.keys(c.to).length !== 1 && i.push(`${h} to must be a note selector or {point}, not both.`);
          const S = W({ type: "point" }, c.to.point, `${h} to.point`);
          S && i.push(S);
        } else {
          const S = Zt(c.to, `${h} to`);
          i.push(...S), S.length || f(c.to, h);
        }
        c.ids !== void 0 && (!vt(c.ids) || new Set(c.ids).size !== c.ids.length ? i.push(`${h} ids must be a list of different connector ids.`) : c.ids.some((S) => S.length > Ir) && i.push(`${h} connector ids can be at most ${Ir} characters.`)), i.push(...le(c.style, fr, h, "connection style", jr(h), { required: !1 })), vt(c.ids) && c.ids.forEach((S) => d.add(S));
        const x = c.from?.ids, _ = c.to?.ids;
        vt(x) && vt(_) && x.forEach((S) => _.forEach(($) => d.add(`${S}->${$}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const y = c.connectionIds !== void 0, x = c.from !== void 0 || c.to !== void 0;
        if (y && x && i.push(`${h} names connectors by connectionIds or by from and to, not both.`), !y && !x && i.push(`${h} requires connectionIds or both from and to note selectors.`), y && (vt(c.connectionIds) ? u && c.connectionIds.some((_) => !d.has(_)) && i.push(`${h} references connectors that are not in the slate.`) : i.push(`${h} connectionIds must be a list of connector ids.`)), x)
          for (const _ of ["from", "to"]) {
            const S = Zt(c[_], `${h} ${_}`);
            i.push(...S), S.length || f(c[_], h);
          }
        if (c.kind === "update_connections") {
          i.push(...le(c.changes, Object.keys(Rt), h, "connection change", jr(h)));
          const _ = U(c.changes) ? c.changes : {};
          _.toNote !== void 0 && _.toPoint !== void 0 && i.push(`${h} moves the far end with toNote or toPoint, not both.`), _.fromNote !== void 0 && _.fromPoint !== void 0 && i.push(`${h} moves the starting end with fromNote or fromPoint, not both.`), _.ends !== void 0 && (_.fromEnd !== void 0 || _.toEnd !== void 0) && i.push(`${h} sets ends, or fromEnd and toEnd, not both.`), _.toPoint !== void 0 && _.toEnd !== void 0 && i.push(`${h} cannot pin a far end it leaves free (toPoint with toEnd).`), _.fromPoint !== void 0 && (_.toPoint !== void 0 || _.fromEnd !== void 0) && i.push(`${h} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        i.push(
          ...le(c.changes, Object.keys(re), h, "slate change", (y, x, _) => {
            if (y === "background") {
              _.push(...Hs(x, `${h} background`));
              return;
            }
            if (y === "style") {
              _.push(...Zc(x, `${h} style`, n.fonts));
              return;
            }
            const S = W(re[y].spec, x, `${h} ${y}`);
            S && _.push(S);
          })
        ), U(c.changes) && c.changes.background !== void 0 && !xu.test(s) && i.push(`${h} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: i.length === 0, errors: i };
}
const O = (t) => t.options.id, ht = (t, e) => H[e].read(t.options), dt = (t) => ({
  x: ht(t, "x"),
  y: ht(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), jt = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(we), fe = (t, e) => `${t}->${e}`;
function He(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function en(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, r = e ? {
    options: He(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => ku(s?.v2 ?? s))
  } : He(t || {});
  return r.options || (r.options = {}), r.nodes = (Array.isArray(r.nodes) ? r.nodes : []).map((s) => {
    const i = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return i.options.relationships && delete i.options.relationships, i.relationships = { ...i.relationships || {}, associations: [...i.relationships?.associations || []] }, i.relationships.associations.forEach((o) => {
      o.parentId || (o.parentId = i.options.id), o.id || (o.id = fe(o.parentId, o.childId));
    }), i;
  }), r;
}
function ku(t) {
  const e = He(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const r = t.relationships, s = typeof r?.getAssociations == "function" ? r.getAssociations() : Array.from(r?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: i, child: o, ...a }) => He(a))
    }
  };
}
function Et(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.nodes)
    for (const s of r.relationships.associations)
      e.has(s.id) || (e.add(s.id), n.push({ node: r, association: s }));
  return n;
}
const fn = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function Tt(t, e, n) {
  const r = t.nodes;
  if (e.ids)
    return e.ids.map((s) => r.find((i) => O(i) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = fn(e.text), i = r.filter(
      (o) => e.match === "contains" ? fn(o.options.text).includes(s) : fn(o.options.text) === s
    );
    if (i.length > 1 && e.all !== !0)
      throw new Q(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${i.length} notes (${i.map(O).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: i.map((o) => ({ id: O(o), text: o.options.text ?? "" })) }
      );
    return i;
  }
  if (e.within) {
    const s = e.within;
    return r.filter((i) => {
      const o = dt(i);
      return o.x >= s.x && o.y >= s.y && o.x + o.width <= s.x + s.width && o.y + o.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? r.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...r] : [];
}
const te = (t) => Math.round(t * 1e4) / 1e4, Lr = (t) => Math.max(0, Math.min(1, t));
function Su(t) {
  const e = Lr(t.x), n = Lr(t.y), r = [e, 1 - e, n, 1 - n], s = Math.min(...r);
  return s === r[0] ? { x: 0, y: te(n) } : s === r[1] ? { x: 1, y: te(n) } : s === r[2] ? { x: te(e), y: 0 } : { x: te(e), y: 1 };
}
function Ou(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function ri(t, e, n) {
  if (!n) return { ...t };
  const r = n * Math.PI / 180, s = t.x - e.x, i = t.y - e.y;
  return { x: e.x + s * Math.cos(r) - i * Math.sin(r), y: e.y + s * Math.sin(r) + i * Math.cos(r) };
}
function $u(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = ri(e, n, -(t.rotation || 0));
  return { x: (r.x - t.x) / (t.width || 1), y: (r.y - t.y) / (t.height || 1) };
}
function Tu(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, r = ri({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: te(r.x), y: te(r.y) };
}
function Eu(t, e) {
  const n = $u(t, e), r = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(r) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const i = r !== 0 ? t.width / 2 / Math.abs(r) : 1 / 0, o = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(i, o);
  return Su({ x: 0.5 + r * a / (t.width || 1), y: 0.5 + s * a / (t.height || 1) });
}
function Iu(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const pn = (t) => ({ ...dt(t), rotation: Number(ht(t, "rotationAngle")) || 0 }), Au = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function Mu(t, e, n, r, s, i) {
  const o = (h) => t.nodes.find((b) => O(b) === h), a = (h) => {
    throw new Q("invalid_operation_plan", 400, `${s} ${h}`);
  }, u = (h) => {
    throw new Q("no_match", 409, `${s} names no note ${JSON.stringify(h)} on the slate.`);
  }, d = (h, b) => {
    h !== b && (h.relationships.associations = h.relationships.associations.filter((m) => m !== n), b.relationships.associations.push(n));
  };
  let f = e;
  if (r.toNote !== void 0) {
    const h = o(r.toNote) ?? u(r.toNote);
    n.childId = O(h), delete n.targetPoint, n.targetAnchor = null;
  } else r.toPoint !== void 0 && (jt(n) || (n.childId = `${we}${i()}`), n.targetPoint = { x: r.toPoint.x, y: r.toPoint.y }, n.targetAnchor = null);
  if (r.fromNote !== void 0) {
    const h = o(r.fromNote) ?? u(r.fromNote);
    n.parentId = O(h), n.sourceAnchor = null, d(f, h), f = h;
  } else if (r.fromPoint !== void 0) {
    jt(n) && a(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const h = o(n.childId) ?? u(n.childId), b = Iu(n);
    for (const m of Object.keys(n)) delete n[m];
    Object.assign(n, b, {
      parentId: O(h),
      childId: `${we}${i()}`,
      targetPoint: { x: r.fromPoint.x, y: r.fromPoint.y }
    }), d(f, h), f = h;
  }
  n.parentId === n.childId && a(`cannot connect ${n.id} from a note to itself.`);
  const c = (h) => {
    if (h === "target" && jt(n)) return n.targetPoint;
    const b = o(h === "source" ? n.parentId : n.childId);
    if (!b) return null;
    const m = h === "source" ? n.sourceAnchor : n.targetAnchor;
    return m ? Tu(pn(b), m) : Au(pn(b));
  }, l = (h, b, m) => {
    if (h === "target" && jt(n)) {
      m && a(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const y = h === "source" ? "sourceAnchor" : "targetAnchor";
    if (b === "follow") n[y] = null;
    else if (b !== "pinned") n[y] = Ou(b);
    else if (!n[y]) {
      const x = o(h === "source" ? n.parentId : n.childId), _ = c(h === "source" ? "target" : "source");
      x && _ && (n[y] = Eu(pn(x), _));
    }
  };
  return r.ends !== void 0 && (l("source", r.ends, !1), l("target", r.ends, !1)), r.fromEnd !== void 0 && l("source", r.fromEnd, !0), r.toEnd !== void 0 && l("target", r.toEnd, !0), f;
}
function Nu(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: jt(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function si(t) {
  const { x: e, y: n, width: r, height: s } = t, i = t.rotationAngle || 0;
  if (!i) return { minX: e, minY: n, maxX: e + r, maxY: n + s };
  const o = e + r / 2, a = n + s / 2, u = i * Math.PI / 180, d = Math.cos(u), f = Math.sin(u);
  let c = 1 / 0, l = 1 / 0, h = -1 / 0, b = -1 / 0;
  for (const [y, x] of [[e, n], [e + r, n], [e + r, n + s], [e, n + s]]) {
    const _ = y - o, S = x - a, $ = o + _ * d - S * f, p = a + _ * f + S * d;
    c = Math.min(c, $), l = Math.min(l, p), h = Math.max(h, $), b = Math.max(b, p);
  }
  const m = (y) => Math.round(y * 1e6) / 1e6;
  return { minX: m(c), minY: m(l), maxX: m(h), maxY: m(b) };
}
function Pu(t, e) {
  if (e.length < 2) return [];
  const n = e.map(si), r = Math.min(...n.map((d) => d.minX)), s = Math.max(...n.map((d) => d.maxX)), i = Math.min(...n.map((d) => d.minY)), o = Math.max(...n.map((d) => d.maxY)), a = (r + s) / 2, u = (i + o) / 2;
  return e.map((d, f) => {
    const c = n[f];
    let { x: l, y: h } = d;
    return t === "left" ? l += r - c.minX : t === "right" ? l += s - c.maxX : t === "centerH" ? l += a - (c.minX + c.maxX) / 2 : t === "top" ? h += i - c.minY : t === "bottom" ? h += o - c.maxY : t === "middle" && (h += u - (c.minY + c.maxY) / 2), { id: d.id, x: l, y: h };
  });
}
function Cu(t, e) {
  if (e.length < 3) return [];
  const n = e.map((l, h) => ({ box: l, index: h, b: si(l) })), r = t === "horizontal", s = (l) => r ? l.b.minX : l.b.minY, i = (l) => r ? l.b.maxX - l.b.minX : l.b.maxY - l.b.minY, o = [...n].sort((l, h) => s(l) - s(h) || l.index - h.index), a = s(o[0]), d = (o.reduce((l, h) => Math.max(l, s(h) + i(h)), -1 / 0) - a - o.reduce((l, h) => l + i(h), 0)) / (o.length - 1), f = /* @__PURE__ */ new Map();
  let c = a;
  for (const l of o) {
    const h = c - s(l);
    f.set(l.index, {
      id: l.box.id,
      x: r ? l.box.x + h : l.box.x,
      y: r ? l.box.y : l.box.y + h
    }), c += i(l) + d;
  }
  return n.map((l) => f.get(l.index));
}
function Ue(t, e, n) {
  const r = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return r > 0 && s > 0 ? { x: r, y: s } : null;
}
const ju = 4e6;
function Lu(t, e, { gap: n = 20 } = {}) {
  const r = t.map((f) => ({ ...f })), s = e.map((f) => ({ ...f })), i = (f, c, l, h, b) => {
    const m = f.x + f.width / 2 - (c.x + c.width / 2), y = f.y + f.height / 2 - (c.y + c.height / 2);
    l.y <= l.x ? f.y += (y > 0 || y === 0 && b > 0 ? 1 : -1) * l.y * h : f.x += (m > 0 || m === 0 && b > 0 ? 1 : -1) * l.x * h;
  }, o = Math.max(1, r.length * (s.length + r.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(ju / o)));
  let u = !1;
  for (let f = 0; f < a; f += 1) {
    let c = !1;
    for (let l = 0; l < r.length; l += 1) {
      for (const h of s) {
        const b = Ue(r[l], h, n);
        b && (i(r[l], h, b, 1, 1), c = !0);
      }
      for (let h = l + 1; h < r.length; h += 1) {
        const b = Ue(r[l], r[h], n);
        b && (i(r[l], r[h], b, 0.5, -1), i(r[h], r[l], b, 0.5, 1), c = !0);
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
  return u || Ru(r, s, n), r.map(({ id: f, x: c, y: l }) => ({ id: f, x: c, y: l }));
}
function Ru(t, e, n) {
  const r = [...e], s = [];
  for (const h of t)
    r.some((b) => Ue(h, b, n)) ? s.push(h) : r.push(h);
  if (!s.length) return;
  const i = Math.min(...t.map((h) => h.x)), o = r.length ? Math.max(...r.map((h) => h.y + h.height)) + n : Math.min(...t.map((h) => h.y)), a = r.length ? Math.max(...r.map((h) => h.x + h.width)) : i, u = s.reduce((h, b) => h + (b.width + n) * (b.height + n), 0), d = Math.max(a - i, Math.sqrt(u) * 1.5, ...s.map((h) => h.width));
  let f = i, c = o, l = 0;
  for (const h of s)
    f > i && f + h.width > i + d && (f = i, c += l + n, l = 0), h.x = f, h.y = c, f += h.width + n, l = Math.max(l, h.height);
}
function Du(t, e, { gap: n = 48, obstacles: r = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((p) => [p.id, p])), i = new Map(t.map((p) => [p.id, []])), o = new Map(t.map((p) => [p.id, 0]));
  for (const [p, g] of e)
    !s.has(p) || !s.has(g) || p === g || (i.get(p).push(g), o.set(g, o.get(g) + 1));
  const a = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = [], f = (p) => {
    d.push(p), u.set(p, 0), a.set(p, []);
    const g = [p];
    for (; g.length; ) {
      const w = g.shift();
      for (const v of i.get(w))
        u.has(v) || (u.set(v, u.get(w) + 1), a.set(v, []), a.get(w).push(v), g.push(v));
    }
  };
  for (const p of t) o.get(p.id) === 0 && !u.has(p.id) && f(p.id);
  for (const p of t) u.has(p.id) || f(p.id);
  const c = [];
  for (const p of t) {
    const g = u.get(p.id);
    c[g] = Math.max(c[g] ?? 0, p.height);
  }
  const l = Math.min(...t.map((p) => p.x)), h = Math.min(...t.map((p) => p.y)), b = [];
  c.forEach((p, g) => {
    b[g] = g === 0 ? h : b[g - 1] + c[g - 1] + n;
  });
  const m = /* @__PURE__ */ new Map(), y = (p) => {
    const g = a.get(p), w = g.reduce((E, I) => E + y(I), 0) + n * Math.max(0, g.length - 1), v = Math.max(s.get(p).width, w);
    return m.set(p, v), v;
  }, x = /* @__PURE__ */ new Map(), _ = (p, g) => {
    const w = s.get(p), v = a.get(p), E = m.get(p), I = b[u.get(p)];
    if (!v.length) {
      x.set(p, { id: p, x: g + (E - w.width) / 2, y: I });
      return;
    }
    const M = v.reduce((N, V) => N + m.get(V), 0) + n * (v.length - 1);
    let L = g + (E - M) / 2;
    for (const N of v)
      _(N, L), L += m.get(N) + n;
    const B = x.get(v[0]), C = x.get(v[v.length - 1]), q = (B.x + s.get(v[0]).width / 2 + C.x + s.get(v[v.length - 1]).width / 2) / 2, T = Math.min(Math.max(q - w.width / 2, g), g + E - w.width);
    x.set(p, { id: p, x: T, y: I });
  };
  let S = l;
  for (const p of d) {
    const g = y(p);
    _(p, S), S += g + n;
  }
  const $ = t.map((p) => x.get(p.id));
  return qu(t, $, r, n);
}
function qu(t, e, n, r) {
  if (!n.length) return e;
  let s = 0;
  for (let i = 0; i <= n.length; i += 1) {
    let o = 0;
    if (e.forEach((a, u) => {
      const d = { ...t[u], x: a.x, y: a.y + s };
      for (const f of n)
        Ue(d, f, r) && (o = Math.max(o, f.y + f.height + r - d.y));
    }), !o) break;
    s += o;
  }
  return s ? e.map((i) => ({ ...i, y: i.y + s })) : e;
}
function zu() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function Bu(t) {
  const e = (i) => {
    const o = (parseInt(i, 16) || 0) / 255;
    return o <= 0.03928 ? o / 12.92 : Math.pow((o + 0.055) / 1.055, 2.4);
  }, n = (i) => 0.2126 * e(i.substr(1, 2)) + 0.7152 * e(i.substr(3, 2)) + 0.0722 * e(i.substr(-2)), r = (i, o) => {
    const [a, u] = [n(i), n(o)];
    return (Math.max(a, u) + 0.05) / (Math.min(a, u) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return r(s, "#ffffff") > r(s, "#000000") ? "#ffffff" : "#000000";
}
function Yu(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function Fu(t, e, n, r, s, i) {
  let o = t;
  for (let a = 0; a <= e.length; a += 1) {
    const u = e.filter((c) => o.some((l) => Yu({ ...l, width: n, height: r }, c, i)));
    if (!u.length) return o;
    let d = 0, f = 0;
    s === "left" ? d = Math.min(...u.map((c) => c.x - i)) - Math.max(...o.map((c) => c.x + n)) : s === "above" ? f = Math.min(...u.map((c) => c.y - i)) - Math.max(...o.map((c) => c.y + r)) : s === "below" || s === "center" ? f = Math.max(...u.map((c) => c.y + c.height + i)) - Math.min(...o.map((c) => c.y)) : d = Math.max(...u.map((c) => c.x + c.width + i)) - Math.min(...o.map((c) => c.x)), o = o.map((c) => ({ x: c.x + d, y: c.y + f }));
  }
  return o;
}
function ii(t, e) {
  if (e) {
    const n = t.nodes.find((s) => O(s) === e);
    if (n) return n;
    const r = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (r.length === 1) return r[0];
  }
  return [...t.nodes].sort((n, r) => dt(r).x + dt(r).width - (dt(n).x + dt(n).width))[0];
}
function qn(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (r, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function Hu(t, e, n, r) {
  const s = e.count, i = e.placement || {}, o = i.gap ?? (i.connect ? qc : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const l = i.arrangement || "row";
    return { points: qn(s, l).map(({ row: b, column: m }) => ({
      x: e.x + m * (n + o),
      y: e.y + b * (r + o)
    })), arrangement: l, gap: o };
  }
  const a = ii(t, i.relativeTo), u = a ? dt(a) : { x: 0, y: 0, width: 160, height: 100 }, d = i.direction || "right", f = i.arrangement || (["left", "right"].includes(d) ? "column" : "row"), c = qn(s, f).map(({ row: l, column: h }) => {
    let b = u.x + h * (n + o), m = u.y + l * (r + o);
    return d === "right" && (b += u.width + o), d === "left" && (b -= n + o), d === "below" && (m += u.height + o), d === "above" && (m -= r + o), { x: b, y: m };
  });
  return { points: Fu(c, t.nodes.map(dt), n, r, d, o), arrangement: f, gap: o };
}
function Uu(t, e) {
  if (!t) return { childId: `${we}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${we}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function mn(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const gn = (t, e) => JSON.stringify([t, e]);
function yn(t, e, n) {
  return new Q(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const Rr = (t, e) => JSON.stringify(t) === JSON.stringify(e), Gu = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], bn = (t) => JSON.parse(JSON.stringify(t)), Ce = 1e6, Dr = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, Kt = (t) => ({ id: O(t), ...dt(t), rotationAngle: ht(t, "rotationAngle") });
function bh(t, e, n = {}) {
  const r = Qe(n), s = tn(n), i = n.idFactory || zu, o = en(t), a = _u(e, {
    ...n,
    existingNodeIds: o.nodes.map(O),
    existingConnectionIds: Et(o).map(({ association: l }) => l.id)
  });
  if (!a.valid)
    throw new Q("invalid_operation_plan", 400, a.errors.join(" "), { errors: a.errors });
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
  if (e.operations.forEach((l, h) => {
    const b = h + 1, m = `Operation ${b}`, y = { operation: b, kind: l.kind, matched: [], changed: [] };
    c.operations.push(y);
    const x = () => c.warnings.push(`${m} matched no notes.`), _ = (p) => {
      c.skipped.push({ operation: b, id: O(p), reason: "locked" });
    }, S = (p) => {
      const g = o.nodes.length + p;
      if (p > 0 && g > s.notesPerSlate && g > d)
        throw new Q(
          "note_limit",
          422,
          `${m} would leave ${g} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: b }
        );
    }, $ = (p, g) => {
      if (g > 0 && p > s.connectorsPerSlate)
        throw new Q(
          "connector_limit",
          422,
          `${m} would leave ${p} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: b }
        );
    };
    switch (l.kind) {
      case "add_nodes": {
        const p = l.preset ? fi[l.preset] : void 0, g = l.placement?.connect === !0, w = g ? o.nodes.find((ct) => O(ct) === l.placement.relativeTo) : void 0;
        if (g && !w)
          throw new Q("no_match", 409, `${m} placement.relativeTo names no note on the slate to connect from.`, { operation: b });
        if (w && w.options.isLocked === !0) {
          _(w);
          return;
        }
        const v = l.shape ?? p?.shape, E = w ? dt(w) : void 0, I = typeof v == "string" && v.toLowerCase() === "triangle", M = v && typeof v == "object" ? oi(v) : 0, L = l.media !== void 0 ? ti(l.media) : null;
        if (L && !L.ok) throw new Q("invalid_operation_plan", 400, `${m} media ${L.message}`, { operation: b });
        const B = l.photo !== void 0 ? ei(l.photo) : null;
        if (B && !B.ok) throw new Q("invalid_operation_plan", 400, `${m} photo ${B.message}`, { operation: b });
        const C = L ? iu : B?.ok ? bu(B.photo.width, B.photo.height) : void 0, q = l.width ?? C?.width ?? p?.width ?? E?.width ?? (I ? 150 : M ? Math.round(M >= 1 ? 180 : 180 * M) : 180), T = l.height ?? C?.height ?? p?.height ?? E?.height ?? (I ? 130 : M ? Math.round(M >= 1 ? 180 / M : 180) : 110), N = w ?? ii(o, l.placement?.relativeTo), V = l.style?.backgroundColor || p?.style?.backgroundColor || N?.options.backgroundColor || "#7aa2c8", { points: F, arrangement: pt, gap: bt } = Hu(o, l, q, T), et = new Set(Et(o).map(({ association: ct }) => ct.id)), Pt = new Set(o.nodes.map(O)), it = (l.ids || []).filter((ct) => Pt.has(ct));
        if (it.length && !n.replay) throw yn(m, "note", it);
        const ue = F.map((ct, nn) => l.ids?.[nn] || i());
        S(ue.filter((ct) => !Pt.has(ct)).length), w && $(et.size + ue.filter((ct) => !Pt.has(ct)).length, ue.length), F.forEach(({ x: ct, y: nn }, yr) => {
          const wt = ue[yr];
          if (y.matched.push(wt), Pt.has(wt)) return;
          const br = l.text ? l.count > 1 ? l.text.replace(/\{n\}/g, `${yr + 1}`) : l.text : "", Me = w ? bn(w.options) : void 0;
          if (Me) for (const $t of Gu) delete Me[$t];
          const Ot = Me ? { ...Me, id: wt, name: wt, text: br, width: q, height: T } : {
            id: wt,
            name: wt,
            text: br,
            defaultShaped: !0,
            width: q,
            height: T,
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
          v && H.shape.store(Ot, v, r), H.x.store(Ot, ct, r), H.y.store(Ot, nn, r), w || H.foregroundColor.store(Ot, Bu(V), r);
          for (const [$t, rn] of Object.entries(p?.style || {})) H[$t].store(Ot, rn, r);
          for (const [$t, rn] of Object.entries(l.style || {})) H[$t].store(Ot, rn, r);
          if (L?.ok && fu(Ot, L.media), B?.ok && wu(Ot, B.photo), o.nodes.push({ options: Ot, relationships: { associations: [] } }), y.changed.push(wt), c.created.push(wt), w) {
            const $t = mn(et, fe(O(w), wt));
            et.add($t), w.relationships.associations.push({ id: $t, parentId: O(w), childId: wt, ...dn }), c.connected.push($t);
          }
        });
        const { placement: lh, ...li } = l;
        f.push({
          ...li,
          ids: ue,
          x: F[0].x,
          y: F[0].y,
          placement: { arrangement: pt, gap: bt, ...w ? { relativeTo: O(w), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const p = Tt(o, l.target, `${m} target`);
        y.matched = p.map(O), p.length || x();
        const g = [];
        for (const w of p) {
          if (w.options.isLocked === !0 && l.changes.locked !== !1) {
            _(w);
            continue;
          }
          const v = JSON.stringify(w.options);
          for (const [E, I] of Object.entries(l.changes))
            Ae[E] || H[E].store(w.options, I, r);
          Xu(w.options, l.changes), g.push(O(w)), JSON.stringify(w.options) !== v && y.changed.push(O(w));
        }
        if (l.changes.order && g.length) {
          const w = new Set(g), v = o.nodes.map(O), E = o.nodes.filter((M) => w.has(O(M))), I = o.nodes.filter((M) => !w.has(O(M)));
          o.nodes = l.changes.order === "front" ? [...I, ...E] : [...E, ...I], o.nodes.forEach((M, L) => {
            const B = O(M);
            w.has(B) && v[L] !== B && !y.changed.includes(B) && y.changed.push(B);
          });
        }
        c.updated.push(...g), g.length && f.push({ kind: "update_nodes", target: { ids: g }, changes: l.changes });
        return;
      }
      case "delete_nodes": {
        const p = Tt(o, l.target, `${m} target`);
        if (y.matched = p.map(O), p.length || x(), !l.target.ids && o.nodes.length > 1 && p.length === o.nodes.length && !ni.test(n.userMessage || ""))
          throw new Q("invalid_operation_plan", 400, `${m} cannot delete every note without an explicit request.`);
        const w = /* @__PURE__ */ new Set();
        for (const v of p)
          v.options.isLocked === !0 ? _(v) : w.add(O(v));
        o.nodes = o.nodes.filter((v) => !w.has(O(v)));
        for (const v of o.nodes)
          v.relationships.associations = v.relationships.associations.filter(
            (E) => !w.has(E.parentId) && !w.has(E.childId)
          );
        y.changed = [...w], c.deleted.push(...w), w.size && f.push({ kind: "delete_nodes", target: { ids: [...w] } });
        return;
      }
      case "duplicate_nodes": {
        const p = Tt(o, l.target, `${m} target`);
        y.matched = p.map(O), p.length || x();
        const g = l.offset ?? zc, w = new Set(o.nodes.map(O)), v = (l.ids || []).filter((C) => w.has(C));
        if (v.length && !n.replay) throw yn(m, "note", v);
        const E = p.map((C, q) => l.ids?.[q] || i());
        S(E.filter((C) => !w.has(C)).length);
        for (const C of p) {
          const q = ht(C, "x") + g.x, T = ht(C, "y") + g.y;
          if (Math.abs(q) > Ce || Math.abs(T) > Ce)
            throw new Q(
              "invalid_operation_plan",
              400,
              `${m} would put the copy of ${O(C)} at ${q}, ${T}; a note's position must be from -${Ce} to ${Ce}.`
            );
        }
        const I = new Map(p.map((C, q) => [O(C), E[q]])), M = /* @__PURE__ */ new Map();
        p.forEach((C, q) => {
          const T = E[q];
          if (w.has(T)) return;
          const N = { options: { ...bn(C.options), id: T, name: T }, relationships: { associations: [] } };
          H.x.store(N.options, ht(C, "x") + g.x, r), H.y.store(N.options, ht(C, "y") + g.y, r), o.nodes.push(N), M.set(T, N), y.changed.push(T), c.created.push(T);
        });
        const L = new Set(Et(o).map(({ association: C }) => C.id));
        let B = 0;
        for (const C of p) {
          const q = M.get(I.get(O(C)));
          if (q)
            for (const T of C.relationships.associations) {
              const N = I.get(T.childId);
              if (!N || jt(T)) continue;
              const V = mn(L, fe(O(q), N));
              L.add(V), q.relationships.associations.push({ ...bn(T), id: V, parentId: O(q), childId: N }), c.connected.push(V), B += 1;
            }
        }
        $(L.size, B), p.length && f.push({ kind: "duplicate_nodes", target: { ids: p.map(O) }, ids: E, offset: { ...g } });
        return;
      }
      case "connect_nodes": {
        const p = Tt(o, l.from, `${m} from`), g = l.to?.point, w = g ? [] : Tt(o, l.to, `${m} to`);
        (!p.length || !g && !w.length) && x();
        const v = p.length * (g ? 1 : w.length);
        if (v > s.connectorsPerOperation)
          throw new Q(
            "connector_limit",
            422,
            `${m} would join ${v} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const E = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map();
        for (const { association: q } of Et(o)) {
          E.add(q.id);
          const T = gn(q.parentId, q.childId);
          I.has(T) || I.set(T, q.id);
        }
        const M = [], L = [], B = [];
        let C = 0;
        for (const q of p) {
          const T = O(q), N = g ? [null] : w.filter((V) => O(V) !== T);
          if (q.options.isLocked === !0) {
            N.length && _(q), C += N.length;
            continue;
          }
          N.length && B.push(T);
          for (const V of N) {
            const F = l.ids?.[C];
            if (C += 1, !V) {
              const Pt = Uu(F, i), it = Pt.id ?? fe(T, Pt.childId);
              if (E.has(it)) {
                n.replay || M.push(it), L.push(it), y.matched.push(it);
                continue;
              }
              q.relationships.associations.push({ id: it, parentId: T, childId: Pt.childId, targetPoint: { ...g }, ...dn, ...l.style || {} }), E.add(it), L.push(it), y.matched.push(it), y.changed.push(it), c.connected.push(it);
              continue;
            }
            const pt = O(V), bt = I.get(gn(T, pt));
            if (bt) {
              L.push(bt), y.matched.push(bt);
              continue;
            }
            if (F && E.has(F)) {
              n.replay || M.push(F), L.push(F), y.matched.push(F);
              continue;
            }
            const et = F || mn(E, fe(T, pt));
            q.relationships.associations.push({ id: et, parentId: T, childId: pt, ...dn, ...l.style || {} }), E.add(et), I.set(gn(T, pt), et), L.push(et), y.matched.push(et), y.changed.push(et), c.connected.push(et);
          }
        }
        if (M.length) throw yn(m, "connector", M);
        if (E.size > s.connectorsPerSlate && y.changed.length)
          throw new Q(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${E.size}.`,
            { limit: s.connectorsPerSlate }
          );
        y.changed.length && f.push({
          kind: "connect_nodes",
          from: { ids: B },
          to: g ? { point: { ...g } } : { ids: w.map(O) },
          ids: L,
          ...l.style ? { style: l.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let p;
        if (l.connectionIds) {
          const g = new Set(l.connectionIds);
          p = Et(o).filter(({ association: w }) => g.has(w.id));
        } else {
          const g = new Set(Tt(o, l.from, `${m} from`).map(O)), w = new Set(Tt(o, l.to, `${m} to`).map(O));
          p = Et(o).filter(
            ({ association: v }) => g.has(v.parentId) && w.has(v.childId) || w.has(v.parentId) && g.has(v.childId)
          );
        }
        if (y.matched = p.map(({ association: g }) => g.id), p.length || c.warnings.push(`${m} matched no connectors.`), l.kind === "disconnect_nodes") {
          for (const { node: g, association: w } of p)
            g.relationships.associations = g.relationships.associations.filter((v) => v !== w);
          y.changed = [...y.matched], c.disconnected.push(...y.matched), p.length && f.push({ kind: "disconnect_nodes", connectionIds: y.matched });
          return;
        }
        for (const { node: g, association: w } of p) {
          const v = JSON.stringify([O(g), w]), E = Object.entries(l.changes).filter(([M]) => !dr.includes(M));
          for (const [M, L] of E) w[Rt[M].field || M] = L;
          const I = Mu(o, g, w, l.changes, m, i);
          JSON.stringify([O(I), w]) !== v && y.changed.push(w.id);
        }
        c.connectionsUpdated.push(...y.matched), p.length && f.push({ kind: "update_connections", connectionIds: y.matched, changes: l.changes });
        return;
      }
      case "arrange_nodes": {
        const p = Tt(o, l.target, `${m} target`);
        y.matched = p.map(O), p.length || x();
        const g = p.filter((T) => T.options.isLocked !== !0 ? !0 : (_(T), !1));
        if (!g.length) return;
        const w = l.layout;
        let v;
        if (Dr[w]) v = Pu(Dr[w], g.map(Kt));
        else if (w === "distribute-horizontal" || w === "distribute-vertical")
          v = Cu(w === "distribute-horizontal" ? "horizontal" : "vertical", g.map(Kt));
        else if (w === "tidy") {
          const T = new Set(g.map(O)), N = o.nodes.filter((V) => !T.has(O(V))).map(Kt);
          v = Lu(g.map(Kt), N, { gap: l.gap ?? 20 });
        } else if (w === "tree") {
          const T = Et(o).filter(({ association: F }) => !jt(F)).map(({ association: F }) => [F.parentId, F.childId]), N = new Set(g.map(O)), V = o.nodes.filter((F) => !N.has(O(F))).map(Kt);
          v = Du(g.map(Kt), T, { gap: l.gap ?? 48, obstacles: V });
        }
        if (v) {
          const T = new Map(g.map((N) => [O(N), N]));
          for (const N of v) {
            const V = T.get(N.id), F = [ht(V, "x"), ht(V, "y")];
            H.x.store(V.options, N.x, r), H.y.store(V.options, N.y, r), Rr(F, [N.x, N.y]) || y.changed.push(N.id);
          }
          c.updated.push(...g.map(O)), f.push({ kind: "arrange_nodes", target: { ids: g.map(O) }, layout: l.layout, ...l.gap !== void 0 ? { gap: l.gap } : {} });
          return;
        }
        const E = g.map(dt), I = l.gap ?? 48, M = Math.min(...E.map((T) => T.x)), L = Math.min(...E.map((T) => T.y)), B = Math.max(...E.map((T) => T.width), 120), C = Math.max(...E.map((T) => T.height), 80), q = qn(g.length, l.layout === "circle" ? "row" : l.layout);
        g.forEach((T, N) => {
          const V = [ht(T, "x"), ht(T, "y")];
          let F, pt;
          if (l.layout === "circle") {
            const bt = Math.max(180, g.length * 35), et = Math.PI * 2 * N / g.length;
            F = M + bt + Math.cos(et) * bt, pt = L + bt + Math.sin(et) * bt;
          } else
            F = M + q[N].column * (B + I), pt = L + q[N].row * (C + I);
          H.x.store(T.options, F, r), H.y.store(T.options, pt, r), Rr(V, [F, pt]) || y.changed.push(O(T));
        }), c.updated.push(...g.map(O)), f.push({ kind: "arrange_nodes", target: { ids: g.map(O) }, layout: l.layout, ...l.gap !== void 0 ? { gap: I } : {} });
        return;
      }
      case "update_slate": {
        const p = l.changes, g = JSON.stringify(o);
        for (const [w, v] of Object.entries(re))
          p[w] !== void 0 && v.store(o, p[w]);
        JSON.stringify(o) !== g && y.changed.push("slate"), f.push({ kind: "update_slate", changes: p });
        return;
      }
    }
  }), n.requireMatches && c.warnings.length) {
    const l = c.warnings[0];
    throw new Q("no_match", 409, l, { operation: Number(l.match(/^Operation (\d+)/)?.[1]) });
  }
  return c.unchanged = JSON.stringify(o) === u, { slate: o, materializedPlan: { message: e.message.trim(), operations: f }, report: c };
}
function Xu(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const r = oi(n);
  if (!r) return;
  const s = (i) => Math.round(Math.min(5e3, Math.max(20, i)));
  e.height !== void 0 ? t.width = s(Number(t.height) * r) : t.height = s(Number(t.width || 180) / r);
}
function oi(t) {
  const e = zn(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const qr = ["id", ...Object.keys(H), "image", "media", "photo", "styleRole"], je = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), ve = (t) => t.options.isComment === !0;
function ai(t, e) {
  const n = t.options, r = (i) => !e || e.includes(i), s = { id: O(t) };
  for (const [i, o] of Object.entries(H)) {
    if (!r(i)) continue;
    const a = o.read(n);
    s[i] = a === void 0 ? null : a;
  }
  return r("image") && (s.image = n.image || null), r("media") && (s.media = pu(n)), r("photo") && (s.photo = vu(n)), r("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function ci(t) {
  const e = jt(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, i] of Object.entries(Rt)) {
    if (dr.includes(s)) continue;
    const o = t[i.field ?? s];
    n[s] = o === void 0 ? null : o;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const r = Nu(t);
  return (r.fromEnd !== "follow" || r.toEnd !== "follow") && Object.assign(n, r), n;
}
const ie = (t) => new Q("invalid_selection", 400, t);
function Vu(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw ie("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = Zt(e, "selection").map(
    (r) => r.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw ie(n.join(" "));
  return e;
}
const Wu = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function Ku(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw ie("cursor is not one this slate gave. Read again from the first page.");
}
function Zu(t, { after: e, at: n }) {
  let r = -1;
  if (t.forEach((s, i) => {
    O(s) === e && (r < 0 || Math.abs(i - n) < Math.abs(r - n)) && (r = i);
  }), r < 0) throw ie("The note this cursor continues from is gone. Read again from the first page.");
  return r + 1;
}
function Ju(t) {
  if (!t.length) return null;
  const e = t.map(dt), n = Math.min(...e.map((o) => o.x)), r = Math.min(...e.map((o) => o.y)), s = Math.max(...e.map((o) => o.x + o.width)), i = Math.max(...e.map((o) => o.y + o.height));
  return { x: n, y: r, width: s - n, height: i - r };
}
function wh(t, e = {}) {
  const n = en(t), r = n.nodes.filter((x) => !ve(x)), s = e.fields;
  if (s !== void 0) {
    const x = s.filter((_) => !qr.includes(_));
    if (x.length) throw ie(`Unknown note field: ${x.join(", ")}. Choose from ${qr.join(", ")}.`);
  }
  const i = e.limit ?? je.notes;
  if (!Number.isInteger(i) || i < 1 || i > je.maxNotes)
    throw ie(`limit must be a whole number from 1 to ${je.maxNotes}.`);
  const o = e.maxChars ?? je.maxChars, a = Vu(e), u = a ? Tt({ ...n, nodes: r }, a, "selection") : r;
  let d = 0;
  e.cursor !== void 0 && (d = Zu(u, Ku(e.cursor)));
  const f = new Set(n.nodes.filter(ve).map(O)), c = /* @__PURE__ */ new Map();
  for (const { association: x } of Et(n)) {
    if (f.has(x.parentId) || f.has(x.childId)) continue;
    const _ = c.get(x.parentId) ?? [];
    _.push(x), c.set(x.parentId, _);
  }
  const l = [], h = [];
  let b = 0, m = d;
  for (; m < u.length && l.length < i; m += 1) {
    const x = u[m], _ = ai(x, s), S = (c.get(O(x)) ?? []).map(ci), $ = JSON.stringify(_).length + JSON.stringify(S).length;
    if (l.length && b + $ > o) break;
    b += $, l.push(_), h.push(...S);
  }
  const y = l[l.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: eu(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: Ju(r),
    nodeCount: u.length,
    nodes: l,
    connections: h,
    nextCursor: m < u.length && y ? Wu({ after: y.id, at: m - 1 }) : null
  };
}
const Qu = [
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
function vh(t) {
  const e = en(t), n = new Set(e.nodes.filter(ve).map(O)), r = {};
  for (const i of Qu) e.options[i] !== void 0 && (r[i] = e.options[i]);
  const s = e.nodes.filter((i) => !n.has(O(i))).map((i) => ({
    options: i.options,
    relationships: {
      ...i.relationships,
      associations: i.relationships.associations.filter((o) => !n.has(o.childId))
    }
  }));
  return { options: r, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const th = ["text", "shape", "x", "y", "width", "height", "rotationAngle", "locked", "templateCategory", "hiddenControls"], eh = [
  "lineColor",
  "lineWidth",
  "lineOpacity",
  "lineType",
  "lineCurveType",
  "lineCurviness",
  "showParentArrow",
  "showChildArrow"
];
function xh(t) {
  const e = en(t), n = e.nodes.filter((o) => !ve(o)), r = new Set(e.nodes.filter(ve).map((o) => o.options.id)), s = n.slice(0, 150).map((o) => {
    const a = ai(o, th);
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
      ...a.hiddenControls?.length ? { hiddenControls: a.hiddenControls } : {}
    };
  }), i = Et(e).filter(({ association: o }) => !r.has(o.parentId) && !r.has(o.childId)).slice(0, 250).map(({ association: o }) => {
    const a = ci(o);
    return {
      id: a.id,
      from: a.from,
      to: a.to,
      ..."toPoint" in a ? { toPoint: a.toPoint } : {},
      // Whether each end follows its note, is pinned to a spot on its edge, or is free.
      ..."fromEnd" in a ? { fromEnd: a.fromEnd, toEnd: a.toEnd } : {},
      label: a.label || "",
      // A key the connector does not store reads as undefined, as it always has in the summary.
      ...Object.fromEntries(eh.map((u) => [u, a[u] ?? void 0]))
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
const nh = /^Operation (\d+) (.+)$/s, rh = {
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
function zr(t) {
  const e = [...new Set(t)].sort((r, s) => r - s), n = [];
  for (let r = 0; r < e.length; r += 1) {
    let s = r;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > r ? `${e[r]}–${e[s]}` : String(e[r])), r = s;
  }
  return n.join(", ");
}
function _h(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function ui(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const r = String(n ?? "").trim();
    if (!r) continue;
    const s = nh.exec(r), i = s ? s[2] : r, o = s ? `op:${i}` : `plan:${r}`, a = e.get(o) ?? { problem: i, operations: [], message: "" };
    s && a.operations.push(Number(s[1])), e.set(o, a);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [r, ...s] = n.problem.split(" "), i = rh[r];
      n.message = i ? `Operations ${zr(n.operations)} ${[i, ...s].join(" ")}` : `Operations ${zr(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const sh = (t) => ce.filter((e) => Je[e].includes(t));
function ih(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of ui(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const r = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (r) {
      const s = r[1], i = sh(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : i.length ? e.add(`${s} belongs to ${i.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${ce.join(", ")}.`);
  }
  return [...e];
}
function kh(t = {}) {
  const e = Qe(t), n = (r, s) => Object.fromEntries(Object.entries(r).map(([i, o]) => [i, { ...gt(s(o)), description: o.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(ce.map((r) => [r, { fields: Je[r].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(H, (r) => r.spec(e)), ...n(Ae, (r) => r.spec) },
    noteStyleKeys: [...ur],
    connectorKeys: n(Rt, (r) => r.spec),
    connectorStyleKeys: [...fr],
    slateKeys: Object.fromEntries(
      Object.entries(re).map(([r, s]) => [
        r,
        { ...r === "background" ? Vs() : r === "style" ? Us() : gt(s.spec), description: s.description }
      ])
    ),
    selector: Ws(),
    layouts: [...hr],
    presets: [...lr],
    limits: tn(t),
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
function oh(t = {}, e = {}) {
  const n = Qe(t), r = tn(t), s = (c) => {
    const l = gt(H[c].spec(n));
    return e.modelTool ? Ic(l) : l;
  }, i = (c) => Object.fromEntries(c.map((l) => [l, s(l)])), o = (c) => Object.fromEntries(c.map((l) => [l, { ...s(l), description: H[l].description }])), a = (c) => Object.fromEntries(c.map((l) => [l, gt(Rt[l].spec)])), u = Ws(), d = { type: "array", items: { type: "string" } }, f = hi();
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
        description: ah(r.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${f}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...ce], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: r.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${r.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...i(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...lr],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...d, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. An id already in use is refused." },
            connectionIds: {
              ...d,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...gt({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...Ds] },
                arrangement: { type: "string", enum: [...qs] },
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
                url: { type: "string", maxLength: lt.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: lt.titleLength },
                author: { type: "string", maxLength: lt.authorLength },
                start: { type: "integer", minimum: 1, maximum: lt.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: lt.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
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
                url: { type: "string", maxLength: xt.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: xt.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: xt.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: xt.altLength, description: "What the photo shows, for a screen reader." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...i(ur), ...a(fr) }
            },
            target: u,
            from: u,
            to: {
              ...u,
              description: `${u.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...u.properties, point: gt({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...hr],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(re).join(", ")}.`,
              properties: {
                ...o(Object.keys(H)),
                ...Object.fromEntries(Object.entries(Ae).map(([c, l]) => [c, gt(l.spec)])),
                ...a(Object.keys(Rt)),
                ...Object.fromEntries(
                  Object.entries(re).map(([c, l]) => [c, c === "background" ? Vs() : c === "style" ? Us() : gt(l.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function hi() {
  return ce.map((t) => `${t}: ${Je[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function ah(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${hi()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const Sh = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: oh({}, { modelTool: !0 })
});
function Oh(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...ui(t).map((n) => n.message), ...ih(t)].join(" ")}`;
}
function $h(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, r) => n + (r.kind === "add_nodes" ? r.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
const ch = /^\s*-?\d+(?:\.\d+)?\s*$/, uh = /^\s*\d+\s*$/, hh = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" }
};
function Th(t) {
  if (!U(t) || !Array.isArray(t.operations)) return { plan: t, changes: [] };
  const e = [], n = t.operations.map((r, s) => {
    if (!U(r) || typeof r.kind != "string") return r;
    const i = `Operation ${s + 1}`, o = hh[r.kind];
    if (!o) return r;
    const a = { ...r };
    for (const [u, d] of Object.entries(o)) {
      const f = a[u];
      typeof f == "string" && (d === "integer" ? uh : ch).test(f) && (a[u] = Number(f), e.push(`${i} ${u} ${JSON.stringify(f)} read as ${a[u]}.`));
    }
    return r.kind === "add_nodes" && a.count === void 0 && Array.isArray(a.ids) && a.ids.length > 0 && a.ids.every((u) => typeof u == "string" && u.length > 0) && (a.count = a.ids.length, e.push(`${i} count read as ${a.count}, one note per id.`)), a;
  });
  return e.length ? { plan: { ...t, operations: n }, changes: e } : { plan: t, changes: e };
}
export {
  Ac as BORDER_STYLES,
  Rt as CONNECTOR_KEYS,
  fr as CONNECTOR_STYLE_KEYS,
  Yc as DEFAULT_FONTS,
  Qu as DOCUMENT_OPTION_KEYS,
  Mc as EFFECTS,
  hr as LAYOUTS,
  Bc as LIMITS,
  ph as MEDIA_FRAME_ORIGINS,
  su as MEDIA_HOST_NAMES,
  lt as MEDIA_LIMITS,
  iu as MEDIA_NOTE_SIZE,
  Ks as MEDIA_PROVIDERS,
  Ae as NODE_INTENT_KEYS,
  H as NODE_KEYS,
  ur as NODE_STYLE_KEYS,
  qr as NOTE_READ_KEYS,
  Je as OPERATION_FIELDS,
  Q as OperationPlanError,
  xt as PHOTO_LIMITS,
  mu as PHOTO_NOTE_LONG_SIDE,
  lr as PRESETS,
  je as READ_LIMITS,
  re as SLATE_KEYS,
  ce as SLATE_OPERATION_KINDS,
  Sh as SLATE_OPERATION_TOOL,
  Pu as alignPositions,
  bh as applyPlanToJSON,
  eu as backgroundOf,
  tn as contractLimits,
  Qe as contractLists,
  kh as describeOperations,
  Cu as distributePositions,
  ui as groupPlanErrors,
  mh as isMediaUrl,
  gh as mediaEmbedUrl,
  yh as mediaLabel,
  $h as naturalOperationFallback,
  Th as normalizePlan,
  hi as operationFieldsByKind,
  Oh as operationPlanRetryPrompt,
  zr as operationRanges,
  ah as operationsDescription,
  Qs as parseMediaUrl,
  mr as parseStart,
  bu as photoNoteSize,
  ih as planErrorHints,
  _h as planErrorsOf,
  ci as readConnector,
  pu as readMedia,
  ti as readMediaValue,
  ai as readNote,
  vu as readPhoto,
  ei as readPhotoValue,
  wh as readSlate,
  si as rotatedBounds,
  oh as slateOperationPlanSchema,
  wu as storePhoto,
  xh as summarizeSlate,
  Lu as tidyPositions,
  vh as toSlateDocument,
  en as toStoredSlate,
  Du as treePositions,
  _u as validatePlan
};
