var an = Object.create, Zt = Object.defineProperty, un = Object.getOwnPropertyDescriptor, hn = Object.getOwnPropertyNames, cn = Object.getPrototypeOf, ln = Object.prototype.hasOwnProperty, m = (t, e) => () => (e || (t((e = { exports: {} }).exports, e), t = null), e.exports), Tt = (t, e) => {
  let r = {};
  for (var n in t)
    Zt(r, n, {
      get: t[n],
      enumerable: !0
    });
  return Zt(r, Symbol.toStringTag, { value: "Module" }), r;
}, fn = (t, e, r, n) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (var i = hn(e), s = 0, o = i.length, a; s < o; s++)
      a = i[s], !ln.call(t, a) && a !== r && Zt(t, a, {
        get: ((u) => e[u]).bind(null, a),
        enumerable: !(n = un(e, a)) || n.enumerable
      });
  return t;
}, pn = (t, e, r) => (r = t != null ? an(cn(t)) : {}, fn(Zt(r, "default", {
  value: t,
  enumerable: !0
}), t));
const fe = {}, ar = [];
function g(t, e) {
  if (Array.isArray(t)) {
    for (const r of t) g(r, e);
    return;
  }
  if (typeof t == "object") {
    for (const r in t) g(r, t[r]);
    return;
  }
  ur(Object.getOwnPropertyNames(e)), fe[t] = Object.assign(fe[t] || {}, e);
}
function $(t) {
  return fe[t] || {};
}
function dn() {
  return [...new Set(ar)];
}
function ur(t) {
  ar.push(...t);
}
var ht = /* @__PURE__ */ m((t, e) => {
  e.exports = function(r) {
    try {
      return !!r();
    } catch {
      return !0;
    }
  };
}), te = /* @__PURE__ */ m((t, e) => {
  var r = ht();
  e.exports = !r(function() {
    var n = function() {
    }.bind();
    return typeof n != "function" || n.hasOwnProperty("prototype");
  });
}), mt = /* @__PURE__ */ m((t, e) => {
  var r = te(), n = Function.prototype, i = n.call, s = r && n.bind.bind(i, i);
  e.exports = r ? s : function(o) {
    return function() {
      return i.apply(o, arguments);
    };
  };
}), hr = /* @__PURE__ */ m((t, e) => {
  var r = mt();
  e.exports = r({}.isPrototypeOf);
}), Q = /* @__PURE__ */ m((t, e) => {
  var r = function(n) {
    return n && n.Math === Math && n;
  };
  e.exports = r(typeof globalThis == "object" && globalThis) || r(typeof window == "object" && window) || r(typeof self == "object" && self) || r(typeof global == "object" && global) || r(typeof t == "object" && t) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), mn = /* @__PURE__ */ m((t, e) => {
  var r = te(), n = Function.prototype, i = n.apply, s = n.call;
  e.exports = typeof Reflect == "object" && Reflect.apply || (r ? s.bind(i) : function() {
    return s.apply(i, arguments);
  });
}), ee = /* @__PURE__ */ m((t, e) => {
  var r = mt(), n = r({}.toString), i = r("".slice);
  e.exports = function(s) {
    return i(n(s), 8, -1);
  };
}), cr = /* @__PURE__ */ m((t, e) => {
  var r = ee(), n = mt();
  e.exports = function(i) {
    if (r(i) === "Function") return n(i);
  };
}), ct = /* @__PURE__ */ m((t, e) => {
  var r = typeof document == "object" && document.all;
  e.exports = typeof r > "u" && r !== void 0 ? function(n) {
    return typeof n == "function" || n === r;
  } : function(n) {
    return typeof n == "function";
  };
}), qt = /* @__PURE__ */ m((t, e) => {
  var r = ht();
  e.exports = !r(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), Ie = /* @__PURE__ */ m((t, e) => {
  var r = te(), n = Function.prototype.call;
  e.exports = r ? n.bind(n) : function() {
    return n.apply(n, arguments);
  };
}), yn = /* @__PURE__ */ m((t) => {
  var e = {}.propertyIsEnumerable, r = Object.getOwnPropertyDescriptor, n = r && !e.call({ 1: 2 }, 1);
  t.f = n ? function(s) {
    var o = r(this, s);
    return !!o && o.enumerable;
  } : e;
}), lr = /* @__PURE__ */ m((t, e) => {
  e.exports = function(r, n) {
    return {
      enumerable: !(r & 1),
      configurable: !(r & 2),
      writable: !(r & 4),
      value: n
    };
  };
}), gn = /* @__PURE__ */ m((t, e) => {
  var r = mt(), n = ht(), i = ee(), s = Object, o = r("".split);
  e.exports = n(function() {
    return !s("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return i(a) === "String" ? o(a, "") : s(a);
  } : s;
}), fr = /* @__PURE__ */ m((t, e) => {
  e.exports = function(r) {
    return r == null;
  };
}), ke = /* @__PURE__ */ m((t, e) => {
  var r = fr(), n = TypeError;
  e.exports = function(i) {
    if (r(i)) throw new n("Can't call method on " + i);
    return i;
  };
}), pr = /* @__PURE__ */ m((t, e) => {
  var r = gn(), n = ke();
  e.exports = function(i) {
    return r(n(i));
  };
}), Dt = /* @__PURE__ */ m((t, e) => {
  var r = ct();
  e.exports = function(n) {
    return typeof n == "object" ? n !== null : r(n);
  };
}), Ce = /* @__PURE__ */ m((t, e) => {
  e.exports = {};
}), _n = /* @__PURE__ */ m((t, e) => {
  var r = Ce(), n = Q(), i = ct(), s = function(o) {
    return i(o) ? o : void 0;
  };
  e.exports = function(o, a) {
    return arguments.length < 2 ? s(r[o]) || s(n[o]) : r[o] && r[o][a] || n[o] && n[o][a];
  };
}), vn = /* @__PURE__ */ m((t, e) => {
  var r = Q().navigator, n = r && r.userAgent;
  e.exports = n ? String(n) : "";
}), xn = /* @__PURE__ */ m((t, e) => {
  var r = Q(), n = vn(), i = r.process, s = r.Deno, o = i && i.versions || s && s.version, a = o && o.v8, u, h;
  a && (u = a.split("."), h = u[0] > 0 && u[0] < 4 ? 1 : +(u[0] + u[1])), !h && n && (u = n.match(/Edge\/(\d+)/), (!u || u[1] >= 74) && (u = n.match(/Chrome\/(\d+)/), u && (h = +u[1]))), e.exports = h;
}), dr = /* @__PURE__ */ m((t, e) => {
  var r = xn(), n = ht(), i = Q().String;
  e.exports = !!Object.getOwnPropertySymbols && !n(function() {
    var s = Symbol("symbol detection");
    return !i(s) || !(Object(s) instanceof Symbol) || !Symbol.sham && r && r < 41;
  });
}), mr = /* @__PURE__ */ m((t, e) => {
  var r = dr();
  e.exports = r && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), yr = /* @__PURE__ */ m((t, e) => {
  var r = _n(), n = ct(), i = hr(), s = mr(), o = Object;
  e.exports = s ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var u = r("Symbol");
    return n(u) && i(u.prototype, o(a));
  };
}), wn = /* @__PURE__ */ m((t, e) => {
  var r = String;
  e.exports = function(n) {
    try {
      return r(n);
    } catch {
      return "Object";
    }
  };
}), gr = /* @__PURE__ */ m((t, e) => {
  var r = ct(), n = wn(), i = TypeError;
  e.exports = function(s) {
    if (r(s)) return s;
    throw new i(n(s) + " is not a function");
  };
}), bn = /* @__PURE__ */ m((t, e) => {
  var r = gr(), n = fr();
  e.exports = function(i, s) {
    var o = i[s];
    return n(o) ? void 0 : r(o);
  };
}), Mn = /* @__PURE__ */ m((t, e) => {
  var r = Ie(), n = ct(), i = Dt(), s = TypeError;
  e.exports = function(o, a) {
    var u, h;
    if (a === "string" && n(u = o.toString) && !i(h = r(u, o)) || n(u = o.valueOf) && !i(h = r(u, o)) || a !== "string" && n(u = o.toString) && !i(h = r(u, o))) return h;
    throw new s("Can't convert object to primitive value");
  };
}), Tn = /* @__PURE__ */ m((t, e) => {
  e.exports = !0;
}), Sn = /* @__PURE__ */ m((t, e) => {
  var r = Q(), n = Object.defineProperty;
  e.exports = function(i, s) {
    try {
      n(r, i, {
        value: s,
        configurable: !0,
        writable: !0
      });
    } catch {
      r[i] = s;
    }
    return s;
  };
}), _r = /* @__PURE__ */ m((t, e) => {
  var r = Tn(), n = Q(), i = Sn(), s = "__core-js_shared__", o = e.exports = n[s] || i(s, {});
  (o.versions || (o.versions = [])).push({
    version: "3.49.0",
    mode: r ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), On = /* @__PURE__ */ m((t, e) => {
  var r = _r();
  e.exports = function(n, i) {
    return r[n] || (r[n] = i || {});
  };
}), An = /* @__PURE__ */ m((t, e) => {
  var r = ke(), n = Object;
  e.exports = function(i) {
    return n(r(i));
  };
}), Ne = /* @__PURE__ */ m((t, e) => {
  var r = mt(), n = An(), i = r({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(o, a) {
    return i(n(o), a);
  };
}), En = /* @__PURE__ */ m((t, e) => {
  var r = mt(), n = 0, i = Math.random(), s = r(1.1.toString);
  e.exports = function(o) {
    return "Symbol(" + (o === void 0 ? "" : o) + ")_" + s(++n + i, 36);
  };
}), Lt = /* @__PURE__ */ m((t, e) => {
  var r = Q(), n = On(), i = Ne(), s = En(), o = dr(), a = mr(), u = r.Symbol, h = n("wks"), c = a ? u.for || u : u && u.withoutSetter || s;
  e.exports = function(l) {
    return i(h, l) || (h[l] = o && i(u, l) ? u[l] : c("Symbol." + l)), h[l];
  };
}), In = /* @__PURE__ */ m((t, e) => {
  var r = Ie(), n = Dt(), i = yr(), s = bn(), o = Mn(), a = Lt(), u = TypeError, h = a("toPrimitive");
  e.exports = function(c, l) {
    if (!n(c) || i(c)) return c;
    var p = s(c, h), f;
    if (p) {
      if (l === void 0 && (l = "default"), f = r(p, c, l), !n(f) || i(f)) return f;
      throw new u("Can't convert object to primitive value");
    }
    return l === void 0 && (l = "number"), o(c, l);
  };
}), vr = /* @__PURE__ */ m((t, e) => {
  var r = In(), n = yr();
  e.exports = function(i) {
    var s = r(i, "string");
    return n(s) ? s : s + "";
  };
}), kn = /* @__PURE__ */ m((t, e) => {
  var r = Q(), n = Dt(), i = r.document, s = n(i) && n(i.createElement);
  e.exports = function(o) {
    return s ? i.createElement(o) : {};
  };
}), xr = /* @__PURE__ */ m((t, e) => {
  var r = qt(), n = ht(), i = kn();
  e.exports = !r && !n(function() {
    return Object.defineProperty(i("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), Cn = /* @__PURE__ */ m((t) => {
  var e = qt(), r = Ie(), n = yn(), i = lr(), s = pr(), o = vr(), a = Ne(), u = xr(), h = Object.getOwnPropertyDescriptor;
  t.f = e ? h : function(l, p) {
    if (l = s(l), p = o(p), u) try {
      return h(l, p);
    } catch {
    }
    if (a(l, p)) return i(!r(n.f, l, p), l[p]);
  };
}), Nn = /* @__PURE__ */ m((t, e) => {
  var r = ht(), n = ct(), i = /#|\.prototype\./, s = function(c, l) {
    var p = a[o(c)];
    return p === h ? !0 : p === u ? !1 : n(l) ? r(l) : !!l;
  }, o = s.normalize = function(c) {
    return String(c).replace(i, ".").toLowerCase();
  }, a = s.data = {}, u = s.NATIVE = "N", h = s.POLYFILL = "P";
  e.exports = s;
}), Pn = /* @__PURE__ */ m((t, e) => {
  var r = cr(), n = gr(), i = te(), s = r(r.bind);
  e.exports = function(o, a) {
    return n(o), a === void 0 ? o : i ? s(o, a) : function() {
      return o.apply(a, arguments);
    };
  };
}), Rn = /* @__PURE__ */ m((t, e) => {
  var r = qt(), n = ht();
  e.exports = r && n(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), jn = /* @__PURE__ */ m((t, e) => {
  var r = Dt(), n = String, i = TypeError;
  e.exports = function(s) {
    if (r(s)) return s;
    throw new i(n(s) + " is not an object");
  };
}), qn = /* @__PURE__ */ m((t) => {
  var e = qt(), r = xr(), n = Rn(), i = jn(), s = vr(), o = TypeError, a = Object.defineProperty, u = Object.getOwnPropertyDescriptor, h = "enumerable", c = "configurable", l = "writable";
  t.f = e ? n ? function(f, y, d) {
    if (i(f), y = s(y), i(d), typeof f == "function" && y === "prototype" && "value" in d && l in d && !d[l]) {
      var _ = u(f, y);
      _ && _[l] && (f[y] = d.value, d = {
        configurable: c in d ? d[c] : _[c],
        enumerable: h in d ? d[h] : _[h],
        writable: !1
      });
    }
    return a(f, y, d);
  } : a : function(f, y, d) {
    if (i(f), y = s(y), i(d), r) try {
      return a(f, y, d);
    } catch {
    }
    if ("get" in d || "set" in d) throw new o("Accessors not supported");
    return "value" in d && (f[y] = d.value), f;
  };
}), Dn = /* @__PURE__ */ m((t, e) => {
  var r = qt(), n = qn(), i = lr();
  e.exports = r ? function(s, o, a) {
    return n.f(s, o, i(1, a));
  } : function(s, o, a) {
    return s[o] = a, s;
  };
}), wr = /* @__PURE__ */ m((t, e) => {
  var r = Q(), n = mn(), i = cr(), s = ct(), o = Cn().f, a = Nn(), u = Ce(), h = Pn(), c = Dn(), l = Ne();
  _r();
  var p = function(f) {
    var y = function(d, _, E) {
      if (this instanceof y) {
        switch (arguments.length) {
          case 0:
            return new f();
          case 1:
            return new f(d);
          case 2:
            return new f(d, _);
        }
        return new f(d, _, E);
      }
      return n(f, this, arguments);
    };
    return y.prototype = f.prototype, y;
  };
  e.exports = function(f, y) {
    var d = f.target, _ = f.global, E = f.stat, S = f.proto, I = _ ? r : E ? r[d] : r[d] && r[d].prototype, k = _ ? u : u[d] || c(u, d, {})[d], B = k.prototype, F, j, it, q, D, lt, gt, st, Ot;
    for (q in y)
      F = a(_ ? q : d + (E ? "." : "#") + q, f.forced), j = !F && I && l(I, q), lt = k[q], j && (f.dontCallGetSet ? (Ot = o(I, q), gt = Ot && Ot.value) : gt = I[q]), D = j && gt ? gt : y[q], !(!F && !S && typeof lt == typeof D) && (f.bind && j ? st = h(D, r) : f.wrap && j ? st = p(D) : S && s(D) ? st = i(D) : st = D, (f.sham || D && D.sham || lt && lt.sham) && c(st, "sham", !0), c(k, q, st), S && (it = d + "Prototype", l(u, it) || c(u, it, {}), c(u[it], q, D), f.real && B && (F || !B[q]) && c(B, q, D)));
  };
}), Ln = /* @__PURE__ */ m((t, e) => {
  var r = Math.ceil, n = Math.floor;
  e.exports = Math.trunc || function(s) {
    var o = +s;
    return (o > 0 ? n : r)(o);
  };
}), br = /* @__PURE__ */ m((t, e) => {
  var r = Ln();
  e.exports = function(n) {
    var i = +n;
    return i !== i || i === 0 ? 0 : r(i);
  };
}), zn = /* @__PURE__ */ m((t, e) => {
  var r = br(), n = Math.max, i = Math.min;
  e.exports = function(s, o) {
    var a = r(s);
    return a < 0 ? n(a + o, 0) : i(a, o);
  };
}), $n = /* @__PURE__ */ m((t, e) => {
  var r = br(), n = Math.min;
  e.exports = function(i) {
    var s = r(i);
    return s > 0 ? n(s, 9007199254740991) : 0;
  };
}), Bn = /* @__PURE__ */ m((t, e) => {
  var r = $n();
  e.exports = function(n) {
    return r(n.length);
  };
}), Fn = /* @__PURE__ */ m((t, e) => {
  var r = pr(), n = zn(), i = Bn(), s = function(o) {
    return function(a, u, h) {
      var c = r(a), l = i(c);
      if (l === 0) return !o && -1;
      var p = n(h, l), f;
      if (o && u !== u) {
        for (; l > p; )
          if (f = c[p++], f !== f) return !0;
      } else for (; l > p; p++) if ((o || p in c) && c[p] === u) return o || p || 0;
      return !o && -1;
    };
  };
  e.exports = {
    includes: s(!0),
    indexOf: s(!1)
  };
}), Hn = /* @__PURE__ */ m((t, e) => {
  e.exports = function() {
  };
}), Vn = /* @__PURE__ */ m(() => {
  var t = wr(), e = Fn().includes, r = ht(), n = Hn(), i = r(function() {
    return !Array(1).includes();
  }), s = r(function() {
    return [, 1].includes(void 0, 1);
  });
  t({
    target: "Array",
    proto: !0,
    forced: i || s
  }, { includes: function(a) {
    return e(this, a, arguments.length > 1 ? arguments[1] : void 0);
  } }), n("includes");
}), Mr = /* @__PURE__ */ m((t, e) => {
  var r = Q(), n = Ce();
  e.exports = function(i, s) {
    var o = n[i + "Prototype"], a = o && o[s];
    if (a) return a;
    var u = r[i], h = u && u.prototype;
    return h && h[s];
  };
}), Yn = /* @__PURE__ */ m((t, e) => {
  Vn();
  var r = Mr();
  e.exports = r("Array", "includes");
}), Gn = /* @__PURE__ */ m((t, e) => {
  var r = Dt(), n = ee(), i = Lt()("match");
  e.exports = function(s) {
    var o;
    return r(s) && ((o = s[i]) !== void 0 ? !!o : n(s) === "RegExp");
  };
}), Wn = /* @__PURE__ */ m((t, e) => {
  var r = Gn(), n = TypeError;
  e.exports = function(i) {
    if (r(i)) throw new n("The method doesn't accept regular expressions");
    return i;
  };
}), Un = /* @__PURE__ */ m((t, e) => {
  var r = Lt()("toStringTag"), n = {};
  n[r] = "z", e.exports = String(n) === "[object z]";
}), Xn = /* @__PURE__ */ m((t, e) => {
  var r = Un(), n = ct(), i = ee(), s = Lt()("toStringTag"), o = Object, a = i(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", u = function(h, c) {
    try {
      return h[c];
    } catch {
    }
  };
  e.exports = r ? i : function(h) {
    var c, l, p;
    return h === void 0 ? "Undefined" : h === null ? "Null" : typeof (l = u(c = o(h), s)) == "string" ? l : a ? i(c) : (p = i(c)) === "Object" && n(c.callee) ? "Arguments" : p;
  };
}), Zn = /* @__PURE__ */ m((t, e) => {
  var r = Xn(), n = String;
  e.exports = function(i) {
    if (r(i) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return n(i);
  };
}), Qn = /* @__PURE__ */ m((t, e) => {
  var r = Lt()("match");
  e.exports = function(n) {
    var i = /./;
    try {
      "/./"[n](i);
    } catch {
      try {
        return i[r] = !1, "/./"[n](i);
      } catch {
      }
    }
    return !1;
  };
}), Kn = /* @__PURE__ */ m(() => {
  var t = wr(), e = mt(), r = Wn(), n = ke(), i = Zn(), s = Qn(), o = e("".indexOf);
  t({
    target: "String",
    proto: !0,
    forced: !s("includes")
  }, { includes: function(u) {
    return !!~o(i(n(this)), i(r(u)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), Jn = /* @__PURE__ */ m((t, e) => {
  Kn();
  var r = Mr();
  e.exports = r("String", "includes");
}), ti = /* @__PURE__ */ m((t, e) => {
  var r = hr(), n = Yn(), i = Jn(), s = Array.prototype, o = String.prototype;
  e.exports = function(a) {
    var u = a.includes;
    return a === s || r(s, a) && u === s.includes ? n : typeof a == "string" || a === o || r(o, a) && u === o.includes ? i : u;
  };
}), ei = /* @__PURE__ */ m((t, e) => {
  var r = ti();
  e.exports = r;
}), pt = /* @__PURE__ */ pn(ei());
function Pe(t, e) {
  let r;
  const n = t.length, i = [];
  for (r = 0; r < n; r++) i.push(e(t[r]));
  return i;
}
function ri(t, e) {
  let r;
  const n = t.length, i = [];
  for (r = 0; r < n; r++) e(t[r]) && i.push(t[r]);
  return i;
}
function oe(t) {
  return t % 360 * Math.PI / 180;
}
function Tr(t) {
  return t.replace(/([A-Z])/g, function(e, r) {
    return "-" + r.toLowerCase();
  });
}
function Sr(t) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function yt(t, e, r, n) {
  return (e == null || r == null) && (n = n || t.bbox(), e == null ? e = n.width / n.height * r : r == null && (r = n.height / n.width * e)), {
    width: e,
    height: r
  };
}
function pe(t, e) {
  const r = t.origin;
  let n = t.ox != null ? t.ox : t.originX != null ? t.originX : "center", i = t.oy != null ? t.oy : t.originY != null ? t.originY : "center";
  r != null && ([n, i] = Array.isArray(r) ? r : typeof r == "object" ? [r.x, r.y] : [r, r]);
  const s = typeof n == "string", o = typeof i == "string";
  if (s || o) {
    const { height: a, width: u, x: h, y: c } = e.bbox();
    s && (n = (0, pt.default)(n).call(n, "left") ? h : (0, pt.default)(n).call(n, "right") ? h + u : h + u / 2), o && (i = (0, pt.default)(i).call(i, "top") ? c : (0, pt.default)(i).call(i, "bottom") ? c + a : c + a / 2);
  }
  return [n, i];
}
const ni = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), de = (t) => ni.has(t.nodeName), ii = (t, e, r = {}) => {
  const n = { ...e };
  for (const i in n) n[i].valueOf() === r[i] && delete n[i];
  Object.keys(n).length ? t.node.setAttribute("data-svgjs", JSON.stringify(n)) : (t.node.removeAttribute("data-svgjs"), t.node.removeAttribute("svgjs:data"));
}, Re = "http://www.w3.org/2000/svg", si = "http://www.w3.org/1999/xhtml", ae = "http://www.w3.org/2000/xmlns/", zt = "http://www.w3.org/1999/xlink", w = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function oi() {
  return w.window;
}
var je = class {
};
const dt = {}, qe = "___SYMBOL___ROOT___";
function Nt(t, e = Re) {
  return w.document.createElementNS(e, t);
}
function z(t, e = !1) {
  if (t instanceof je) return t;
  if (typeof t == "object") return ue(t);
  if (t == null) return new dt[qe]();
  if (typeof t == "string" && t.trim().charAt(0) !== "<") return ue(w.document.querySelector(t));
  const r = e ? w.document.createElement("div") : Nt("svg");
  return r.innerHTML = t.trim(), t = ue(r.firstElementChild), r.removeChild(r.firstElementChild), t;
}
function A(t, e) {
  return e && (e instanceof w.window.Node || e.ownerDocument && e instanceof e.ownerDocument.defaultView.Node) ? e : Nt(t);
}
function L(t) {
  if (!t) return null;
  if (t.instance instanceof je) return t.instance;
  if (t.nodeName === "#document-fragment") return new dt.Fragment(t);
  let e = Sr(t.nodeName || "Dom");
  return e === "LinearGradient" || e === "RadialGradient" ? e = "Gradient" : dt[e] || (e = "Dom"), new dt[e](t);
}
let ue = L;
function b(t, e = t.name, r = !1) {
  return dt[e] = t, r && (dt[qe] = t), ur(Object.getOwnPropertyNames(t.prototype)), t;
}
function ai(t) {
  return dt[t];
}
let ui = 1e3;
function Or(t) {
  return "Svgjs" + Sr(t) + ui++;
}
function Ar(t) {
  for (let e = t.children.length - 1; e >= 0; e--) Ar(t.children[e]);
  return t.id && (t.id = Or(t.nodeName)), t;
}
function v(t, e) {
  let r, n;
  for (t = Array.isArray(t) ? t : [t], n = t.length - 1; n >= 0; n--) for (r in e) t[n].prototype[r] = e[r];
}
function O(t) {
  return function(...e) {
    const r = e[e.length - 1];
    return r && r.constructor === Object && !(r instanceof Array) ? t.apply(this, e.slice(0, -1)).attr(r) : t.apply(this, e);
  };
}
function hi() {
  return this.parent().children();
}
function ci() {
  return this.parent().index(this);
}
function li() {
  return this.siblings()[this.position() + 1];
}
function fi() {
  return this.siblings()[this.position() - 1];
}
function pi() {
  const t = this.position();
  return this.parent().add(this.remove(), t + 1), this;
}
function di() {
  const t = this.position();
  return this.parent().add(this.remove(), t ? t - 1 : 0), this;
}
function mi() {
  return this.parent().add(this.remove()), this;
}
function yi() {
  return this.parent().add(this.remove(), 0), this;
}
function gi(t) {
  t = z(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e), this;
}
function _i(t) {
  t = z(t), t.remove();
  const e = this.position();
  return this.parent().add(t, e + 1), this;
}
function vi(t) {
  return t = z(t), t.before(this), this;
}
function xi(t) {
  return t = z(t), t.after(this), this;
}
g("Dom", {
  siblings: hi,
  position: ci,
  next: li,
  prev: fi,
  forward: pi,
  backward: di,
  front: mi,
  back: yi,
  before: gi,
  after: _i,
  insertBefore: vi,
  insertAfter: xi
});
const Er = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, wi = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, bi = /rgb\((\d+),(\d+),(\d+)\)/, Mi = /^(#[^\s]+)$/, Ti = /\)\s*,?\s*/, Si = /\s/g, Qe = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Ke = /^rgb\(/, Je = /^(\s+)?$/, tr = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Oi = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, nt = /[\s,]+/, De = /[MLHVCSQTAZ]/i;
function Ai() {
  const t = this.attr("class");
  return t == null ? [] : t.trim().split(nt);
}
function Ei(t) {
  return this.classes().indexOf(t) !== -1;
}
function Ii(t) {
  if (!this.hasClass(t)) {
    const e = this.classes();
    e.push(t), this.attr("class", e.join(" "));
  }
  return this;
}
function ki(t) {
  return this.hasClass(t) && this.attr("class", this.classes().filter(function(e) {
    return e !== t;
  }).join(" ")), this;
}
function Ci(t) {
  return this.hasClass(t) ? this.removeClass(t) : this.addClass(t);
}
g("Dom", {
  classes: Ai,
  hasClass: Ei,
  addClass: Ii,
  removeClass: ki,
  toggleClass: Ci
});
const Yt = (t) => t.startsWith("--") ? t : Tr(t);
function Ni(t, e) {
  const r = {};
  if (arguments.length === 0) {
    const n = this.node.style;
    for (let i = 0; i < n.length; i++) {
      const s = n.item(i), o = n.getPropertyValue(s), a = n.getPropertyPriority(s);
      r[s] = a ? `${o} !${a}` : o;
    }
    return r;
  }
  if (arguments.length < 2) {
    if (Array.isArray(t)) {
      for (const n of t) {
        const i = Yt(n);
        r[n] = this.node.style.getPropertyValue(i);
      }
      return r;
    }
    if (typeof t == "string") return this.node.style.getPropertyValue(Yt(t));
    if (typeof t == "object") for (const n in t) this.node.style.setProperty(Yt(n), t[n] == null || Je.test(t[n]) ? "" : t[n]);
  }
  return arguments.length === 2 && this.node.style.setProperty(Yt(t), e == null || Je.test(e) ? "" : e), this;
}
function Pi() {
  return this.css("display", "");
}
function Ri() {
  return this.css("display", "none");
}
function ji() {
  return this.css("display") !== "none";
}
g("Dom", {
  css: Ni,
  show: Pi,
  hide: Ri,
  visible: ji
});
function qi(t, e, r) {
  if (t == null) return this.data(Pe(ri(this.node.attributes, (n) => n.nodeName.indexOf("data-") === 0), (n) => n.nodeName.slice(5)));
  if (t instanceof Array) {
    const n = {};
    for (const i of t) n[i] = this.data(i);
    return n;
  } else if (typeof t == "object") for (e in t) this.data(e, t[e]);
  else if (arguments.length < 2) try {
    return JSON.parse(this.attr("data-" + t));
  } catch {
    return this.attr("data-" + t);
  }
  else this.attr("data-" + t, e === null ? null : r === !0 || typeof e == "string" || typeof e == "number" ? e : JSON.stringify(e));
  return this;
}
g("Dom", { data: qi });
function Di(t, e) {
  if (typeof arguments[0] == "object") for (const r in t) this.remember(r, t[r]);
  else {
    if (arguments.length === 1) return this.memory()[t];
    this.memory()[t] = e;
  }
  return this;
}
function Li() {
  if (arguments.length === 0) this._memory = {};
  else for (let t = arguments.length - 1; t >= 0; t--) delete this.memory()[arguments[t]];
  return this;
}
function zi() {
  return this._memory = this._memory || {};
}
g("Dom", {
  remember: Di,
  forget: Li,
  memory: zi
});
function $i(t) {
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
function Bi(t) {
  const e = Math.max(0, Math.min(255, Math.round(t))).toString(16);
  return e.length === 1 ? "0" + e : e;
}
function _t(t, e) {
  for (let r = e.length; r--; ) if (t[e[r]] == null) return !1;
  return !0;
}
function Fi(t, e) {
  const r = _t(t, "rgb") ? {
    _a: t.r,
    _b: t.g,
    _c: t.b,
    _d: 0,
    space: "rgb"
  } : _t(t, "xyz") ? {
    _a: t.x,
    _b: t.y,
    _c: t.z,
    _d: 0,
    space: "xyz"
  } : _t(t, "hsl") ? {
    _a: t.h,
    _b: t.s,
    _c: t.l,
    _d: 0,
    space: "hsl"
  } : _t(t, "lab") ? {
    _a: t.l,
    _b: t.a,
    _c: t.b,
    _d: 0,
    space: "lab"
  } : _t(t, "lch") ? {
    _a: t.l,
    _b: t.c,
    _c: t.h,
    _d: 0,
    space: "lch"
  } : _t(t, "cmyk") ? {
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
  return r.space = e || r.space, r;
}
function Hi(t) {
  return t === "lab" || t === "xyz" || t === "lch";
}
function he(t, e, r) {
  return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? t + (e - t) * 6 * r : r < 1 / 2 ? e : r < 2 / 3 ? t + (e - t) * (2 / 3 - r) * 6 : t;
}
var Z = class C {
  constructor(...e) {
    this.init(...e);
  }
  static isColor(e) {
    return e && (e instanceof C || this.isRgb(e) || this.test(e));
  }
  static isRgb(e) {
    return e && typeof e.r == "number" && typeof e.g == "number" && typeof e.b == "number";
  }
  static random(e = "vibrant", r) {
    const { random: n, round: i, sin: s, PI: o } = Math;
    if (e === "vibrant") {
      const a = 24 * n() + 57, u = 38 * n() + 45, h = 360 * n();
      return new C(a, u, h, "lch");
    } else if (e === "sine") {
      r = r ?? n();
      const a = i(80 * s(2 * o * r / 0.5 + 0.01) + 150), u = i(50 * s(2 * o * r / 0.5 + 4.6) + 200), h = i(100 * s(2 * o * r / 0.5 + 2.3) + 150);
      return new C(a, u, h);
    } else if (e === "pastel") {
      const a = 8 * n() + 86, u = 17 * n() + 9, h = 360 * n();
      return new C(a, u, h, "lch");
    } else if (e === "dark") {
      const a = 10 + 10 * n(), u = 50 * n() + 86, h = 360 * n();
      return new C(a, u, h, "lch");
    } else if (e === "rgb") {
      const a = 255 * n(), u = 255 * n(), h = 255 * n();
      return new C(a, u, h);
    } else if (e === "lab") {
      const a = 100 * n(), u = 256 * n() - 128, h = 256 * n() - 128;
      return new C(a, u, h, "lab");
    } else if (e === "grey") {
      const a = 255 * n();
      return new C(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(e) {
    return typeof e == "string" && (Qe.test(e) || Ke.test(e));
  }
  cmyk() {
    const { _a: e, _b: r, _c: n } = this.rgb(), [i, s, o] = [
      e,
      r,
      n
    ].map((l) => l / 255), a = Math.min(1 - i, 1 - s, 1 - o);
    if (a === 1) return new C(0, 0, 0, 1, "cmyk");
    const u = (1 - i - a) / (1 - a), h = (1 - s - a) / (1 - a), c = (1 - o - a) / (1 - a);
    return new C(u, h, c, a, "cmyk");
  }
  hsl() {
    const { _a: e, _b: r, _c: n } = this.rgb(), [i, s, o] = [
      e,
      r,
      n
    ].map((y) => y / 255), a = Math.max(i, s, o), u = Math.min(i, s, o), h = (a + u) / 2, c = a === u, l = a - u, p = c ? 0 : h > 0.5 ? l / (2 - a - u) : l / (a + u), f = c ? 0 : a === i ? ((s - o) / l + (s < o ? 6 : 0)) / 6 : a === s ? ((o - i) / l + 2) / 6 : a === o ? ((i - s) / l + 4) / 6 : 0;
    return new C(360 * f, 100 * p, 100 * h, "hsl");
  }
  init(e = 0, r = 0, n = 0, i = 0, s = "rgb") {
    if (e = e || 0, this.space) for (const l in this.space) delete this[this.space[l]];
    if (typeof e == "number")
      s = typeof i == "string" ? i : s, i = typeof i == "string" ? 0 : i, Object.assign(this, {
        _a: e,
        _b: r,
        _c: n,
        _d: i,
        space: s
      });
    else if (e instanceof Array)
      this.space = r || (typeof e[3] == "string" ? e[3] : e[4]) || "rgb", Object.assign(this, {
        _a: e[0],
        _b: e[1],
        _c: e[2],
        _d: e[3] || 0
      });
    else if (e instanceof Object) {
      const l = Fi(e, r);
      Object.assign(this, l);
    } else if (typeof e == "string") if (Ke.test(e)) {
      const l = e.replace(Si, ""), [p, f, y] = bi.exec(l).slice(1, 4).map((d) => parseInt(d));
      Object.assign(this, {
        _a: p,
        _b: f,
        _c: y,
        _d: 0,
        space: "rgb"
      });
    } else if (Qe.test(e)) {
      const l = (d) => parseInt(d, 16), [, p, f, y] = wi.exec($i(e)).map(l);
      Object.assign(this, {
        _a: p,
        _b: f,
        _c: y,
        _d: 0,
        space: "rgb"
      });
    } else throw Error("Unsupported string format, can't construct Color");
    const { _a: o, _b: a, _c: u, _d: h } = this, c = this.space === "rgb" ? {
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
      k: h
    } : {};
    Object.assign(this, c);
  }
  lab() {
    const { x: e, y: r, z: n } = this.xyz(), i = 116 * r - 16, s = 500 * (e - r), o = 200 * (r - n);
    return new C(i, s, o, "lab");
  }
  lch() {
    const { l: e, a: r, b: n } = this.lab(), i = Math.sqrt(r ** 2 + n ** 2);
    let s = 180 * Math.atan2(n, r) / Math.PI;
    return s < 0 && (s *= -1, s = 360 - s), new C(e, i, s, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (Hi(this.space)) {
      let { x: e, y: r, z: n } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l: p, a: f, b: y } = this;
        if (this.space === "lch") {
          const { c: B, h: F } = this, j = Math.PI / 180;
          f = B * Math.cos(j * F), y = B * Math.sin(j * F);
        }
        const d = (p + 16) / 116, _ = f / 500 + d, E = d - y / 200, S = 16 / 116, I = 8856e-6, k = 7.787;
        e = 0.95047 * (_ ** 3 > I ? _ ** 3 : (_ - S) / k), r = 1 * (d ** 3 > I ? d ** 3 : (d - S) / k), n = 1.08883 * (E ** 3 > I ? E ** 3 : (E - S) / k);
      }
      const i = e * 3.2406 + r * -1.5372 + n * -0.4986, s = e * -0.9689 + r * 1.8758 + n * 0.0415, o = e * 0.0557 + r * -0.204 + n * 1.057, a = Math.pow, u = 31308e-7, h = i > u ? 1.055 * a(i, 1 / 2.4) - 0.055 : 12.92 * i, c = s > u ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, l = o > u ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o;
      return new C(255 * h, 255 * c, 255 * l);
    } else if (this.space === "hsl") {
      let { h: e, s: r, l: n } = this;
      if (e /= 360, r /= 100, n /= 100, r === 0)
        return n *= 255, new C(n, n, n);
      const i = n < 0.5 ? n * (1 + r) : n + r - n * r, s = 2 * n - i, o = 255 * he(s, i, e + 1 / 3), a = 255 * he(s, i, e), u = 255 * he(s, i, e - 1 / 3);
      return new C(o, a, u);
    } else if (this.space === "cmyk") {
      const { c: e, m: r, y: n, k: i } = this, s = 255 * (1 - Math.min(1, e * (1 - i) + i)), o = 255 * (1 - Math.min(1, r * (1 - i) + i)), a = 255 * (1 - Math.min(1, n * (1 - i) + i));
      return new C(s, o, a);
    } else return this;
  }
  toArray() {
    const { _a: e, _b: r, _c: n, _d: i, space: s } = this;
    return [
      e,
      r,
      n,
      i,
      s
    ];
  }
  toHex() {
    const [e, r, n] = this._clamped().map(Bi);
    return `#${e}${r}${n}`;
  }
  toRgb() {
    const [e, r, n] = this._clamped();
    return `rgb(${e},${r},${n})`;
  }
  toString() {
    return this.toHex();
  }
  xyz() {
    const { _a: e, _b: r, _c: n } = this.rgb(), [i, s, o] = [
      e,
      r,
      n
    ].map((_) => _ / 255), a = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, u = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, h = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, c = (a * 0.4124 + u * 0.3576 + h * 0.1805) / 0.95047, l = (a * 0.2126 + u * 0.7152 + h * 0.0722) / 1, p = (a * 0.0193 + u * 0.1192 + h * 0.9505) / 1.08883, f = c > 8856e-6 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116, y = l > 8856e-6 ? Math.pow(l, 1 / 3) : 7.787 * l + 16 / 116, d = p > 8856e-6 ? Math.pow(p, 1 / 3) : 7.787 * p + 16 / 116;
    return new C(f, y, d, "xyz");
  }
  _clamped() {
    const { _a: e, _b: r, _c: n } = this.rgb(), { max: i, min: s, round: o } = Math, a = (u) => i(0, s(o(u), 255));
    return [
      e,
      r,
      n
    ].map(a);
  }
}, P = class Ir {
  constructor(...e) {
    this.init(...e);
  }
  clone() {
    return new Ir(this);
  }
  init(e, r) {
    const n = {
      x: 0,
      y: 0
    }, i = Array.isArray(e) ? {
      x: e[0],
      y: e[1]
    } : typeof e == "object" ? {
      x: e.x,
      y: e.y
    } : {
      x: e,
      y: r
    };
    return this.x = i.x == null ? n.x : i.x, this.y = i.y == null ? n.y : i.y, this;
  }
  toArray() {
    return [this.x, this.y];
  }
  transform(e) {
    return this.clone().transformO(e);
  }
  transformO(e) {
    x.isMatrixLike(e) || (e = new x(e));
    const { x: r, y: n } = this;
    return this.x = e.a * r + e.c * n + e.e, this.y = e.b * r + e.d * n + e.f, this;
  }
};
function Vi(t, e) {
  return new P(t, e).transformO(this.screenCTM().inverseO());
}
function vt(t, e, r) {
  return Math.abs(e - t) < 1e-6;
}
var x = class N {
  constructor(...e) {
    this.init(...e);
  }
  static formatTransforms(e) {
    const r = e.flip === "both" || e.flip === !0, n = e.flip && (r || e.flip === "x") ? -1 : 1, i = e.flip && (r || e.flip === "y") ? -1 : 1, s = e.skew && e.skew.length ? e.skew[0] : isFinite(e.skew) ? e.skew : isFinite(e.skewX) ? e.skewX : 0, o = e.skew && e.skew.length ? e.skew[1] : isFinite(e.skew) ? e.skew : isFinite(e.skewY) ? e.skewY : 0, a = e.scale && e.scale.length ? e.scale[0] * n : isFinite(e.scale) ? e.scale * n : isFinite(e.scaleX) ? e.scaleX * n : n, u = e.scale && e.scale.length ? e.scale[1] * i : isFinite(e.scale) ? e.scale * i : isFinite(e.scaleY) ? e.scaleY * i : i, h = e.shear || 0, c = e.rotate || e.theta || 0, l = new P(e.origin || e.around || e.ox || e.originX, e.oy || e.originY), p = l.x, f = l.y, y = new P(e.position ?? e.px ?? e.positionX ?? NaN, e.py ?? e.positionY ?? NaN), d = y.x, _ = y.y, E = new P(e.translate || e.tx || e.translateX, e.ty || e.translateY), S = E.x, I = E.y, k = new P(e.relative || e.rx || e.relativeX, e.ry || e.relativeY);
    return {
      scaleX: a,
      scaleY: u,
      skewX: s,
      skewY: o,
      shear: h,
      theta: c,
      rx: k.x,
      ry: k.y,
      tx: S,
      ty: I,
      ox: p,
      oy: f,
      px: d,
      py: _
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
  static matrixMultiply(e, r, n) {
    const i = e.a * r.a + e.c * r.b, s = e.b * r.a + e.d * r.b, o = e.a * r.c + e.c * r.d, a = e.b * r.c + e.d * r.d, u = e.e + e.a * r.e + e.c * r.f, h = e.f + e.b * r.e + e.d * r.f;
    return n.a = i, n.b = s, n.c = o, n.d = a, n.e = u, n.f = h, n;
  }
  around(e, r, n) {
    return this.clone().aroundO(e, r, n);
  }
  aroundO(e, r, n) {
    const i = e || 0, s = r || 0;
    return this.translateO(-i, -s).lmultiplyO(n).translateO(i, s);
  }
  clone() {
    return new N(this);
  }
  decompose(e = 0, r = 0) {
    const n = this.a, i = this.b, s = this.c, o = this.d, a = this.e, u = this.f, h = n * o - i * s, c = h > 0 ? 1 : -1, l = c * Math.sqrt(n * n + i * i), p = Math.atan2(c * i, c * n), f = 180 / Math.PI * p, y = (n * s + i * o) / h;
    return {
      scaleX: l,
      scaleY: s * l / (y * n - i) || o * l / (y * i + n),
      shear: y,
      rotate: f,
      translateX: a - e + e * n + r * s,
      translateY: u - r + e * i + r * o,
      originX: e,
      originY: r,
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
    const r = new N(e);
    return vt(this.a, r.a) && vt(this.b, r.b) && vt(this.c, r.c) && vt(this.d, r.d) && vt(this.e, r.e) && vt(this.f, r.f);
  }
  flip(e, r) {
    return this.clone().flipO(e, r);
  }
  flipO(e, r) {
    return e === "x" ? this.scaleO(-1, 1, r, 0) : e === "y" ? this.scaleO(1, -1, 0, r) : this.scaleO(-1, -1, e, r || e);
  }
  init(e) {
    const r = N.fromArray([
      1,
      0,
      0,
      1,
      0,
      0
    ]);
    return e = e instanceof K ? e.matrixify() : typeof e == "string" ? N.fromArray(e.split(nt).map(parseFloat)) : Array.isArray(e) ? N.fromArray(e) : typeof e == "object" && N.isMatrixLike(e) ? e : typeof e == "object" ? new N().transform(e) : arguments.length === 6 ? N.fromArray([].slice.call(arguments)) : r, this.a = e.a != null ? e.a : r.a, this.b = e.b != null ? e.b : r.b, this.c = e.c != null ? e.c : r.c, this.d = e.d != null ? e.d : r.d, this.e = e.e != null ? e.e : r.e, this.f = e.f != null ? e.f : r.f, this;
  }
  inverse() {
    return this.clone().inverseO();
  }
  inverseO() {
    const e = this.a, r = this.b, n = this.c, i = this.d, s = this.e, o = this.f, a = e * i - r * n;
    if (!a) throw new Error("Cannot invert " + this);
    const u = i / a, h = -r / a, c = -n / a, l = e / a, p = -(u * s + c * o), f = -(h * s + l * o);
    return this.a = u, this.b = h, this.c = c, this.d = l, this.e = p, this.f = f, this;
  }
  lmultiply(e) {
    return this.clone().lmultiplyO(e);
  }
  lmultiplyO(e) {
    const r = this, n = e instanceof N ? e : new N(e);
    return N.matrixMultiply(n, r, this);
  }
  multiply(e) {
    return this.clone().multiplyO(e);
  }
  multiplyO(e) {
    const r = this, n = e instanceof N ? e : new N(e);
    return N.matrixMultiply(r, n, this);
  }
  rotate(e, r, n) {
    return this.clone().rotateO(e, r, n);
  }
  rotateO(e, r = 0, n = 0) {
    e = oe(e);
    const i = Math.cos(e), s = Math.sin(e), { a: o, b: a, c: u, d: h, e: c, f: l } = this;
    return this.a = o * i - a * s, this.b = a * i + o * s, this.c = u * i - h * s, this.d = h * i + u * s, this.e = c * i - l * s + n * s - r * i + r, this.f = l * i + c * s - r * s - n * i + n, this;
  }
  scale() {
    return this.clone().scaleO(...arguments);
  }
  scaleO(e, r = e, n = 0, i = 0) {
    arguments.length === 3 && (i = n, n = r, r = e);
    const { a: s, b: o, c: a, d: u, e: h, f: c } = this;
    return this.a = s * e, this.b = o * r, this.c = a * e, this.d = u * r, this.e = h * e - n * e + n, this.f = c * r - i * r + i, this;
  }
  shear(e, r, n) {
    return this.clone().shearO(e, r, n);
  }
  shearO(e, r = 0, n = 0) {
    const { a: i, b: s, c: o, d: a, e: u, f: h } = this;
    return this.a = i + s * e, this.c = o + a * e, this.e = u + h * e - n * e, this;
  }
  skew() {
    return this.clone().skewO(...arguments);
  }
  skewO(e, r = e, n = 0, i = 0) {
    arguments.length === 3 && (i = n, n = r, r = e), e = oe(e), r = oe(r);
    const s = Math.tan(e), o = Math.tan(r), { a, b: u, c: h, d: c, e: l, f: p } = this;
    return this.a = a + u * s, this.b = u + a * o, this.c = h + c * s, this.d = c + h * o, this.e = l + p * s - i * s, this.f = p + l * o - n * o, this;
  }
  skewX(e, r, n) {
    return this.skew(e, 0, r, n);
  }
  skewY(e, r, n) {
    return this.skew(0, e, r, n);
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
    if (N.isMatrixLike(e)) return new N(e).multiplyO(this);
    const r = N.formatTransforms(e), n = this, { x: i, y: s } = new P(r.ox, r.oy).transform(n), o = new N().translateO(r.rx, r.ry).lmultiplyO(n).translateO(-i, -s).scaleO(r.scaleX, r.scaleY).skewO(r.skewX, r.skewY).shearO(r.shear).rotateO(r.theta).translateO(i, s);
    if (isFinite(r.px) || isFinite(r.py)) {
      const a = new P(i, s).transform(o), u = isFinite(r.px) ? r.px - a.x : 0, h = isFinite(r.py) ? r.py - a.y : 0;
      o.translateO(u, h);
    }
    return o.translateO(r.tx, r.ty), o;
  }
  translate(e, r) {
    return this.clone().translateO(e, r);
  }
  translateO(e, r) {
    return this.e += e || 0, this.f += r || 0, this;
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
function Yi() {
  return new x(this.node.getCTM());
}
function Gi() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const t = this.rect(1, 1), e = t.node.getScreenCTM();
      return t.remove(), new x(e);
    }
    return new x(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new x();
  }
}
b(x, "Matrix");
function tt() {
  if (!tt.nodes || tt.nodes.svg.node.ownerDocument !== w.document) {
    const t = z().size(2, 0);
    t.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), t.attr("focusable", "false"), t.attr("aria-hidden", "true"), tt.nodes = {
      svg: t,
      path: t.path().node
    };
  }
  return tt.nodes.svg.node.parentNode || tt.nodes.svg.addTo(w.document.body || w.document.documentElement), tt.nodes;
}
function kr(t) {
  return !t.width && !t.height && !t.x && !t.y;
}
function Wi(t) {
  return t === w.document || (w.document.documentElement.contains || function(e) {
    for (; e.parentNode; ) e = e.parentNode;
    return e === w.document;
  }).call(w.document.documentElement, t);
}
var H = class Wt {
  constructor(...e) {
    this.init(...e);
  }
  addOffset() {
    return this.x += w.window.pageXOffset, this.y += w.window.pageYOffset, new Wt(this);
  }
  init(e) {
    return e = typeof e == "string" ? e.split(nt).map(parseFloat) : Array.isArray(e) ? e : typeof e == "object" ? [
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
    return kr(this);
  }
  merge(e) {
    const r = Math.min(this.x, e.x), n = Math.min(this.y, e.y), i = Math.max(this.x + this.width, e.x + e.width) - r, s = Math.max(this.y + this.height, e.y + e.height) - n;
    return new Wt(r, n, i, s);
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
    e instanceof x || (e = new x(e));
    let r = 1 / 0, n = -1 / 0, i = 1 / 0, s = -1 / 0;
    return [
      new P(this.x, this.y),
      new P(this.x2, this.y),
      new P(this.x, this.y2),
      new P(this.x2, this.y2)
    ].forEach(function(o) {
      o = o.transform(e), r = Math.min(r, o.x), n = Math.max(n, o.x), i = Math.min(i, o.y), s = Math.max(s, o.y);
    }), new Wt(r, i, n - r, s - i);
  }
};
function Cr(t, e, r) {
  let n;
  try {
    if (n = e(t.node), kr(n) && !Wi(t.node)) throw new Error("Element not in the dom");
  } catch {
    n = r(t);
  }
  return n;
}
function Ui() {
  const r = Cr(this, (n) => n.getBBox(), (n) => {
    try {
      const i = n.clone().addTo(tt().svg).show(), s = i.node.getBBox();
      return i.remove(), s;
    } catch (i) {
      throw new Error(`Getting bbox of element "${n.node.nodeName}" is not possible: ${i.toString()}`);
    }
  });
  return new H(r);
}
function Xi(t) {
  const n = Cr(this, (s) => s.getBoundingClientRect(), (s) => {
    throw new Error(`Getting rbox of element "${s.node.nodeName}" is not possible`);
  }), i = new H(n);
  return t ? i.transform(t.screenCTM().inverseO()) : i.addOffset();
}
function Zi(t, e) {
  const r = this.bbox();
  return t > r.x && e > r.y && t < r.x + r.width && e < r.y + r.height;
}
g({ viewbox: {
  viewbox(t, e, r, n) {
    return t == null ? new H(this.attr("viewBox")) : this.attr("viewBox", new H(t, e, r, n));
  },
  zoom(t, e) {
    let { width: r, height: n } = this.attr(["width", "height"]);
    if ((!r && !n || typeof r == "string" || typeof n == "string") && (r = this.node.clientWidth, n = this.node.clientHeight), !r || !n) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const i = this.viewbox(), s = r / i.width, o = n / i.height, a = Math.min(s, o);
    if (t == null) return a;
    let u = a / t;
    u === 1 / 0 && (u = Number.MAX_SAFE_INTEGER / 100), e = e || new P(r / 2 / s + i.x, n / 2 / o + i.y);
    const h = new H(i).transform(new x({
      scale: u,
      origin: e
    }));
    return this.viewbox(h);
  }
} });
b(H, "Box");
var et = class extends Array {
  constructor(t = [], ...e) {
    if (super(t, ...e), typeof t == "number") return this;
    this.length = 0, this.push(...t);
  }
};
v([et], {
  each(t, ...e) {
    return typeof t == "function" ? this.map((r, n, i) => t.call(r, r, n, i)) : this.map((r) => r[t](...e));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const er = [
  "toArray",
  "constructor",
  "each"
];
et.extend = function(t) {
  t = t.reduce((e, r) => ((0, pt.default)(er).call(er, r) || r[0] === "_" || (r in Array.prototype && (e["$" + r] = Array.prototype[r]), e[r] = function(...n) {
    return this.each(r, ...n);
  }), e), {}), v([et], t);
};
function me(t) {
  let e = (t + "").trim();
  const r = e.match(/^url\((.*)\)$/i);
  if (r) {
    e = r[1].trim();
    const i = e[0];
    if (i === '"' || i === "'") {
      if (e[e.length - 1] !== i) return null;
      e = e.slice(1, -1);
    }
  }
  const n = e.match(Mi);
  return n ? n[1].slice(1) : null;
}
function Nr(t, e) {
  const r = `#${w.window.CSS.escape(e)}`;
  return t.nodeType === 1 && t.matches(r) ? t : t.querySelector(r);
}
function Qi(t, e) {
  const r = me(e);
  return r ? Nr(t.getRootNode(), r) : null;
}
function $t(t, e, r = `[${e}]`) {
  const n = t.getAttribute("id"), i = t.getRootNode();
  if (!n || Nr(i, n) !== t) return new et();
  const s = [];
  i.nodeType === 1 && i.matches(r) && me(i.getAttribute(e)) === n && s.push(L(i));
  for (const o of i.querySelectorAll(r)) me(o.getAttribute(e)) === n && s.push(L(o));
  return new et(s);
}
function Ki(t, e) {
  return new et(Pe((e || w.document).querySelectorAll(t), function(r) {
    return L(r);
  }));
}
function Ji(t) {
  return Ki(t, this.node);
}
function ts(t) {
  return L(this.node.querySelector(t));
}
let es = 0;
const ye = /* @__PURE__ */ new WeakMap(), ge = /* @__PURE__ */ new WeakMap(), _e = () => /* @__PURE__ */ Object.create(null);
function Le(t) {
  const e = t.getEventHolder();
  let r = ye.get(e);
  return r || (r = _e(), ye.set(e, r)), r;
}
function ze(t) {
  return t.getEventTarget();
}
function rs(t) {
  ye.delete(t.getEventHolder());
}
function ve(t, e, r, n, i) {
  const s = r.bind(n || t), o = i || !1, a = z(t), u = Le(a), h = ze(a);
  e = Array.isArray(e) ? e : e.split(nt);
  let c = ge.get(r);
  c || (c = ++es, ge.set(r, c)), e.forEach(function(l) {
    const p = l.split(".")[0], f = l.split(".")[1] || "*";
    u[p] = u[p] || _e(), u[p][f] = u[p][f] || _e(), u[p][f][c] = u[p][f][c] || [], u[p][f][c].push({
      listener: s,
      options: o
    }), h.addEventListener(p, s, o);
  });
}
function xt(t, e, r, n) {
  const i = z(t), s = Le(i), o = ze(i);
  typeof r == "function" && (r = ge.get(r), !r) || (e = Array.isArray(e) ? e : (e || "").split(nt), e.forEach(function(a) {
    const u = a && a.split(".")[0], h = a && a.split(".")[1];
    let c, l;
    if (r) {
      if (s[u] && s[u][h || "*"]) {
        const p = s[u][h || "*"][r];
        if (!p) return;
        p.forEach(function(f) {
          o.removeEventListener(u, f.listener, f.options ?? n ?? !1);
        }), delete s[u][h || "*"][r];
      }
    } else if (u && h) {
      if (s[u] && s[u][h]) {
        for (l in s[u][h]) xt(o, [u, h].join("."), l);
        delete s[u][h];
      }
    } else if (h)
      for (a in s) for (c in s[a]) h === c && xt(o, [a, h].join("."));
    else if (u) {
      if (s[u]) {
        for (c in s[u]) xt(o, [u, c].join("."));
        delete s[u];
      }
    } else {
      for (a in s) xt(o, a);
      rs(i);
    }
  }));
}
function ns(t, e, r, n) {
  const i = ze(t);
  return e instanceof w.window.Event || (e = new w.window.CustomEvent(e, {
    detail: r,
    cancelable: !0,
    ...n
  })), i.dispatchEvent(e), e;
}
var Bt = class extends je {
  addEventListener() {
  }
  dispatch(t, e, r) {
    return ns(this, t, e, r);
  }
  dispatchEvent(t) {
    const e = Le(this)[t.type];
    if (!e) return !0;
    for (const r in e) for (const n in e[r]) e[r][n].forEach(function(i) {
      i.listener(t);
    });
    return !t.defaultPrevented;
  }
  fire(t, e, r) {
    return this.dispatch(t, e, r), this;
  }
  getEventHolder() {
    return this;
  }
  getEventTarget() {
    return this;
  }
  off(t, e, r) {
    return xt(this, t, e, r), this;
  }
  on(t, e, r, n) {
    return ve(this, t, e, r, n), this;
  }
  removeEventListener() {
  }
};
b(Bt, "EventTarget");
function rr() {
}
const Et = {
  duration: 400,
  ease: ">",
  delay: 0
}, is = {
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
var bt = class extends Array {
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
    return t instanceof Array ? t : t.trim().split(nt).map(parseFloat);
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
}, M = class G {
  constructor(...e) {
    this.init(...e);
  }
  convert(e) {
    return new G(this.value, e);
  }
  divide(e) {
    return e = new G(e), new G(this / e, this.unit || e.unit);
  }
  init(e, r) {
    return r = Array.isArray(e) ? e[1] : r, e = Array.isArray(e) ? e[0] : e, this.value = 0, this.unit = r || "", typeof e == "number" ? this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37 : typeof e == "string" ? (r = e.match(Er), r && (this.value = parseFloat(r[1]), r[5] === "%" ? this.value /= 100 : r[5] === "s" && (this.value *= 1e3), this.unit = r[5])) : e instanceof G && (this.value = e.valueOf(), this.unit = e.unit), this;
  }
  minus(e) {
    return e = new G(e), new G(this - e, this.unit || e.unit);
  }
  plus(e) {
    return e = new G(e), new G(this + e, this.unit || e.unit);
  }
  times(e) {
    return e = new G(e), new G(this * e, this.unit || e.unit);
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
const ss = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), Pr = [];
function os(t) {
  Pr.push(t);
}
function as(t, e, r) {
  if (t == null) {
    t = {}, e = this.node.attributes;
    for (const n of e) t[n.nodeName] = tr.test(n.nodeValue) ? parseFloat(n.nodeValue) : n.nodeValue;
    return t;
  } else {
    if (t instanceof Array) return t.reduce((n, i) => (n[i] = this.attr(i), n), {});
    if (typeof t == "object" && t.constructor === Object) for (e in t) this.attr(e, t[e]);
    else if (e === null) this.node.removeAttribute(t);
    else {
      if (e == null)
        return e = this.node.getAttribute(t), e == null ? is[t] : tr.test(e) ? parseFloat(e) : e;
      e = Pr.reduce((n, i) => i(t, n, this), e), typeof e == "number" ? e = new M(e) : ss.has(t) && Z.isColor(e) ? e = new Z(e) : e.constructor === Array && (e = new bt(e)), t === "leading" ? this.leading && this.leading(e) : typeof r == "string" ? this.node.setAttributeNS(r, t, e.toString()) : this.node.setAttribute(t, e.toString()), this.rebuild && (t === "font-size" || t === "x") && this.rebuild();
    }
  }
  return this;
}
var Mt = class Rr extends Bt {
  constructor(e, r) {
    super(), this.node = e, this.type = e.nodeName, r && e !== r && this.attr(r);
  }
  add(e, r) {
    return e = z(e), e.removeNamespace && this.node instanceof w.window.SVGElement && e.removeNamespace(), r == null ? this.node.appendChild(e.node) : e.node !== this.node.childNodes[r] && this.node.insertBefore(e.node, this.node.childNodes[r]), this;
  }
  addTo(e, r) {
    return z(e).put(this, r);
  }
  children() {
    return new et(Pe(this.node.children, function(e) {
      return L(e);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(e = !0, r = !0) {
    this.writeDataToDom();
    let n = this.node.cloneNode(e);
    return r && (n = Ar(n)), new this.constructor(n);
  }
  each(e, r) {
    const n = this.children();
    let i, s;
    for (i = 0, s = n.length; i < s; i++)
      e.apply(n[i], [i, n]), r && n[i].each(e, r);
    return this;
  }
  element(e, r) {
    return this.put(new Rr(Nt(e), r));
  }
  first() {
    return L(this.node.firstChild);
  }
  get(e) {
    return L(this.node.childNodes[e]);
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
  html(e, r) {
    return this.xml(e, r, si);
  }
  id(e) {
    return typeof e > "u" && !this.node.id && (this.node.id = Or(this.type)), this.attr("id", e);
  }
  index(e) {
    return [].slice.call(this.node.childNodes).indexOf(e.node);
  }
  last() {
    return L(this.node.lastChild);
  }
  matches(e) {
    const r = this.node, n = r.matches || r.matchesSelector || r.msMatchesSelector || r.mozMatchesSelector || r.webkitMatchesSelector || r.oMatchesSelector || null;
    return n && n.call(r, e);
  }
  parent(e) {
    let r = this;
    if (!r.node.parentNode) return null;
    if (r = L(r.node.parentNode), !e) return r;
    do
      if (typeof e == "string" ? r.matches(e) : r instanceof e) return r;
    while (r = L(r.node.parentNode));
    return r;
  }
  put(e, r) {
    return e = z(e), this.add(e, r), e;
  }
  putIn(e, r) {
    return z(e).add(this, r);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(e) {
    return this.node.removeChild(e.node), this;
  }
  replace(e) {
    return e = z(e), this.node.parentNode && this.node.parentNode.replaceChild(e.node, this.node), e;
  }
  round(e = 2, r = null) {
    const n = 10 ** e, i = this.attr(r);
    for (const s in i) typeof i[s] == "number" && (i[s] = Math.round(i[s] * n) / n);
    return this.attr(i), this;
  }
  svg(e, r) {
    return this.xml(e, r, Re);
  }
  toString() {
    return this.id();
  }
  words(e) {
    return this.node.textContent = e, this;
  }
  wrap(e) {
    const r = this.parent();
    if (!r) return this.addTo(e);
    const n = r.index(this);
    return r.put(e, n).put(this);
  }
  writeDataToDom() {
    return this.each(function() {
      this.writeDataToDom();
    }), this;
  }
  xml(e, r, n) {
    if (typeof e == "boolean" && (n = r, r = e, e = null), e == null || typeof e == "function") {
      r = r ?? !0, this.writeDataToDom();
      let a = this;
      if (e != null) {
        if (a = L(a.node.cloneNode(!0)), r) {
          const u = e(a);
          if (a = u || a, u === !1) return "";
        }
        a.each(function() {
          const u = e(this), h = u || this;
          u === !1 ? this.remove() : u && this !== h && this.replace(h);
        }, !0);
      }
      return r ? a.node.outerHTML : a.node.innerHTML;
    }
    r = r ?? !1;
    const i = Nt("wrapper", n), s = w.document.createDocumentFragment();
    i.innerHTML = e;
    for (let a = i.children.length; a--; ) s.appendChild(i.firstElementChild);
    const o = this.parent();
    return r ? this.replace(s) && o : this.add(s);
  }
};
v(Mt, {
  attr: as,
  find: Ji,
  findOne: ts
});
b(Mt, "Dom");
var K = class extends Mt {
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
    return this.x(new M(t).plus(this.x()));
  }
  dy(t = 0) {
    return this.y(new M(t).plus(this.y()));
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
    const e = typeof t == "string", r = this.root(), n = r && r.node;
    e || (t = t && z(t).node);
    const i = new et();
    let s = this;
    for (; (s = s.parent()) && s.node !== w.document && s.node.nodeName !== "#document-fragment" && (i.push(s), !(!e && s.node === t || e && s.matches(t))); )
      if (n && s.node === n) return null;
    return i;
  }
  reference(t) {
    if (t = this.attr(t), !t) return null;
    const e = Qi(this.node, t);
    return e ? z(e) : null;
  }
  root() {
    const t = this.parent(ai(qe));
    return t && t.root();
  }
  setData(t) {
    return this.dom = t, this;
  }
  size(t, e) {
    const r = yt(this, t, e);
    return this.width(new M(r.width)).height(new M(r.height));
  }
  width(t) {
    return this.attr("width", t);
  }
  writeDataToDom(t) {
    return ii(this, this.dom, t), super.writeDataToDom();
  }
  x(t) {
    return this.attr("x", t);
  }
  y(t) {
    return this.attr("y", t);
  }
};
v(K, {
  bbox: Ui,
  rbox: Xi,
  inside: Zi,
  point: Vi,
  ctm: Yi,
  screenCTM: Gi
});
b(K, "Element");
const At = {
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
  let r;
  e[t] = function(n) {
    if (typeof n > "u") return this.attr(t);
    if (typeof n == "string" || n instanceof Z || Z.isRgb(n) || n instanceof K) this.attr(t, n);
    else for (r = At[t].length - 1; r >= 0; r--) n[At[t][r]] != null && this.attr(At.prefix(t, At[t][r]), n[At[t][r]]);
    return this;
  }, g(["Element", "Runner"], e);
});
g(["Element", "Runner"], {
  matrix: function(t, e, r, n, i, s) {
    return t == null ? new x(this) : this.attr("transform", new x(t, e, r, n, i, s));
  },
  rotate: function(t, e, r) {
    return this.transform({
      rotate: t,
      ox: e,
      oy: r
    }, !0);
  },
  skew: function(t, e, r, n) {
    return arguments.length === 1 || arguments.length === 3 ? this.transform({
      skew: t,
      ox: e,
      oy: r
    }, !0) : this.transform({
      skew: [t, e],
      ox: r,
      oy: n
    }, !0);
  },
  shear: function(t, e, r) {
    return this.transform({
      shear: t,
      ox: e,
      oy: r
    }, !0);
  },
  scale: function(t, e, r, n) {
    return arguments.length === 1 || arguments.length === 3 ? this.transform({
      scale: t,
      ox: e,
      oy: r
    }, !0) : this.transform({
      scale: [t, e],
      ox: r,
      oy: n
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
g("radius", { radius: function(t, e = t) {
  return (this._element || this).type === "radialGradient" ? this.attr("r", new M(t)) : this.rx(t).ry(e);
} });
g("Path", {
  length: function() {
    return this.node.getTotalLength();
  },
  pointAt: function(t) {
    return new P(this.node.getPointAtLength(t));
  }
});
g(["Element", "Runner"], { font: function(t, e) {
  if (typeof t == "object") {
    for (e in t) this.font(e, t[e]);
    return this;
  }
  return t === "leading" ? this.leading(e) : t === "anchor" ? this.attr("text-anchor", e) : t === "size" || t === "family" || t === "weight" || t === "stretch" || t === "variant" || t === "style" ? this.attr("font-" + t, e) : this.attr(t, e);
} });
g("Element", [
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
  const r = function(n) {
    return n === null ? this.off(e) : this.on(e, n), this;
  };
  return t[e] = r, t;
}, {}));
function us() {
  return this.attr("transform", null);
}
function hs() {
  return (this.attr("transform") || "").split(Ti).slice(0, -1).map(function(t) {
    const e = t.trim().split("(");
    return [e[0].trim(), e[1].split(nt).map(function(r) {
      return parseFloat(r);
    })];
  }).reverse().reduce(function(t, e) {
    return e[0] === "matrix" ? t.lmultiply(x.fromArray(e[1])) : t[e[0]].apply(t, e[1]);
  }, new x());
}
function cs(t, e) {
  if (this === t) return this;
  if (de(this.node)) return this.addTo(t, e);
  const r = this.screenCTM(), n = t.screenCTM().inverse();
  return this.addTo(t, e).untransform().transform(n.multiply(r)), this;
}
function ls(t) {
  return this.toParent(this.root(), t);
}
function fs(t, e) {
  if (t == null || typeof t == "string") {
    const n = new x(this).decompose();
    return t == null ? n : n[t];
  }
  x.isMatrixLike(t) || (t = {
    ...t,
    origin: pe(t, this)
  });
  const r = new x(e === !0 ? this : e || !1).transform(t);
  return this.attr("transform", r);
}
g("Element", {
  untransform: us,
  matrixify: hs,
  toParent: cs,
  toRoot: ls,
  transform: fs
});
var Y = class jr extends K {
  flatten() {
    return this.each(function() {
      if (this instanceof jr) return this.flatten().ungroup();
    }), this;
  }
  ungroup(e = this.parent(), r = e.index(this)) {
    return r = r === -1 ? e.children().length : r, this.each(function(n, i) {
      return i[i.length - n - 1].toParent(e, r);
    }), this.remove();
  }
};
b(Y, "Container");
var $e = class extends Y {
  constructor(t, e = t) {
    super(A("defs", t), e);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
b($e, "Defs");
var V = class extends K {
};
b(V, "Shape");
var ps = /* @__PURE__ */ Tt({
  cx: () => Lr,
  cy: () => zr,
  height: () => Br,
  rx: () => Be,
  ry: () => Fe,
  width: () => $r,
  x: () => qr,
  y: () => Dr
});
function Be(t) {
  return this.attr("rx", t);
}
function Fe(t) {
  return this.attr("ry", t);
}
function qr(t) {
  return t == null ? this.cx() - this.rx() : this.cx(t + this.rx());
}
function Dr(t) {
  return t == null ? this.cy() - this.ry() : this.cy(t + this.ry());
}
function Lr(t) {
  return this.attr("cx", t);
}
function zr(t) {
  return this.attr("cy", t);
}
function $r(t) {
  return t == null ? this.rx() * 2 : this.rx(new M(t).divide(2));
}
function Br(t) {
  return t == null ? this.ry() * 2 : this.ry(new M(t).divide(2));
}
var re = class extends V {
  constructor(t, e = t) {
    super(A("ellipse", t), e);
  }
  size(t, e) {
    const r = yt(this, t, e);
    return this.rx(new M(r.width).divide(2)).ry(new M(r.height).divide(2));
  }
};
v(re, ps);
g("Container", { ellipse: O(function(t = 0, e = t) {
  return this.put(new re()).size(t, e).move(0, 0);
}) });
b(re, "Ellipse");
var Fr = class extends Mt {
  constructor(t = w.document.createDocumentFragment()) {
    super(t);
  }
  xml(t, e, r) {
    if (typeof t == "boolean" && (r = e, e = t, t = null), t == null || typeof t == "function") {
      const n = new Mt(Nt("wrapper", r));
      return n.add(this.node.cloneNode(!0)), n.xml(!1, r);
    }
    return super.xml(t, !1, r);
  }
};
b(Fr, "Fragment");
var ds = /* @__PURE__ */ Tt({
  from: () => Hr,
  to: () => Vr
});
function Hr(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new M(t),
    fy: new M(e)
  }) : this.attr({
    x1: new M(t),
    y1: new M(e)
  });
}
function Vr(t, e) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new M(t),
    cy: new M(e)
  }) : this.attr({
    x2: new M(t),
    y2: new M(e)
  });
}
var Ft = class extends Y {
  constructor(t, e) {
    super(A(t + "Gradient", typeof t == "string" ? null : t), e);
  }
  attr(t, e, r) {
    return t === "transform" && (t = "gradientTransform"), super.attr(t, e, r);
  }
  bbox() {
    return new H();
  }
  targets() {
    return $t(this.node, "fill");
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
v(Ft, ds);
g({
  Container: { gradient(...t) {
    return this.defs().gradient(...t);
  } },
  Defs: { gradient: O(function(t, e) {
    return this.put(new Ft(t)).update(e);
  }) }
});
b(Ft, "Gradient");
var Pt = class extends Y {
  constructor(t, e = t) {
    super(A("pattern", t), e);
  }
  attr(t, e, r) {
    return t === "transform" && (t = "patternTransform"), super.attr(t, e, r);
  }
  bbox() {
    return new H();
  }
  targets() {
    return $t(this.node, "fill");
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
g({
  Container: { pattern(...t) {
    return this.defs().pattern(...t);
  } },
  Defs: { pattern: O(function(t, e, r) {
    return this.put(new Pt()).update(r).attr({
      x: 0,
      y: 0,
      width: t,
      height: e,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
b(Pt, "Pattern");
var ne = class extends V {
  constructor(t, e = t) {
    super(A("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const r = new w.window.Image();
    return ve(r, "load", function(n) {
      const i = this.parent(Pt);
      this.width() === 0 && this.height() === 0 && this.size(r.width, r.height), i instanceof Pt && i.width() === 0 && i.height() === 0 && i.size(this.width(), this.height()), typeof e == "function" && e.call(this, n);
    }, this), ve(r, "load error", function() {
      xt(r);
    }), this.attr("href", r.src = t, zt);
  }
};
os(function(t, e, r) {
  return (t === "fill" || t === "stroke") && Oi.test(e) && (e = r.root().defs().image(e)), e instanceof ne && (e = r.root().defs().pattern(0, 0, (n) => {
    n.add(e);
  })), e;
});
g({ Container: { image: O(function(t, e) {
  return this.put(new ne()).size(0, 0).load(t, e);
}) } });
b(ne, "Image");
var at = class extends bt {
  bbox() {
    let t = -1 / 0, e = -1 / 0, r = 1 / 0, n = 1 / 0;
    return this.forEach(function(i) {
      t = Math.max(i[0], t), e = Math.max(i[1], e), r = Math.min(i[0], r), n = Math.min(i[1], n);
    }), new H(r, n, t - r, e - n);
  }
  move(t, e) {
    const r = this.bbox();
    if (t -= r.x, e -= r.y, !isNaN(t) && !isNaN(e)) for (let n = this.length - 1; n >= 0; n--) this[n] = [this[n][0] + t, this[n][1] + e];
    return this;
  }
  parse(t = [0, 0]) {
    const e = [];
    t instanceof Array ? t = Array.prototype.concat.apply([], t) : t = t.trim().split(nt).map(parseFloat), t.length % 2 !== 0 && t.pop();
    for (let r = 0, n = t.length; r < n; r = r + 2) e.push([t[r], t[r + 1]]);
    return e;
  }
  size(t, e) {
    let r;
    const n = this.bbox();
    for (r = this.length - 1; r >= 0; r--)
      n.width && (this[r][0] = (this[r][0] - n.x) * t / n.width + n.x), n.height && (this[r][1] = (this[r][1] - n.y) * e / n.height + n.y);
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
    for (let e = 0, r = this.length; e < r; e++) t.push(this[e].join(","));
    return t.join(" ");
  }
  transform(t) {
    return this.clone().transformO(t);
  }
  transformO(t) {
    x.isMatrixLike(t) || (t = new x(t));
    for (let e = this.length; e--; ) {
      const [r, n] = this[e];
      this[e][0] = t.a * r + t.c * n + t.e, this[e][1] = t.b * r + t.d * n + t.f;
    }
    return this;
  }
}, He = /* @__PURE__ */ Tt({
  MorphArray: () => ms,
  height: () => vs,
  width: () => _s,
  x: () => ys,
  y: () => gs
});
const ms = at;
function ys(t) {
  return t == null ? this.bbox().x : this.move(t, this.bbox().y);
}
function gs(t) {
  return t == null ? this.bbox().y : this.move(this.bbox().x, t);
}
function _s(t) {
  const e = this.bbox();
  return t == null ? e.width : this.size(t, e.height);
}
function vs(t) {
  const e = this.bbox();
  return t == null ? e.height : this.size(e.width, t);
}
var Rt = class extends V {
  constructor(t, e = t) {
    super(A("line", t), e);
  }
  array() {
    return new at([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
  }
  move(t, e) {
    return this.attr(this.array().move(t, e).toLine());
  }
  plot(t, e, r, n) {
    return t == null ? this.array() : (typeof e < "u" ? t = {
      x1: t,
      y1: e,
      x2: r,
      y2: n
    } : t = new at(t).toLine(), this.attr(t));
  }
  size(t, e) {
    const r = yt(this, t, e);
    return this.attr(this.array().size(r.width, r.height).toLine());
  }
};
v(Rt, He);
g({ Container: { line: O(function(...t) {
  return Rt.prototype.plot.apply(this.put(new Rt()), t[0] != null ? t : [
    0,
    0,
    0,
    0
  ]);
}) } });
b(Rt, "Line");
var Qt = class extends Y {
  constructor(t, e = t) {
    super(A("marker", t), e);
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
g({
  Container: { marker(...t) {
    return this.defs().marker(...t);
  } },
  Defs: { marker: O(function(t, e, r) {
    return this.put(new Qt()).size(t, e).ref(t / 2, e / 2).viewbox(0, 0, t, e).attr("orient", "auto").update(r);
  }) },
  marker: { marker(t, e, r, n) {
    let i = ["marker"];
    return t !== "all" && i.push(t), i = i.join("-"), t = arguments[1] instanceof Qt ? arguments[1] : this.defs().marker(e, r, n), this.attr(i, t);
  } }
});
b(Qt, "Marker");
function wt(t, e) {
  return function(r) {
    return r == null ? this[t] : (this[t] = r, e && e.call(this), this);
  };
}
const xs = {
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
  bezier: function(t, e, r, n) {
    return function(i) {
      return i < 0 ? t > 0 ? e / t * i : r > 0 ? n / r * i : 0 : i > 1 ? r < 1 ? (1 - n) / (1 - r) * i + (n - r) / (1 - r) : t < 1 ? (1 - e) / (1 - t) * i + (e - t) / (1 - t) : 1 : 3 * i * (1 - i) ** 2 * e + 3 * i ** 2 * (1 - i) * n + i ** 3;
    };
  },
  steps: function(t, e = "end") {
    e = e.split("-").reverse()[0];
    let r = t;
    return e === "none" ? --r : e === "both" && ++r, (n, i = !1) => {
      let s = Math.floor(n * t);
      const o = n * s % 1 === 0;
      return (e === "start" || e === "both") && ++s, i && o && --s, n >= 0 && s < 0 && (s = 0), n <= 1 && s > r && (s = r), s / r;
    };
  }
};
var Ve = class {
  done() {
    return !1;
  }
}, xe = class extends Ve {
  constructor(t = Et.ease) {
    super(), this.ease = xs[t] || t;
  }
  step(t, e, r) {
    return typeof t != "number" ? r < 1 ? t : e : t + (e - t) * this.ease(r);
  }
}, Kt = class extends Ve {
  constructor(t) {
    super(), this.stepper = t;
  }
  done(t) {
    return t.done;
  }
  step(t, e, r, n) {
    return this.stepper(t, e, r, n);
  }
};
function nr() {
  const t = (this._duration || 500) / 1e3, e = this._overshoot || 0, r = 1e-10, n = Math.PI, i = Math.log(e / 100 + r), s = -i / Math.sqrt(n * n + i * i), o = 3.9 / (s * t);
  this.d = 2 * s * o, this.k = o * o;
}
var ws = class extends Kt {
  constructor(t = 500, e = 0) {
    super(), this.duration(t).overshoot(e);
  }
  step(t, e, r, n) {
    if (typeof t == "string") return t;
    if (n.done = r === 1 / 0, r === 1 / 0) return e;
    if (r === 0) return t;
    r > 100 && (r = 16), r /= 1e3;
    const i = n.velocity || 0, s = -this.d * i - this.k * (t - e), o = t + i * r + s * r * r / 2;
    return n.velocity = i + s * r, n.done = Math.abs(e - o) + Math.abs(i) < 2e-3, n.done ? e : o;
  }
};
v(ws, {
  duration: wt("_duration", nr),
  overshoot: wt("_overshoot", nr)
});
var bs = class extends Kt {
  constructor(t = 0.1, e = 0.01, r = 0, n = 1e3) {
    super(), this.p(t).i(e).d(r).windup(n);
  }
  step(t, e, r, n) {
    if (typeof t == "string") return t;
    if (n.done = r === 1 / 0, r === 1 / 0) return e;
    if (r === 0) return t;
    const i = e - t;
    let s = (n.integral || 0) + i * r;
    const o = (i - (n.error || 0)) / r, a = this._windup;
    return a !== !1 && (s = Math.max(-a, Math.min(s, a))), n.error = i, n.integral = s, n.done = Math.abs(i) < 1e-3, n.done ? e : t + (this.P * i + this.I * s + this.D * o);
  }
};
v(bs, {
  windup: wt("_windup"),
  p: wt("P"),
  i: wt("I"),
  d: wt("D")
});
const Ms = {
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
}, we = {
  M: function(t, e, r) {
    return e.x = r.x = t[0], e.y = r.y = t[1], [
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
  Z: function(t, e, r) {
    return e.x = r.x, e.y = r.y, ["Z"];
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
}, ce = "mlhvqtcsaz".split("");
for (let t = 0, e = ce.length; t < e; ++t) we[ce[t]] = /* @__PURE__ */ function(r) {
  return function(n, i, s) {
    if (r === "H") n[0] = n[0] + i.x;
    else if (r === "V") n[0] = n[0] + i.y;
    else if (r === "A")
      n[5] = n[5] + i.x, n[6] = n[6] + i.y;
    else for (let o = 0, a = n.length; o < a; ++o) n[o] = n[o] + (o % 2 ? i.y : i.x);
    return we[r](n, i, s);
  };
}(ce[t].toUpperCase());
function Ts(t) {
  return we[t.segment[0]](t.segment.slice(1), t.p, t.p0);
}
function be(t) {
  return t.segment.length && t.segment.length - 1 === Ms[t.segment[0].toUpperCase()];
}
function Ss(t, e) {
  t.inNumber && ft(t, !1);
  const r = De.test(e);
  if (r) t.segment = [e];
  else {
    const n = t.lastCommand, i = n.toLowerCase();
    t.segment = [i === "m" ? n === i ? "l" : "L" : n];
  }
  return t.inSegment = !0, t.lastCommand = t.segment[0], r;
}
function ft(t, e) {
  if (!t.inNumber) throw new Error("Parser Error");
  t.number && t.segment.push(parseFloat(t.number)), t.inNumber = e, t.number = "", t.pointSeen = !1, t.hasExponent = !1, be(t) && Me(t);
}
function Me(t) {
  t.inSegment = !1, t.absolute && (t.segment = Ts(t)), t.segments.push(t.segment);
}
function Os(t) {
  if (!t.segment.length) return !1;
  const e = t.segment[0].toUpperCase() === "A", r = t.segment.length;
  return e && (r === 4 || r === 5);
}
function As(t) {
  return t.lastToken.toUpperCase() === "E";
}
const Es = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function Is(t, e = !0) {
  let r = 0, n = "";
  const i = {
    segment: [],
    inNumber: !1,
    number: "",
    lastToken: "",
    inSegment: !1,
    segments: [],
    pointSeen: !1,
    hasExponent: !1,
    absolute: e,
    p0: new P(),
    p: new P()
  };
  for (; i.lastToken = n, n = t.charAt(r++); )
    if (!(!i.inSegment && Ss(i, n))) {
      if (n === ".") {
        if (i.pointSeen || i.hasExponent) {
          ft(i, !1), --r;
          continue;
        }
        i.inNumber = !0, i.pointSeen = !0, i.number += n;
        continue;
      }
      if (!isNaN(parseInt(n))) {
        if (i.number === "0" || Os(i)) {
          i.inNumber = !0, i.number = n, ft(i, !0);
          continue;
        }
        i.inNumber = !0, i.number += n;
        continue;
      }
      if (Es.has(n)) {
        i.inNumber && ft(i, !1);
        continue;
      }
      if (n === "-" || n === "+") {
        if (i.inNumber && !As(i)) {
          ft(i, !1), --r;
          continue;
        }
        i.number += n, i.inNumber = !0;
        continue;
      }
      if (n.toUpperCase() === "E") {
        i.number += n, i.hasExponent = !0;
        continue;
      }
      if (De.test(n)) {
        if (i.inNumber) ft(i, !1);
        else if (be(i)) Me(i);
        else throw new Error("parser Error");
        --r;
      }
    }
  return i.inNumber && ft(i, !1), i.inSegment && be(i) && Me(i), i.segments;
}
function ks(t) {
  let e = "";
  for (let r = 0, n = t.length; r < n; r++)
    e += t[r][0], t[r][1] != null && (e += t[r][1], t[r][2] != null && (e += " ", e += t[r][2], t[r][3] != null && (e += " ", e += t[r][3], e += " ", e += t[r][4], t[r][5] != null && (e += " ", e += t[r][5], e += " ", e += t[r][6], t[r][7] != null && (e += " ", e += t[r][7])))));
  return e + " ";
}
var ut = class extends bt {
  bbox() {
    return tt().path.setAttribute("d", this.toString()), new H(tt.nodes.path.getBBox());
  }
  move(t, e) {
    const r = this.bbox();
    if (t -= r.x, e -= r.y, !isNaN(t) && !isNaN(e)) for (let n, i = this.length - 1; i >= 0; i--)
      n = this[i][0], n === "M" || n === "L" || n === "T" ? (this[i][1] += t, this[i][2] += e) : n === "H" ? this[i][1] += t : n === "V" ? this[i][1] += e : n === "C" || n === "S" || n === "Q" ? (this[i][1] += t, this[i][2] += e, this[i][3] += t, this[i][4] += e, n === "C" && (this[i][5] += t, this[i][6] += e)) : n === "A" && (this[i][6] += t, this[i][7] += e);
    return this;
  }
  parse(t = "M0 0") {
    return Array.isArray(t) && (t = Array.prototype.concat.apply([], t).toString()), Is(t);
  }
  size(t, e) {
    const r = this.bbox();
    let n, i;
    for (r.width = r.width === 0 ? 1 : r.width, r.height = r.height === 0 ? 1 : r.height, n = this.length - 1; n >= 0; n--)
      i = this[n][0], i === "M" || i === "L" || i === "T" ? (this[n][1] = (this[n][1] - r.x) * t / r.width + r.x, this[n][2] = (this[n][2] - r.y) * e / r.height + r.y) : i === "H" ? this[n][1] = (this[n][1] - r.x) * t / r.width + r.x : i === "V" ? this[n][1] = (this[n][1] - r.y) * e / r.height + r.y : i === "C" || i === "S" || i === "Q" ? (this[n][1] = (this[n][1] - r.x) * t / r.width + r.x, this[n][2] = (this[n][2] - r.y) * e / r.height + r.y, this[n][3] = (this[n][3] - r.x) * t / r.width + r.x, this[n][4] = (this[n][4] - r.y) * e / r.height + r.y, i === "C" && (this[n][5] = (this[n][5] - r.x) * t / r.width + r.x, this[n][6] = (this[n][6] - r.y) * e / r.height + r.y)) : i === "A" && (this[n][1] = this[n][1] * t / r.width, this[n][2] = this[n][2] * e / r.height, this[n][6] = (this[n][6] - r.x) * t / r.width + r.x, this[n][7] = (this[n][7] - r.y) * e / r.height + r.y);
    return this;
  }
  toString() {
    return ks(this);
  }
};
const Yr = (t) => {
  const e = typeof t;
  return e === "number" ? M : e === "string" ? Z.isColor(t) ? Z : nt.test(t) ? De.test(t) ? ut : bt : Er.test(t) ? M : Te : Ye.indexOf(t.constructor) > -1 ? t.constructor : Array.isArray(t) ? bt : e === "object" ? jt : Te;
};
var ot = class {
  constructor(t) {
    this._stepper = t || new xe("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
    this._type || this.type(Yr(t));
    let e = new this._type(t);
    return this._type === Z && (e = this._to ? e[this._to[4]]() : this._from ? e[this._from[4]]() : e), this._type === jt && (e = this._to ? e.align(this._to) : this._from ? e.align(this._from) : e), e = e.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(e.length)).map(Object).map(function(r) {
      return r.done = !0, r;
    }), e;
  }
}, Te = class {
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
}, kt = class Gr {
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
    }), Object.assign(this, Gr.defaults, e), this;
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
kt.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const Cs = (t, e) => t[0] < e[0] ? -1 : t[0] > e[0] ? 1 : 0;
var jt = class {
  constructor(...t) {
    this.init(...t);
  }
  align(t) {
    const e = this.values;
    for (let r = 0, n = e.length; r < n; ++r) {
      if (e[r + 1] === t[r + 1]) {
        if (e[r + 1] === Z && t[r + 7] !== e[r + 7]) {
          const o = t[r + 7], a = new Z(this.values.splice(r + 3, 5))[o]().toArray();
          this.values.splice(r + 3, 0, ...a);
        }
        r += e[r + 2] + 2;
        continue;
      }
      if (!t[r + 1]) return this;
      const i = new t[r + 1]().toArray(), s = e[r + 2] + 3;
      e.splice(r, s, t[r], t[r + 1], t[r + 2], ...i), r += e[r + 2] + 2;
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
    for (const r in t) {
      const n = Yr(t[r]), i = new n(t[r]).toArray();
      e.push([
        r,
        n,
        i.length,
        ...i
      ]);
    }
    return e.sort(Cs), this.values = e.reduce((r, n) => r.concat(n), []), this;
  }
  toArray() {
    return this.values;
  }
  valueOf() {
    const t = {}, e = this.values;
    for (; e.length; ) {
      const r = e.shift(), n = e.shift(), i = e.shift();
      t[r] = new n(e.splice(0, i));
    }
    return t;
  }
};
const Ye = [
  Te,
  kt,
  jt
];
function Ns(t = []) {
  Ye.push(...[].concat(t));
}
function Ps() {
  v(Ye, {
    to(t) {
      return new ot().type(this.constructor).from(this.toArray()).to(t);
    },
    fromArray(t) {
      return this.init(t), this;
    },
    toConsumable() {
      return this.toArray();
    },
    morph(t, e, r, n, i) {
      const s = function(o, a) {
        return n.step(o, e[a], r, i[a], i);
      };
      return this.fromArray(t.map(s));
    }
  });
}
var St = class extends V {
  constructor(t, e = t) {
    super(A("path", t), e);
  }
  array() {
    return this._array || (this._array = new ut(this.attr("d")));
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
    return t == null ? this.array() : this.clear().attr("d", typeof t == "string" ? t : this._array = new ut(t));
  }
  size(t, e) {
    const r = yt(this, t, e);
    return this.attr("d", this.array().size(r.width, r.height));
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
St.prototype.MorphArray = ut;
g({ Container: { path: O(function(t) {
  return this.put(new St()).plot(t || new ut());
}) } });
b(St, "Path");
var Wr = /* @__PURE__ */ Tt({
  array: () => Rs,
  clear: () => js,
  move: () => qs,
  plot: () => Ds,
  size: () => Ls
});
function Rs() {
  return this._array || (this._array = new at(this.attr("points")));
}
function js() {
  return delete this._array, this;
}
function qs(t, e) {
  return this.attr("points", this.array().move(t, e));
}
function Ds(t) {
  return t == null ? this.array() : this.clear().attr("points", typeof t == "string" ? t : this._array = new at(t));
}
function Ls(t, e) {
  const r = yt(this, t, e);
  return this.attr("points", this.array().size(r.width, r.height));
}
var Ht = class extends V {
  constructor(t, e = t) {
    super(A("polygon", t), e);
  }
};
g({ Container: { polygon: O(function(t) {
  return this.put(new Ht()).plot(t || new at());
}) } });
v(Ht, He);
v(Ht, Wr);
b(Ht, "Polygon");
var Vt = class extends V {
  constructor(t, e = t) {
    super(A("polyline", t), e);
  }
};
g({ Container: { polyline: O(function(t) {
  return this.put(new Vt()).plot(t || new at());
}) } });
v(Vt, He);
v(Vt, Wr);
b(Vt, "Polyline");
var ie = class extends V {
  constructor(t, e = t) {
    super(A("rect", t), e);
  }
};
v(ie, {
  rx: Be,
  ry: Fe
});
g({ Container: { rect: O(function(t, e) {
  return this.put(new ie()).size(t, e);
}) } });
b(ie, "Rect");
var le = class {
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
const T = {
  nextDraw: null,
  frames: new le(),
  timeouts: new le(),
  immediates: new le(),
  timer: () => w.window.performance || w.window.Date,
  frame(t) {
    const e = T.frames.push({ run: t });
    return T.nextDraw === null && (T.nextDraw = w.window.requestAnimationFrame(T._draw)), e;
  },
  timeout(t, e) {
    e = e || 0;
    const r = T.timer().now() + e, n = T.timeouts.push({
      run: t,
      time: r
    });
    return T.nextDraw === null && (T.nextDraw = w.window.requestAnimationFrame(T._draw)), n;
  },
  immediate(t) {
    const e = T.immediates.push(t);
    return T.nextDraw === null && (T.nextDraw = w.window.requestAnimationFrame(T._draw)), e;
  },
  cancelFrame(t) {
    t != null && T.frames.remove(t);
  },
  clearTimeout(t) {
    t != null && T.timeouts.remove(t);
  },
  cancelImmediate(t) {
    t != null && T.immediates.remove(t);
  },
  _draw(t) {
    try {
      let e = null;
      const r = T.timeouts.last();
      for (; (e = T.timeouts.shift()) && (t >= e.time ? e.run() : T.timeouts.push(e), e !== r); )
        ;
      let n = null;
      const i = T.frames.last();
      for (; n !== i && (n = T.frames.shift()); ) n.run(t);
      let s = null;
      for (; s = T.immediates.shift(); ) s();
    } finally {
      const e = T.timeouts.first() || T.frames.first() || T.immediates.first();
      T.nextDraw = e ? w.window.requestAnimationFrame(T._draw) : null;
    }
  }
}, zs = function(t) {
  const e = t.start, r = t.runner.duration();
  return {
    start: e,
    duration: r,
    end: e + r,
    runner: t.runner
  };
}, $s = function() {
  const t = w.window;
  return (t.performance || t.Date).now();
};
var Ur = class extends Bt {
  constructor(t = $s) {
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
    const r = Math.abs(e);
    return this.speed(t ? -r : r);
  }
  schedule(t, e, r) {
    if (t == null) return this._runners.map(zs);
    let n = 0;
    const i = this.getEndTime();
    if (e = e || 0, r == null || r === "last" || r === "after") n = i;
    else if (r === "absolute" || r === "start")
      n = e, e = 0;
    else if (r === "now") n = this._time;
    else if (r === "relative") {
      const a = this.getRunnerInfoById(t.id);
      a && (n = a.start + e, e = 0);
    } else if (r === "with-last") {
      const a = this.getLastRunnerInfo();
      n = a ? a.start : this._time;
    } else throw new Error('Invalid value for the "when" parameter');
    t.unschedule(), t.timeline(this), t._retired = !1;
    const s = t.persist(), o = {
      persist: s === null ? this._persist : s,
      start: n + e,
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
    return T.cancelFrame(this._nextFrame), this._nextFrame = null, t ? this._stepImmediate() : this._paused ? this : (this._nextFrame = T.frame(this._step), this);
  }
  _stepFn(t = !1) {
    const e = this._generation, r = this._timeSource();
    let n = r - this._lastSourceTime;
    t && (n = 0);
    const i = this._speed * n + (this._time - this._lastStepTime);
    this._lastSourceTime = r, t || (this._time += i, this._time = this._time < 0 ? 0 : this._time), this._lastStepTime = this._time, this.fire("time", this._time);
    const s = this._runners.slice();
    for (let a = s.length; a--; ) {
      const u = s[a];
      if (u.runner._runnerInfo !== u) continue;
      const h = u.runner;
      this._time - u.start < 0 && h.reset(!0);
    }
    let o = !1;
    for (const a of this._runners.slice()) {
      if (a.runner._runnerInfo !== a) continue;
      const u = a.runner;
      let h = i;
      const c = this._time - a.start;
      if (c < 0) {
        o = !0;
        continue;
      } else if (c === 0) {
        u.reset(), o = !0;
        continue;
      } else c < h && (h = c);
      if (!u.active()) continue;
      const l = (this._finishing && u._isDeclarative ? u.finish() : u.step(h)).done;
      u._runnerInfo === a && (l ? a.persist !== !0 && u.duration() - u.time() + this._time + a.persist <= this._time && u.unschedule() : o = !0);
    }
    return e !== this._generation ? this : (o || (o = this._runners.some(({ start: a, runner: u }) => a >= this._time || u.active() && !u.done)), o && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0 ? this._continue() : (this.pause(), this.fire("finished")), this);
  }
  terminate() {
    T.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: t } of this._runners || [])
      t._retired = !0, t._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
g({ Element: { timeline: function(t) {
  return t == null ? (this._timeline = this._timeline || new Ur(), this._timeline) : (this._timeline = t, this);
} } });
var rt = class Ut extends Bt {
  constructor(e) {
    super(), this.id = Ut.id++, e = e ?? Et.duration, e = typeof e == "function" ? new Kt(e) : e, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof e == "number" && e, this._isDeclarative = e instanceof Kt, this._stepper = this._isDeclarative ? e : new xe(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new x(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(e, r, n) {
    let i = 1, s = !1, o = 0;
    return e = e ?? Et.duration, r = r ?? Et.delay, n = n || "last", typeof e == "object" && !(e instanceof Ve) && (r = e.delay ?? r, n = e.when ?? n, s = e.swing || s, i = e.times ?? i, o = e.wait ?? o, e = e.duration ?? Et.duration), {
      duration: e,
      delay: r,
      swing: s,
      times: i,
      wait: o,
      when: n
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
  animate(e, r, n) {
    const i = Ut.sanitise(e, r, n), s = new Ut(i.duration);
    return this._timeline && s.timeline(this._timeline), this._element && s.element(this._element), s.loop(i).schedule(i.delay, i.when);
  }
  clearTransform() {
    return this.transforms = new x(), this;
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
    return this._stepper = new xe(e), this;
  }
  element(e) {
    return e == null ? this._element : (this._element = e, e._prepareRunner(), this);
  }
  finish() {
    if (!this._isDeclarative) return this.time(this.duration());
    const e = this._time;
    return this.step(1 / 0), this._time = e, this;
  }
  loop(e, r, n) {
    return typeof e == "object" && (r = e.swing, n = e.wait, e = e.times), this._times = e || 1 / 0, this._swing = r || !1, this._wait = n || 0, this._times === !0 && (this._times = 1 / 0), this;
  }
  loops(e) {
    const r = this._duration + this._wait;
    if (e == null) {
      const o = Math.floor(this._time / r), a = (this._time - o * r) / this._duration;
      return Math.min(o + a, this._times);
    }
    const n = Math.floor(e), i = e % 1, s = r * n + this._duration * i;
    return this.time(s);
  }
  persist(e) {
    return e == null ? this._persist : (this._persist = e, this);
  }
  position(e) {
    const r = this._time, n = this._duration, i = this._wait, s = this._times, o = this._swing, a = this._reverse;
    let u;
    if (e == null) {
      const l = function(f) {
        const y = o * Math.floor(f % (2 * (i + n)) / (i + n)), d = y && !a || !y && a, _ = Math.pow(-1, d) * (f % (i + n)) / n + d;
        return Math.max(Math.min(_, 1), 0);
      }, p = s * (i + n) - i;
      return u = r <= 0 ? Math.round(l(1e-5)) : r < p ? l(r) : Math.round(l(p - 1e-5)), u;
    }
    const h = Math.floor(this.loops()), c = o && h % 2 === 0;
    return u = h + (c && !a || a && c ? e : 1 - e), this.loops(u);
  }
  progress(e) {
    return e == null ? Math.min(1, this._time / this.duration()) : this.time(e * this.duration());
  }
  queue(e, r, n, i) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: e || rr,
      runner: r || rr,
      retarget: n,
      isTransform: i,
      initialised: !1,
      finished: !1
    }), this.timeline() && this.timeline()._continue(), this;
  }
  reset(e = !1) {
    if (this._reseted) {
      const r = !e && this._hasTransform && this.position() !== 0;
      return r && !this._transformInitialised ? (this.step(0), this._reseted = !0, this) : (r !== this._transformActive && (this._transformActive = r, this._element && this._element._addRunner(this)), this);
    }
    return this._reseted || (this.time(0), this._reseted = !0), e && this._transformActive && (this._transformActive = !1, this._element && this._element._addRunner(this)), this;
  }
  reverse(e) {
    return this._reverse = e ?? !this._reverse, this;
  }
  schedule(e, r, n) {
    if (e instanceof Ur || (n = r, r = e, e = this.timeline()), !e) throw Error("Runner cannot be scheduled without timeline");
    return e.schedule(this, r, n), this;
  }
  step(e) {
    if (!this.enabled) return this;
    const r = this.done;
    e = e ?? 16, this._time += e;
    const n = this.position(), i = this._lastPosition !== n && this._time >= 0;
    this._lastPosition = n;
    const s = this.duration(), o = this._lastTime <= 0 && this._time > 0;
    this._lastTime = this._time, o && this.fire("start", this);
    const a = this._isDeclarative;
    this.done = !a && this._time >= s, this._reseted = !1;
    const u = this._hasTransform && (this._time > 0 || n !== 0);
    this._transformActive = u;
    let h = !1;
    return (i || a) && (this._initialise(i), this.transforms = new x(), h = this._run(a ? e : n), this._transformActive = u, this.fire("step", this)), this.done = this.done || h && a, this.done && !r && this.fire("finished", this), this;
  }
  time(e) {
    if (e == null) return this._time;
    const r = e - this._time;
    return this.step(r), this;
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
      for (let r = 0, n = this._queue.length; r < n; ++r) {
        const i = this._queue[r], s = this._isDeclarative || !i.initialised && e;
        e = !i.finished, s && e && (i.initialiser.call(this), i.initialised = !0);
      }
  }
  _rememberMorpher(e, r) {
    if (this._history[e] = {
      morpher: r,
      caller: this._queue[this._queue.length - 1]
    }, this._isDeclarative) {
      const n = this.timeline();
      n && n.play();
    }
  }
  _run(e) {
    let r = !0;
    for (let n = 0, i = this._queue.length; n < i; ++n) {
      const s = this._queue[n];
      if (this._isDeclarative && s.finished && !s.isTransform) continue;
      const o = s.runner.call(this, e);
      s.finished = s.finished || o === !0, r = r && s.finished;
    }
    return r;
  }
  _tryRetarget(e, r, n) {
    if (this._history[e]) {
      if (!this._history[e].caller.initialised) {
        const s = this._queue.indexOf(this._history[e].caller);
        return this._queue.splice(s, 1), !1;
      }
      this._history[e].caller.retarget ? this._history[e].caller.retarget.call(this, r, n) : this._history[e].morpher.to(r), this._history[e].caller.finished = !1, this._isDeclarative && (this.done = !1);
      const i = this.timeline();
      return i && i.play(), !0;
    }
    return !1;
  }
};
rt.id = 0;
var Se = class {
  constructor(t = new x(), e = -1, r = !0, n = !1) {
    this.transforms = t, this.id = e, this.done = r, this._isAbsoluteTransform = n, this._transformActive = !0, this._retired = !0;
  }
};
v([rt, Se], { mergeWith(t) {
  return new Se(this._isAbsoluteTransform ? this.transforms : t.transforms.lmultiply(this.transforms), t.id, !0, t._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Xr = (t, e) => t.lmultiplyO(e), Zr = (t) => t.transforms, Bs = (t) => t._transformActive;
function Qr(t) {
  const e = t.filter(Bs);
  let r = 0;
  for (let n = 0; n < e.length; ++n) e[n]._isAbsoluteTransform && (r = n);
  return e.slice(r);
}
function Fs() {
  const t = Qr(this._transformationRunners.runners).map(Zr).reduce(Xr, new x());
  this.transform(t), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var Hs = class {
  constructor() {
    this.runners = [];
  }
  add(t) {
    var e;
    if (!(0, pt.default)(e = this.runners).call(e, t))
      return this.runners.push(t), this;
  }
  edit(t, e) {
    const r = this.runners.findIndex((n) => n.id === t);
    return r >= 0 && this.runners.splice(r, 1, e), this;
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
      const r = this.runners[e];
      if (t && r.done && t.done && r._retired && t._retired) {
        this.remove(r.id);
        const n = r.mergeWith(t);
        this.edit(t.id, n), t = n, --e;
      } else t = r;
    }
    return this;
  }
  remove(t) {
    const e = this.runners.findIndex((r) => r.id === t);
    return e >= 0 && this.runners.splice(e, 1), this;
  }
};
g({ Element: {
  animate(t, e, r) {
    const n = rt.sanitise(t, e, r), i = this.timeline();
    return new rt(n.duration).loop(n).element(this).timeline(i.play()).schedule(n.delay, n.when);
  },
  delay(t, e) {
    return this.animate(0, t, e);
  },
  _currentTransform(t) {
    const e = this._transformationRunners.runners, r = e.indexOf(t);
    return Qr(e.slice(0, r + 1)).map(Zr).reduce(Xr, new x());
  },
  _addRunner(t) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new x(this)), this._transformationRunners.add(t), T.cancelImmediate(this._frameId), this._frameId = T.immediate(Fs.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new Hs().add(new Se(new x(this))));
  }
} });
const Vs = (t, e) => t.filter((r) => !(0, pt.default)(e).call(e, r));
v(rt, {
  attr(t, e) {
    return this.styleAttr("attr", t, e);
  },
  css(t, e) {
    return this.styleAttr("css", t, e);
  },
  styleAttr(t, e, r) {
    if (typeof e == "string") return this.styleAttr(t, { [e]: r });
    const n = e, i = this._history[t];
    if (i && !i.caller.initialised && i.caller.retarget)
      return i.caller.retarget.call(this, n), this;
    if (this._tryRetarget(t, n)) return this;
    let s = new ot(this._stepper).to(n), o = Object.keys(n);
    return this.queue(function() {
      s = s.from(this.element()[t](o));
    }, function(a) {
      return this.element()[t](s.at(a).valueOf()), s.done();
    }, function(a) {
      const u = Vs(Object.keys(a), o);
      if (u.length && s.from() != null) {
        const c = this.element()[t](u), l = new jt(s.from()).valueOf();
        Object.assign(l, c), s.from(l);
      }
      const h = new jt(s.to()).valueOf();
      Object.assign(h, a), s.to(h), o = Object.keys(h);
    }), this._rememberMorpher(t, s), this;
  },
  zoom(t, e) {
    if (this._tryRetarget("zoom", t, e)) return this;
    let r = new ot(this._stepper).to(new M(t));
    return this.queue(function() {
      r = r.from(this.element().zoom());
    }, function(n) {
      return this.element().zoom(r.at(n), e), r.done();
    }, function(n, i) {
      e = i, r.to(n);
    }), this._rememberMorpher("zoom", r), this;
  },
  /**
  ** absolute transformations
  **/
  transform(t, e, r) {
    if (e = t.relative || e, this._hasTransform = !0, this._isAbsoluteTransform = this._isAbsoluteTransform || !e, this._isDeclarative && !e && this._tryRetarget("transform", t)) return this;
    const n = x.isMatrixLike(t);
    r = t.affine != null ? t.affine : r ?? !n;
    const i = new ot(this._stepper).type(r ? kt : x), s = r ? new ot(this._stepper).type(x) : i;
    let o, a, u, h, c;
    function l() {
      a = a || this.element(), o = o || pe(t, a), c = new x(e ? void 0 : a), a._addRunner(this);
    }
    function p(y) {
      e || this.clearTransform();
      const { x: d, y: _ } = new P(o).transform(a._currentTransform(this)), E = {
        ...t,
        origin: [d, _]
      };
      E.relative === !0 && delete E.relative;
      let S = new x(E), I = this._isDeclarative && u ? u : c, k = i;
      if (r) {
        const F = S.decompose(d, _), j = I.decompose(d, _);
        if (!new kt(F).toArray().concat(new kt(j).toArray()).every(Number.isFinite)) k = s;
        else {
          S = F, I = j;
          const it = S.rotate, q = I.rotate, D = [
            it - 360,
            it,
            it + 360
          ], lt = D.map((Ot) => Math.abs(Ot - q)), gt = Math.min(...lt), st = lt.indexOf(gt);
          S.rotate = D[st];
        }
      }
      e && k === i && (n || (S.rotate = t.rotate || 0), this._isDeclarative && h && (I.rotate = h)), k.from(I), k.to(S);
      const B = k.at(y);
      return h = B.rotate, u = new x(B), this.addTransform(u), a._addRunner(this), k.done();
    }
    function f(y) {
      o = pe(y, a), t = { ...y };
    }
    return this.queue(l, p, f, !0), this._isDeclarative && this._rememberMorpher("transform", i), this;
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
    if (e = new M(e), this._tryRetarget(t, e)) return this;
    const r = new ot(this._stepper).to(e);
    let n = null;
    return this.queue(function() {
      n = this.element()[t](), r.from(n), r.to(n + e);
    }, function(i) {
      return this.element()[t](r.at(i)), r.done();
    }, function(i) {
      r.to(n + new M(i));
    }), this._rememberMorpher(t, r), this;
  },
  _queueObject(t, e) {
    if (this._tryRetarget(t, e)) return this;
    const r = new ot(this._stepper).to(e);
    return this.queue(function() {
      r.from(this.element()[t]());
    }, function(n) {
      return this.element()[t](r.at(n)), r.done();
    }), this._rememberMorpher(t, r), this;
  },
  _queueNumber(t, e) {
    return this._queueObject(t, new M(e));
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
    const r = yt(this._element, t, e);
    return this.width(r.width).height(r.height);
  },
  width(t) {
    return this._queueNumber("width", t);
  },
  height(t) {
    return this._queueNumber("height", t);
  },
  plot(t, e, r, n) {
    if (arguments.length === 4) return this.plot([
      t,
      e,
      r,
      n
    ]);
    if (this._tryRetarget("plot", t)) return this;
    const i = new ot(this._stepper).type(this._element.MorphArray).to(t);
    return this.queue(function() {
      i.from(this._element.array());
    }, function(s) {
      return this._element.plot(i.at(s)), i.done();
    }), this._rememberMorpher("plot", i), this;
  },
  leading(t) {
    return this._queueNumber("leading", t);
  },
  viewbox(t, e, r, n) {
    return this._queueObject("viewbox", new H(t, e, r, n));
  },
  update(t) {
    return typeof t != "object" ? this.update({
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }) : (t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", t.offset), this);
  }
});
v(rt, {
  rx: Be,
  ry: Fe,
  from: Hr,
  to: Vr
});
b(rt, "Runner");
var Ge = class extends Y {
  constructor(t, e = t) {
    super(A("svg", t), e), this.namespace();
  }
  defs() {
    return this.isRoot() ? L(this.node.querySelector("defs")) || this.put(new $e()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof w.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: Re,
      version: "1.1"
    }).attr("xmlns:xlink", zt, ae) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, ae).attr("xmlns:svgjs", null, ae);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
g({ Container: { nested: O(function() {
  return this.put(new Ge());
}) } });
b(Ge, "Svg", !0);
var We = class extends Y {
  constructor(t, e = t) {
    super(A("symbol", t), e);
  }
};
g({ Container: { symbol: O(function() {
  return this.put(new We());
}) } });
b(We, "Symbol");
var Kr = /* @__PURE__ */ Tt({
  amove: () => eo,
  ax: () => Js,
  ay: () => to,
  build: () => ro,
  center: () => Ks,
  cx: () => Zs,
  cy: () => Qs,
  length: () => Gs,
  move: () => Xs,
  plain: () => Ys,
  x: () => Ws,
  y: () => Us
});
function Ys(t) {
  return this._build === !1 && this.clear(), this.node.appendChild(w.document.createTextNode(t)), this;
}
function Gs() {
  return this.node.getComputedTextLength();
}
function Ws(t, e = this.bbox()) {
  return t == null ? e.x : this.attr("x", this.attr("x") + t - e.x);
}
function Us(t, e = this.bbox()) {
  return t == null ? e.y : this.attr("y", this.attr("y") + t - e.y);
}
function Xs(t, e, r = this.bbox()) {
  return this.x(t, r).y(e, r);
}
function Zs(t, e = this.bbox()) {
  return t == null ? e.cx : this.attr("x", this.attr("x") + t - e.cx);
}
function Qs(t, e = this.bbox()) {
  return t == null ? e.cy : this.attr("y", this.attr("y") + t - e.cy);
}
function Ks(t, e, r = this.bbox()) {
  return this.cx(t, r).cy(e, r);
}
function Js(t) {
  return this.attr("x", t);
}
function to(t) {
  return this.attr("y", t);
}
function eo(t, e) {
  return this.ax(t).ay(e);
}
function ro(t) {
  return this._build = !!t, this;
}
var W = class extends V {
  constructor(t, e = t) {
    super(A("text", t), e), this.dom.leading = this.dom.leading ?? new M(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(t) {
    return t == null ? this.dom.leading : (this.dom.leading = new M(t), this.rebuild());
  }
  rebuild(t) {
    if (typeof t == "boolean" && (this._rebuild = t), this._rebuild) {
      const e = this;
      let r = 0;
      const n = this.dom.leading;
      this.each(function(i) {
        if (de(this.node)) return;
        const s = w.window.getComputedStyle(this.node).getPropertyValue("font-size"), o = n * new M(s);
        this.dom.newLined && (this.attr("x", e.attr("x")), this.text() === `
` ? r += o : (this.attr("dy", i ? o + r : 0), r = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(t) {
    return this.dom = t, this.dom.leading = new M(t.leading || 1.3), this;
  }
  writeDataToDom() {
    return super.writeDataToDom({ leading: 1.3 });
  }
  text(t) {
    if (t === void 0) {
      const e = this.node.childNodes;
      let r = 0;
      t = "";
      for (let n = 0, i = e.length; n < i; ++n) {
        if (e[n].nodeName === "textPath" || de(e[n])) {
          n === 0 && (r = n + 1);
          continue;
        }
        n !== r && e[n].nodeType !== 3 && L(e[n]).dom.newLined === !0 && (t += `
`), t += e[n].textContent;
      }
      return t;
    }
    if (this.clear().build(!0), typeof t == "function") t.call(this, this);
    else {
      t = (t + "").split(`
`);
      for (let e = 0, r = t.length; e < r; e++) this.newLine(t[e]);
    }
    return this.build(!1).rebuild();
  }
};
v(W, Kr);
g({ Container: {
  text: O(function(t = "") {
    return this.put(new W()).text(t);
  }),
  plain: O(function(t = "") {
    return this.put(new W()).plain(t);
  })
} });
b(W, "Text");
var se = class extends V {
  constructor(t, e = t) {
    super(A("tspan", t), e), this._build = !1;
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
    if (!(t instanceof W)) return this;
    const e = t.index(this), r = w.window.getComputedStyle(this.node).getPropertyValue("font-size"), n = t.dom.leading * new M(r);
    return this.dy(e ? n : 0).attr("x", t.x());
  }
  text(t) {
    return t == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof t == "function" ? (this.clear().build(!0), t.call(this, this), this.build(!1)) : this.plain(t), this);
  }
};
v(se, Kr);
g({
  Tspan: { tspan: O(function(t = "") {
    const e = new se();
    return this._build || this.clear(), this.put(e).text(t);
  }) },
  Text: { newLine: function(t = "") {
    return this.tspan(t).newLine();
  } }
});
b(se, "Tspan");
var Ue = class extends V {
  constructor(t, e = t) {
    super(A("circle", t), e);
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
    return this.radius(new M(t).divide(2));
  }
};
v(Ue, {
  x: qr,
  y: Dr,
  cx: Lr,
  cy: zr,
  width: $r,
  height: Br
});
g({ Container: { circle: O(function(t = 0) {
  return this.put(new Ue()).size(t).move(0, 0);
}) } });
b(Ue, "Circle");
var Oe = class extends Y {
  constructor(t, e = t) {
    super(A("clipPath", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unclip();
    }), super.remove();
  }
  targets() {
    return $t(this.node, "clip-path");
  }
};
g({
  Container: { clip: O(function() {
    return this.defs().put(new Oe());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(t) {
      const e = t instanceof Oe ? t : this.parent().clip().add(t);
      return this.attr("clip-path", "url(#" + e.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
b(Oe, "ClipPath");
var Jr = class extends K {
  constructor(t, e = t) {
    super(A("foreignObject", t), e);
  }
};
g({ Container: { foreignObject: O(function(t, e) {
  return this.put(new Jr()).size(t, e);
}) } });
b(Jr, "ForeignObject");
var tn = /* @__PURE__ */ Tt({
  dmove: () => no,
  dx: () => io,
  dy: () => so,
  height: () => oo,
  move: () => ao,
  size: () => uo,
  width: () => ho,
  x: () => co,
  y: () => lo
});
function no(t, e) {
  return this.children().forEach((r) => {
    let n;
    try {
      n = r.node instanceof oi().SVGSVGElement ? new H(r.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : r.bbox();
    } catch {
      return;
    }
    const i = new x(r), s = i.translate(t, e).transform(i.inverse()), o = new P(n.x, n.y).transform(s);
    r.dmove(o.x - n.x, o.y - n.y);
  }), this;
}
function io(t) {
  return this.dmove(t, 0);
}
function so(t) {
  return this.dmove(0, t);
}
function oo(t, e = this.bbox()) {
  return t == null ? e.height : this.size(e.width, t, e);
}
function ao(t = 0, e = 0, r = this.bbox()) {
  const n = t - r.x, i = e - r.y;
  return this.dmove(n, i);
}
function uo(t, e, r = this.bbox()) {
  const n = yt(this, t, e, r), i = n.width / r.width, s = n.height / r.height;
  return this.children().forEach((o) => {
    const a = new P(r).transform(new x(o).inverse());
    o.scale(i, s, a.x, a.y);
  }), this;
}
function ho(t, e = this.bbox()) {
  return t == null ? e.width : this.size(t, e.height, e);
}
function co(t, e = this.bbox()) {
  return t == null ? e.x : this.move(t, e.y, e);
}
function lo(t, e = this.bbox()) {
  return t == null ? e.y : this.move(e.x, t, e);
}
var Xe = class extends Y {
  constructor(t, e = t) {
    super(A("g", t), e);
  }
};
v(Xe, tn);
g({ Container: { group: O(function() {
  return this.put(new Xe());
}) } });
b(Xe, "G");
var Jt = class extends Y {
  constructor(t, e = t) {
    super(A("a", t), e);
  }
  target(t) {
    return this.attr("target", t);
  }
  to(t) {
    return this.attr("href", t, zt);
  }
};
v(Jt, tn);
g({
  Container: { link: O(function(t) {
    return this.put(new Jt()).to(t);
  }) },
  Element: {
    unlink() {
      const t = this.linker();
      if (!t) return this;
      const e = t.parent();
      if (!e) return this.remove();
      const r = e.index(t);
      return e.add(this, r), t.remove(), this;
    },
    linkTo(t) {
      let e = this.linker();
      return e || (e = new Jt(), this.wrap(e)), typeof t == "function" ? t.call(e, e) : e.to(t), this;
    },
    linker() {
      const t = this.parent();
      return t && t.node.nodeName.toLowerCase() === "a" ? t : null;
    }
  }
});
b(Jt, "A");
var Ae = class extends Y {
  constructor(t, e = t) {
    super(A("mask", t), e);
  }
  remove() {
    return this.targets().forEach(function(t) {
      t.unmask();
    }), super.remove();
  }
  targets() {
    return $t(this.node, "mask");
  }
};
g({
  Container: { mask: O(function() {
    return this.defs().put(new Ae());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(t) {
      const e = t instanceof Ae ? t : this.parent().mask().add(t);
      return this.attr("mask", "url(#" + e.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
b(Ae, "Mask");
var en = class extends K {
  constructor(t, e = t) {
    super(A("stop", t), e);
  }
  update(t) {
    return (typeof t == "number" || t instanceof M) && (t = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), t.opacity != null && this.attr("stop-opacity", t.opacity), t.color != null && this.attr("stop-color", t.color), t.offset != null && this.attr("offset", new M(t.offset)), this;
  }
};
g({ Gradient: { stop: function(t, e, r) {
  return this.put(new en()).update(t, e, r);
} } });
b(en, "Stop");
function fo(t, e) {
  if (!t) return "";
  if (!e) return t;
  let r = t + "{";
  for (const n in e) r += Tr(n) + ":" + e[n] + ";";
  return r += "}", r;
}
var Ee = class extends K {
  constructor(t, e = t) {
    super(A("style", t), e);
  }
  addText(t = "") {
    return this.node.textContent += t, this;
  }
  font(t, e, r = {}) {
    return this.rule("@font-face", {
      fontFamily: t,
      src: e,
      ...r
    });
  }
  rule(t, e) {
    return this.addText(fo(t, e));
  }
};
g("Dom", {
  style(t, e) {
    return this.put(new Ee()).rule(t, e);
  },
  fontface(t, e, r) {
    return this.put(new Ee()).font(t, e, r);
  }
});
b(Ee, "Style");
var Ze = class extends W {
  constructor(t, e = t) {
    super(A("textPath", t), e);
  }
  array() {
    const t = this.track();
    return t ? t.array() : null;
  }
  plot(t) {
    const e = this.track();
    let r = null;
    return e && (r = e.plot(t)), t == null ? r : this;
  }
  track() {
    return this.reference("href");
  }
};
g({
  Container: { textPath: O(function(t, e) {
    return t instanceof W || (t = this.text(t)), t.path(e);
  }) },
  Text: {
    path: O(function(t, e = !0) {
      const r = new Ze();
      t instanceof St || (t = this.defs().path(t)), r.attr("href", "#" + t, zt);
      let n;
      if (e) for (; n = this.node.firstChild; ) r.node.appendChild(n);
      return this.put(r);
    }),
    textPath() {
      return this.findOne("textPath");
    }
  },
  Path: {
    text: O(function(t) {
      return t instanceof W || (t = new W().addTo(this.parent()).text(t)), t.path(this);
    }),
    targets() {
      return $t(this.node, "href", "textPath");
    }
  }
});
Ze.prototype.MorphArray = ut;
b(Ze, "TextPath");
var rn = class extends V {
  constructor(t, e = t) {
    super(A("use", t), e);
  }
  use(t, e) {
    return this.attr("href", (e || "") + "#" + t, zt);
  }
};
g({ Container: { use: O(function(t, e) {
  return this.put(new rn()).use(t, e);
}) } });
b(rn, "Use");
v([
  Ge,
  We,
  ne,
  Pt,
  Qt
], $("viewbox"));
v([
  Rt,
  Vt,
  Ht,
  St
], $("marker"));
v(W, $("Text"));
v(St, $("Path"));
v($e, $("Defs"));
v([W, se], $("Tspan"));
v([
  ie,
  re,
  Ft,
  rt
], $("radius"));
v(Bt, $("EventTarget"));
v(Mt, $("Dom"));
v(K, $("Element"));
v(V, $("Shape"));
v([Y, Fr], $("Container"));
v(Ft, $("Gradient"));
v(rt, $("Runner"));
et.extend(dn());
Ns([
  M,
  Z,
  H,
  x,
  bt,
  at,
  ut,
  P
]);
Ps();
const Ct = 2 * Math.PI;
function X(t, e) {
  return { x: t, y: e };
}
function U(t, e, r) {
  return X(t.x + (e.x - t.x) * r, t.y + (e.y - t.y) * r);
}
function Xt(t, e, r, n) {
  return { kind: "cubic", start: t, first: e, second: r, end: n };
}
function It(t, e) {
  return Xt(t, t, e, e);
}
function po(t, e, r, n, i, s, o) {
  if (r = Math.abs(r), n = Math.abs(n), !r || !n || t.x === e.x && t.y === e.y) return It(t, e);
  const a = i * Math.PI / 180, u = Math.cos(a), h = Math.sin(a), c = (t.x - e.x) / 2, l = (t.y - e.y) / 2;
  let p = (u * c + h * l) / r, f = (-h * c + u * l) / n;
  const y = Math.max(1, Math.hypot(p, f));
  r *= y, n *= y, p /= y, f /= y;
  const d = p * p + f * f, _ = (s === o ? -1 : 1) * Math.sqrt(Math.max(0, (1 - d) / d)), E = _ * f, S = -_ * p, I = X(r * u, r * h), k = X(-n * h, n * u), B = X(
    (t.x + e.x) / 2 + E * I.x + S * k.x,
    (t.y + e.y) / 2 + E * I.y + S * k.y
  ), F = Math.atan2(f - S, p - E);
  let j = Math.atan2(-f - S, -p - E) - F;
  return o && j < 0 && (j += Ct), !o && j > 0 && (j -= Ct), { kind: "arc", start: t, end: e, center: B, axisX: I, axisY: k, angle: F, sweep: j };
}
function nn(t) {
  const e = [];
  let r = X(0, 0), n = r, i, s;
  for (const o of new ut(t)) {
    const a = o[0], u = o.slice(1), h = (p) => X(u[p], u[p + 1]);
    let c, l;
    switch (a) {
      case "M":
        n = h(0), c = { kind: "move", end: n };
        break;
      case "H":
        c = It(r, X(u[0], r.y));
        break;
      case "V":
        c = It(r, X(r.x, u[0]));
        break;
      case "L":
        c = It(r, h(0));
        break;
      case "Z":
        c = It(r, n);
        break;
      case "C":
        c = Xt(r, h(0), h(2), h(4));
        break;
      case "S":
        c = Xt(r, i ? U(i, r, 2) : r, h(0), h(2));
        break;
      case "Q":
      case "T": {
        const p = h(a === "Q" ? 2 : 0);
        l = a === "Q" ? h(0) : s ? U(s, r, 2) : r, c = Xt(r, U(r, l, 2 / 3), U(p, l, 2 / 3), p);
        break;
      }
      case "A":
        c = po(r, h(5), u[0], u[1], u[2], u[3], u[4]);
        break;
      default:
        continue;
    }
    e.push(c), i = a === "C" || a === "S" ? c.second : void 0, s = l, r = c.end;
  }
  return e;
}
function sn(t, e) {
  return X(
    t.center.x + t.axisX.x * Math.cos(e) + t.axisY.x * Math.sin(e),
    t.center.y + t.axisX.y * Math.cos(e) + t.axisY.y * Math.sin(e)
  );
}
function mo(t, e, r, n) {
  const i = -t + 3 * e - 3 * r + n, s = 2 * (t - 2 * e + r), o = e - t;
  if (Math.abs(i) < Number.EPSILON * Math.max(1, Math.abs(s), Math.abs(o))) return s ? [-o / s] : [];
  const a = s * s - 4 * i * o;
  if (a < 0) return [];
  const u = Math.sqrt(a);
  return [(-s - u) / (2 * i), (-s + u) / (2 * i)];
}
function on(t, e) {
  const r = U(t.start, t.first, e), n = U(t.first, t.second, e), i = U(t.second, t.end, e);
  return U(U(r, n, e), U(n, i, e), e);
}
function yo(t) {
  let e = 1 / 0, r = 1 / 0, n = -1 / 0, i = -1 / 0;
  function s(o) {
    e = Math.min(e, o.x), n = Math.max(n, o.x), r = Math.min(r, o.y), i = Math.max(i, o.y);
  }
  t.length || s(X(0, 0));
  for (const o of t)
    if (s(o.end), o.kind !== "move") {
      s(o.start);
      for (const a of ["x", "y"])
        if (o.kind === "cubic")
          for (const u of mo(o.start[a], o.first[a], o.second[a], o.end[a]))
            u > 0 && u < 1 && s(on(o, u));
        else {
          const u = Math.atan2(o.axisY[a], o.axisX[a]);
          for (const h of [u, u + Math.PI])
            (Math.sign(o.sweep) * (h - o.angle) % Ct + Ct) % Ct <= Math.abs(o.sweep) && s(sn(o, h));
        }
    }
  return { x: e, y: r, x2: n, y2: i, width: n - e, height: i - r, cx: (e + n) / 2, cy: (r + i) / 2 };
}
function wo(t) {
  return yo(nn(t));
}
function go(t, e = 8) {
  const r = [];
  let n = 0;
  for (const i of nn(t)) {
    if (i.kind === "move") {
      n++;
      continue;
    }
    for (let s = 0; s <= e; s++) {
      const o = s / e;
      r.push(i.kind === "cubic" ? on(i, o) : sn(i, i.angle + i.sweep * o));
    }
  }
  return { subpaths: n, points: r };
}
const _o = 10, J = (t) => String(Math.round(t * 1e3) / 1e3);
function ir(t, e, r = _o) {
  const n = Math.max(0, Number(t) || 0), i = Math.max(0, Number(e) || 0), s = Math.max(0, Math.min(Number(r) || 0, n / 2, i / 2));
  if (!s) return `M 0 0 H ${J(n)} V ${J(i)} H 0 Z`;
  const o = J(s), a = (u, h) => `A ${o} ${o} 0 0 1 ${J(u)} ${J(h)}`;
  return [
    `M ${o} 0`,
    `H ${J(n - s)}`,
    a(n, s),
    `V ${J(i - s)}`,
    a(n - s, i),
    `H ${o}`,
    a(0, i - s),
    `V ${o}`,
    a(s, 0),
    "Z"
  ].join(" ");
}
function bo(t, e, r) {
  if (!t?.pathAt) return null;
  const n = Number(e), i = Number(r);
  return !(n > 0) || !(i > 0) ? null : { path: t.pathAt(n, i), viewBox: `0 0 ${J(n)} ${J(i)}` };
}
const R = /* @__PURE__ */ new Map();
R.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
const vo = 3 / 16, Gt = /* @__PURE__ */ new Map();
function sr(t) {
  const e = String(t || "").trim();
  if (!e) return !1;
  const r = Gt.get(e);
  if (r !== void 0) return r;
  let n = !1;
  try {
    n = xo(e, vo);
  } catch {
    n = !1;
  }
  return Gt.size > 500 && Gt.clear(), Gt.set(e, n), n;
}
function xo(t, e) {
  const { subpaths: r, points: n } = go(t);
  if (r !== 1 || n.length < 16) return !1;
  let i = 1 / 0, s = 1 / 0, o = -1 / 0, a = -1 / 0;
  for (const d of n) {
    if (![d.x, d.y].every(Number.isFinite)) return !1;
    i = Math.min(i, d.x), o = Math.max(o, d.x), s = Math.min(s, d.y), a = Math.max(a, d.y);
  }
  const u = o - i, h = a - s;
  if (!(u > 0) || !(h > 0)) return !1;
  const c = 0.012, l = e, p = n.map((d) => ({ u: (d.x - i) / u, v: (d.y - s) / h }));
  for (const { u: d, v: _ } of p) {
    const E = d < l || d > 1 - l, S = _ < l || _ > 1 - l;
    let I;
    if (E && S) {
      const k = Math.min(Math.max(d, l), 1 - l), B = Math.min(Math.max(_, l), 1 - l);
      I = Math.abs(Math.hypot(d - k, _ - B) - l);
    } else
      I = Math.min(Math.abs(d), Math.abs(1 - d), Math.abs(_), Math.abs(1 - _));
    if (I > c) return !1;
  }
  const f = l * (1 - Math.SQRT1_2);
  return [
    [0.5, 0],
    [1, 0.5],
    [0.5, 1],
    [0, 0.5],
    [f, f],
    [1 - f, f],
    [1 - f, 1 - f],
    [f, 1 - f]
  ].every(([d, _]) => p.some(({ u: E, v: S }) => Math.hypot(E - d, S - _) < 0.03));
}
R.set("roundedrectangle", {
  path: ir(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (t, e) => ir(t, e)
});
R.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
R.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
R.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
R.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
R.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
R.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
R.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
R.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
R.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
R.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
R.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
R.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
R.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function or(t) {
  return R.get(t.toLowerCase());
}
function Mo() {
  return Array.from(R.keys());
}
function To(t, e) {
  if (e) {
    const r = or(e);
    if (r) return r;
    if (e.trim().startsWith("M") || e.trim().startsWith("m"))
      return sr(e) ? R.get("roundedrectangle") : {
        path: e,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
        // Caller should recalculate from path bounds
      };
  }
  if (t) {
    const r = or(t);
    if (r) return r;
    if (t.trim().startsWith("M") || t.trim().startsWith("m"))
      return sr(t) ? R.get("roundedrectangle") : {
        path: t,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
        // caller recalculates from path bounds
      };
  }
}
export {
  Mo as g,
  wo as p,
  To as r,
  bo as s
};
