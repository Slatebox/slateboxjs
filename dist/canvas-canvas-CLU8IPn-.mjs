var Lr = Object.create, Ze = Object.defineProperty, Gr = Object.getOwnPropertyDescriptor, zr = Object.getOwnPropertyNames, Br = Object.getPrototypeOf, Fr = Object.prototype.hasOwnProperty, T = (n, t) => () => (t || (n((t = { exports: {} }).exports, t), n = null), t.exports), he = (n, t) => {
  let e = {};
  for (var i in n)
    Ze(e, i, {
      get: n[i],
      enumerable: !0
    });
  return Ze(e, Symbol.toStringTag, { value: "Module" }), e;
}, Hr = (n, t, e, i) => {
  if (t && typeof t == "object" || typeof t == "function")
    for (var s = zr(t), o = 0, r = s.length, a; o < r; o++)
      a = s[o], !Fr.call(n, a) && a !== e && Ze(n, a, {
        get: ((l) => t[l]).bind(null, a),
        enumerable: !(i = Gr(t, a)) || i.enumerable
      });
  return n;
}, $r = (n, t, e) => (e = n != null ? Lr(Br(n)) : {}, Hr(Ze(e, "default", {
  value: n,
  enumerable: !0
}), n));
const Un = {}, qs = [];
function I(n, t) {
  if (Array.isArray(n)) {
    for (const e of n) I(e, t);
    return;
  }
  if (typeof n == "object") {
    for (const e in n) I(e, n[e]);
    return;
  }
  Vs(Object.getOwnPropertyNames(t)), Un[n] = Object.assign(Un[n] || {}, t);
}
function st(n) {
  return Un[n] || {};
}
function Ur() {
  return [...new Set(qs)];
}
function Vs(n) {
  qs.push(...n);
}
var Ft = /* @__PURE__ */ T((n, t) => {
  t.exports = function(e) {
    try {
      return !!e();
    } catch {
      return !0;
    }
  };
}), cn = /* @__PURE__ */ T((n, t) => {
  var e = Ft();
  t.exports = !e(function() {
    var i = function() {
    }.bind();
    return typeof i != "function" || i.hasOwnProperty("prototype");
  });
}), Vt = /* @__PURE__ */ T((n, t) => {
  var e = cn(), i = Function.prototype, s = i.call, o = e && i.bind.bind(s, s);
  t.exports = e ? o : function(r) {
    return function() {
      return s.apply(r, arguments);
    };
  };
}), Zs = /* @__PURE__ */ T((n, t) => {
  var e = Vt();
  t.exports = e({}.isPrototypeOf);
}), xt = /* @__PURE__ */ T((n, t) => {
  var e = function(i) {
    return i && i.Math === Math && i;
  };
  t.exports = e(typeof globalThis == "object" && globalThis) || e(typeof window == "object" && window) || e(typeof self == "object" && self) || e(typeof global == "object" && global) || e(typeof n == "object" && n) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), jr = /* @__PURE__ */ T((n, t) => {
  var e = cn(), i = Function.prototype, s = i.apply, o = i.call;
  t.exports = typeof Reflect == "object" && Reflect.apply || (e ? o.bind(s) : function() {
    return o.apply(s, arguments);
  });
}), hn = /* @__PURE__ */ T((n, t) => {
  var e = Vt(), i = e({}.toString), s = e("".slice);
  t.exports = function(o) {
    return s(i(o), 8, -1);
  };
}), Ks = /* @__PURE__ */ T((n, t) => {
  var e = hn(), i = Vt();
  t.exports = function(s) {
    if (e(s) === "Function") return i(s);
  };
}), Ht = /* @__PURE__ */ T((n, t) => {
  var e = typeof document == "object" && document.all;
  t.exports = typeof e > "u" && e !== void 0 ? function(i) {
    return typeof i == "function" || i === e;
  } : function(i) {
    return typeof i == "function";
  };
}), ke = /* @__PURE__ */ T((n, t) => {
  var e = Ft();
  t.exports = !e(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), wi = /* @__PURE__ */ T((n, t) => {
  var e = cn(), i = Function.prototype.call;
  t.exports = e ? i.bind(i) : function() {
    return i.apply(i, arguments);
  };
}), Yr = /* @__PURE__ */ T((n) => {
  var t = {}.propertyIsEnumerable, e = Object.getOwnPropertyDescriptor, i = e && !t.call({ 1: 2 }, 1);
  n.f = i ? function(o) {
    var r = e(this, o);
    return !!r && r.enumerable;
  } : t;
}), Qs = /* @__PURE__ */ T((n, t) => {
  t.exports = function(e, i) {
    return {
      enumerable: !(e & 1),
      configurable: !(e & 2),
      writable: !(e & 4),
      value: i
    };
  };
}), Wr = /* @__PURE__ */ T((n, t) => {
  var e = Vt(), i = Ft(), s = hn(), o = Object, r = e("".split);
  t.exports = i(function() {
    return !o("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return s(a) === "String" ? r(a, "") : o(a);
  } : o;
}), Js = /* @__PURE__ */ T((n, t) => {
  t.exports = function(e) {
    return e == null;
  };
}), vi = /* @__PURE__ */ T((n, t) => {
  var e = Js(), i = TypeError;
  t.exports = function(s) {
    if (e(s)) throw new i("Can't call method on " + s);
    return s;
  };
}), to = /* @__PURE__ */ T((n, t) => {
  var e = Wr(), i = vi();
  t.exports = function(s) {
    return e(i(s));
  };
}), Re = /* @__PURE__ */ T((n, t) => {
  var e = Ht();
  t.exports = function(i) {
    return typeof i == "object" ? i !== null : e(i);
  };
}), xi = /* @__PURE__ */ T((n, t) => {
  t.exports = {};
}), Xr = /* @__PURE__ */ T((n, t) => {
  var e = xi(), i = xt(), s = Ht(), o = function(r) {
    return s(r) ? r : void 0;
  };
  t.exports = function(r, a) {
    return arguments.length < 2 ? o(e[r]) || o(i[r]) : e[r] && e[r][a] || i[r] && i[r][a];
  };
}), qr = /* @__PURE__ */ T((n, t) => {
  var e = xt().navigator, i = e && e.userAgent;
  t.exports = i ? String(i) : "";
}), Vr = /* @__PURE__ */ T((n, t) => {
  var e = xt(), i = qr(), s = e.process, o = e.Deno, r = s && s.versions || o && o.version, a = r && r.v8, l, c;
  a && (l = a.split("."), c = l[0] > 0 && l[0] < 4 ? 1 : +(l[0] + l[1])), !c && i && (l = i.match(/Edge\/(\d+)/), (!l || l[1] >= 74) && (l = i.match(/Chrome\/(\d+)/), l && (c = +l[1]))), t.exports = c;
}), eo = /* @__PURE__ */ T((n, t) => {
  var e = Vr(), i = Ft(), s = xt().String;
  t.exports = !!Object.getOwnPropertySymbols && !i(function() {
    var o = Symbol("symbol detection");
    return !s(o) || !(Object(o) instanceof Symbol) || !Symbol.sham && e && e < 41;
  });
}), no = /* @__PURE__ */ T((n, t) => {
  var e = eo();
  t.exports = e && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), io = /* @__PURE__ */ T((n, t) => {
  var e = Xr(), i = Ht(), s = Zs(), o = no(), r = Object;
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
}), so = /* @__PURE__ */ T((n, t) => {
  var e = Ht(), i = Zr(), s = TypeError;
  t.exports = function(o) {
    if (e(o)) return o;
    throw new s(i(o) + " is not a function");
  };
}), Kr = /* @__PURE__ */ T((n, t) => {
  var e = so(), i = Js();
  t.exports = function(s, o) {
    var r = s[o];
    return i(r) ? void 0 : e(r);
  };
}), Qr = /* @__PURE__ */ T((n, t) => {
  var e = wi(), i = Ht(), s = Re(), o = TypeError;
  t.exports = function(r, a) {
    var l, c;
    if (a === "string" && i(l = r.toString) && !s(c = e(l, r)) || i(l = r.valueOf) && !s(c = e(l, r)) || a !== "string" && i(l = r.toString) && !s(c = e(l, r))) return c;
    throw new o("Can't convert object to primitive value");
  };
}), Jr = /* @__PURE__ */ T((n, t) => {
  t.exports = !0;
}), ta = /* @__PURE__ */ T((n, t) => {
  var e = xt(), i = Object.defineProperty;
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
}), oo = /* @__PURE__ */ T((n, t) => {
  var e = Jr(), i = xt(), s = ta(), o = "__core-js_shared__", r = t.exports = i[o] || s(o, {});
  (r.versions || (r.versions = [])).push({
    version: "3.49.0",
    mode: e ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), ea = /* @__PURE__ */ T((n, t) => {
  var e = oo();
  t.exports = function(i, s) {
    return e[i] || (e[i] = s || {});
  };
}), na = /* @__PURE__ */ T((n, t) => {
  var e = vi(), i = Object;
  t.exports = function(s) {
    return i(e(s));
  };
}), _i = /* @__PURE__ */ T((n, t) => {
  var e = Vt(), i = na(), s = e({}.hasOwnProperty);
  t.exports = Object.hasOwn || function(r, a) {
    return s(i(r), a);
  };
}), ia = /* @__PURE__ */ T((n, t) => {
  var e = Vt(), i = 0, s = Math.random(), o = e(1.1.toString);
  t.exports = function(r) {
    return "Symbol(" + (r === void 0 ? "" : r) + ")_" + o(++i + s, 36);
  };
}), Ne = /* @__PURE__ */ T((n, t) => {
  var e = xt(), i = ea(), s = _i(), o = ia(), r = eo(), a = no(), l = e.Symbol, c = i("wks"), h = a ? l.for || l : l && l.withoutSetter || o;
  t.exports = function(d) {
    return s(c, d) || (c[d] = r && s(l, d) ? l[d] : h("Symbol." + d)), c[d];
  };
}), sa = /* @__PURE__ */ T((n, t) => {
  var e = wi(), i = Re(), s = io(), o = Kr(), r = Qr(), a = Ne(), l = TypeError, c = a("toPrimitive");
  t.exports = function(h, d) {
    if (!i(h) || s(h)) return h;
    var u = o(h, c), f;
    if (u) {
      if (d === void 0 && (d = "default"), f = e(u, h, d), !i(f) || s(f)) return f;
      throw new l("Can't convert object to primitive value");
    }
    return d === void 0 && (d = "number"), r(h, d);
  };
}), ro = /* @__PURE__ */ T((n, t) => {
  var e = sa(), i = io();
  t.exports = function(s) {
    var o = e(s, "string");
    return i(o) ? o : o + "";
  };
}), oa = /* @__PURE__ */ T((n, t) => {
  var e = xt(), i = Re(), s = e.document, o = i(s) && i(s.createElement);
  t.exports = function(r) {
    return o ? s.createElement(r) : {};
  };
}), ao = /* @__PURE__ */ T((n, t) => {
  var e = ke(), i = Ft(), s = oa();
  t.exports = !e && !i(function() {
    return Object.defineProperty(s("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), ra = /* @__PURE__ */ T((n) => {
  var t = ke(), e = wi(), i = Yr(), s = Qs(), o = to(), r = ro(), a = _i(), l = ao(), c = Object.getOwnPropertyDescriptor;
  n.f = t ? c : function(d, u) {
    if (d = o(d), u = r(u), l) try {
      return c(d, u);
    } catch {
    }
    if (a(d, u)) return s(!e(i.f, d, u), d[u]);
  };
}), aa = /* @__PURE__ */ T((n, t) => {
  var e = Ft(), i = Ht(), s = /#|\.prototype\./, o = function(h, d) {
    var u = a[r(h)];
    return u === c ? !0 : u === l ? !1 : i(d) ? e(d) : !!d;
  }, r = o.normalize = function(h) {
    return String(h).replace(s, ".").toLowerCase();
  }, a = o.data = {}, l = o.NATIVE = "N", c = o.POLYFILL = "P";
  t.exports = o;
}), la = /* @__PURE__ */ T((n, t) => {
  var e = Ks(), i = so(), s = cn(), o = e(e.bind);
  t.exports = function(r, a) {
    return i(r), a === void 0 ? r : s ? o(r, a) : function() {
      return r.apply(a, arguments);
    };
  };
}), ca = /* @__PURE__ */ T((n, t) => {
  var e = ke(), i = Ft();
  t.exports = e && i(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), ha = /* @__PURE__ */ T((n, t) => {
  var e = Re(), i = String, s = TypeError;
  t.exports = function(o) {
    if (e(o)) return o;
    throw new s(i(o) + " is not an object");
  };
}), da = /* @__PURE__ */ T((n) => {
  var t = ke(), e = ao(), i = ca(), s = ha(), o = ro(), r = TypeError, a = Object.defineProperty, l = Object.getOwnPropertyDescriptor, c = "enumerable", h = "configurable", d = "writable";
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
  var e = ke(), i = da(), s = Qs();
  t.exports = e ? function(o, r, a) {
    return i.f(o, r, s(1, a));
  } : function(o, r, a) {
    return o[r] = a, o;
  };
}), lo = /* @__PURE__ */ T((n, t) => {
  var e = xt(), i = jr(), s = Ks(), o = Ht(), r = ra().f, a = aa(), l = xi(), c = la(), h = ua(), d = _i();
  oo();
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
    var m = f.target, g = f.global, y = f.stat, b = f.proto, w = g ? e : y ? e[m] : e[m] && e[m].prototype, x = g ? l : l[m] || h(l, m, {})[m], v = x.prototype, S, E, _, M, A, C, R, N, P;
    for (M in p)
      S = a(g ? M : m + (y ? "." : "#") + M, f.forced), E = !S && w && d(w, M), C = x[M], E && (f.dontCallGetSet ? (P = r(w, M), R = P && P.value) : R = w[M]), A = E && R ? R : p[M], !(!S && !b && typeof C == typeof A) && (f.bind && E ? N = c(A, e) : f.wrap && E ? N = u(A) : b && o(A) ? N = s(A) : N = A, (f.sham || A && A.sham || C && C.sham) && h(N, "sham", !0), h(x, M, N), b && (_ = m + "Prototype", d(l, _) || h(l, _, {}), h(l[_], M, A), f.real && v && (S || !v[M]) && h(v, M, A)));
  };
}), fa = /* @__PURE__ */ T((n, t) => {
  var e = Math.ceil, i = Math.floor;
  t.exports = Math.trunc || function(o) {
    var r = +o;
    return (r > 0 ? i : e)(r);
  };
}), co = /* @__PURE__ */ T((n, t) => {
  var e = fa();
  t.exports = function(i) {
    var s = +i;
    return s !== s || s === 0 ? 0 : e(s);
  };
}), pa = /* @__PURE__ */ T((n, t) => {
  var e = co(), i = Math.max, s = Math.min;
  t.exports = function(o, r) {
    var a = e(o);
    return a < 0 ? i(a + r, 0) : s(a, r);
  };
}), ma = /* @__PURE__ */ T((n, t) => {
  var e = co(), i = Math.min;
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
  var e = to(), i = pa(), s = ga(), o = function(r) {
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
  var n = lo(), t = ya().includes, e = Ft(), i = ba(), s = e(function() {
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
}), ho = /* @__PURE__ */ T((n, t) => {
  var e = xt(), i = xi();
  t.exports = function(s, o) {
    var r = i[s + "Prototype"], a = r && r[o];
    if (a) return a;
    var l = e[s], c = l && l.prototype;
    return c && c[o];
  };
}), va = /* @__PURE__ */ T((n, t) => {
  wa();
  var e = ho();
  t.exports = e("Array", "includes");
}), xa = /* @__PURE__ */ T((n, t) => {
  var e = Re(), i = hn(), s = Ne()("match");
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
}), Aa = /* @__PURE__ */ T((n, t) => {
  var e = Ne()("toStringTag"), i = {};
  i[e] = "z", t.exports = String(i) === "[object z]";
}), Sa = /* @__PURE__ */ T((n, t) => {
  var e = Aa(), i = Ht(), s = hn(), o = Ne()("toStringTag"), r = Object, a = s(/* @__PURE__ */ function() {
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
  var e = Sa(), i = String;
  t.exports = function(s) {
    if (e(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return i(s);
  };
}), Ma = /* @__PURE__ */ T((n, t) => {
  var e = Ne()("match");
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
  var n = lo(), t = Vt(), e = _a(), i = vi(), s = Ca(), o = Ma(), r = t("".indexOf);
  n({
    target: "String",
    proto: !0,
    forced: !o("includes")
  }, { includes: function(l) {
    return !!~r(s(i(this)), s(e(l)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), Ta = /* @__PURE__ */ T((n, t) => {
  Ea();
  var e = ho();
  t.exports = e("String", "includes");
}), ka = /* @__PURE__ */ T((n, t) => {
  var e = Zs(), i = va(), s = Ta(), o = Array.prototype, r = String.prototype;
  t.exports = function(a) {
    var l = a.includes;
    return a === o || e(o, a) && l === o.includes ? i : typeof a == "string" || a === r || e(r, a) && l === r.includes ? s : l;
  };
}), Ra = /* @__PURE__ */ T((n, t) => {
  var e = ka();
  t.exports = e;
}), Wt = /* @__PURE__ */ $r(Ra());
function Ai(n, t) {
  let e;
  const i = n.length, s = [];
  for (e = 0; e < i; e++) s.push(t(n[e]));
  return s;
}
function Na(n, t) {
  let e;
  const i = n.length, s = [];
  for (e = 0; e < i; e++) t(n[e]) && s.push(n[e]);
  return s;
}
function bn(n) {
  return n % 360 * Math.PI / 180;
}
function uo(n) {
  return n.replace(/([A-Z])/g, function(t, e) {
    return "-" + e.toLowerCase();
  });
}
function fo(n) {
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
]), Yn = (n) => Oa.has(n.nodeName), Pa = (n, t, e = {}) => {
  const i = { ...t };
  for (const s in i) i[s].valueOf() === e[s] && delete i[s];
  Object.keys(i).length ? n.node.setAttribute("data-svgjs", JSON.stringify(i)) : (n.node.removeAttribute("data-svgjs"), n.node.removeAttribute("svgjs:data"));
}, Si = "http://www.w3.org/2000/svg", Ia = "http://www.w3.org/1999/xhtml", wn = "http://www.w3.org/2000/xmlns/", Oe = "http://www.w3.org/1999/xlink", L = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function Da() {
  return L.window;
}
var Ci = class {
};
const Xt = {}, Mi = "___SYMBOL___ROOT___";
function Ae(n, t = Si) {
  return L.document.createElementNS(t, n);
}
function tt(n, t = !1) {
  if (n instanceof Ci) return n;
  if (typeof n == "object") return vn(n);
  if (n == null) return new Xt[Mi]();
  if (typeof n == "string" && n.trim().charAt(0) !== "<") return vn(L.document.querySelector(n));
  const e = t ? L.document.createElement("div") : Ae("svg");
  return e.innerHTML = n.trim(), n = vn(e.firstElementChild), e.removeChild(e.firstElementChild), n;
}
function U(n, t) {
  return t && (t instanceof L.window.Node || t.ownerDocument && t instanceof t.ownerDocument.defaultView.Node) ? t : Ae(n);
}
function et(n) {
  if (!n) return null;
  if (n.instance instanceof Ci) return n.instance;
  if (n.nodeName === "#document-fragment") return new Xt.Fragment(n);
  let t = fo(n.nodeName || "Dom");
  return t === "LinearGradient" || t === "RadialGradient" ? t = "Gradient" : Xt[t] || (t = "Dom"), new Xt[t](n);
}
let vn = et;
function G(n, t = n.name, e = !1) {
  return Xt[t] = n, e && (Xt[Mi] = n), Vs(Object.getOwnPropertyNames(n.prototype)), n;
}
function La(n) {
  return Xt[n];
}
let Ga = 1e3;
function Ke(n) {
  return "Svgjs" + fo(n) + Ga++;
}
function po(n) {
  for (let t = n.children.length - 1; t >= 0; t--) po(n.children[t]);
  return n.id && (n.id = Ke(n.nodeName)), n;
}
function D(n, t) {
  let e, i;
  for (n = Array.isArray(n) ? n : [n], i = n.length - 1; i >= 0; i--) for (e in t) n[i].prototype[e] = t[e];
}
function $(n) {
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
function ja() {
  return this.parent().add(this.remove()), this;
}
function Ya() {
  return this.parent().add(this.remove(), 0), this;
}
function Wa(n) {
  n = tt(n), n.remove();
  const t = this.position();
  return this.parent().add(n, t), this;
}
function Xa(n) {
  n = tt(n), n.remove();
  const t = this.position();
  return this.parent().add(n, t + 1), this;
}
function qa(n) {
  return n = tt(n), n.before(this), this;
}
function Va(n) {
  return n = tt(n), n.after(this), this;
}
I("Dom", {
  siblings: za,
  position: Ba,
  next: Fa,
  prev: Ha,
  forward: $a,
  backward: Ua,
  front: ja,
  back: Ya,
  before: Wa,
  after: Xa,
  insertBefore: qa,
  insertAfter: Va
});
const mo = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Za = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Ka = /rgb\((\d+),(\d+),(\d+)\)/, Qa = /^(#[^\s]+)$/, Ja = /\)\s*,?\s*/, tl = /\s/g, Qi = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, Ji = /^rgb\(/, ts = /^(\s+)?$/, es = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, el = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, Rt = /[\s,]+/, Ei = /[MLHVCSQTAZ]/i;
function nl() {
  const n = this.attr("class");
  return n == null ? [] : n.trim().split(Rt);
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
I("Dom", {
  classes: nl,
  hasClass: il,
  addClass: sl,
  removeClass: ol,
  toggleClass: rl
});
const He = (n) => n.startsWith("--") ? n : uo(n);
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
        const s = He(i);
        e[i] = this.node.style.getPropertyValue(s);
      }
      return e;
    }
    if (typeof n == "string") return this.node.style.getPropertyValue(He(n));
    if (typeof n == "object") for (const i in n) this.node.style.setProperty(He(i), n[i] == null || ts.test(n[i]) ? "" : n[i]);
  }
  return arguments.length === 2 && this.node.style.setProperty(He(n), t == null || ts.test(t) ? "" : t), this;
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
I("Dom", {
  css: al,
  show: ll,
  hide: cl,
  visible: hl
});
function dl(n, t, e) {
  if (n == null) return this.data(Ai(Na(this.node.attributes, (i) => i.nodeName.indexOf("data-") === 0), (i) => i.nodeName.slice(5)));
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
I("Dom", { data: dl });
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
I("Dom", {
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
var vt = class W {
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
          const { c: v, h: S } = this, E = Math.PI / 180;
          f = v * Math.cos(E * S), p = v * Math.sin(E * S);
        }
        const m = (u + 16) / 116, g = f / 500 + m, y = m - p / 200, b = 16 / 116, w = 8856e-6, x = 7.787;
        t = 0.95047 * (g ** 3 > w ? g ** 3 : (g - b) / x), e = 1 * (m ** 3 > w ? m ** 3 : (m - b) / x), i = 1.08883 * (y ** 3 > w ? y ** 3 : (y - b) / x);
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
}, j = class go {
  constructor(...t) {
    this.init(...t);
  }
  clone() {
    return new go(this);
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
  return new j(n, t).transformO(this.screenCTM().inverseO());
}
function Jt(n, t, e) {
  return Math.abs(t - n) < 1e-6;
}
var O = class X {
  constructor(...t) {
    this.init(...t);
  }
  static formatTransforms(t) {
    const e = t.flip === "both" || t.flip === !0, i = t.flip && (e || t.flip === "x") ? -1 : 1, s = t.flip && (e || t.flip === "y") ? -1 : 1, o = t.skew && t.skew.length ? t.skew[0] : isFinite(t.skew) ? t.skew : isFinite(t.skewX) ? t.skewX : 0, r = t.skew && t.skew.length ? t.skew[1] : isFinite(t.skew) ? t.skew : isFinite(t.skewY) ? t.skewY : 0, a = t.scale && t.scale.length ? t.scale[0] * i : isFinite(t.scale) ? t.scale * i : isFinite(t.scaleX) ? t.scaleX * i : i, l = t.scale && t.scale.length ? t.scale[1] * s : isFinite(t.scale) ? t.scale * s : isFinite(t.scaleY) ? t.scaleY * s : s, c = t.shear || 0, h = t.rotate || t.theta || 0, d = new j(t.origin || t.around || t.ox || t.originX, t.oy || t.originY), u = d.x, f = d.y, p = new j(t.position ?? t.px ?? t.positionX ?? NaN, t.py ?? t.positionY ?? NaN), m = p.x, g = p.y, y = new j(t.translate || t.tx || t.translateX, t.ty || t.translateY), b = y.x, w = y.y, x = new j(t.relative || t.rx || t.relativeX, t.ry || t.relativeY);
    return {
      scaleX: a,
      scaleY: l,
      skewX: o,
      skewY: r,
      shear: c,
      theta: h,
      rx: x.x,
      ry: x.y,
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
    return t = t instanceof ut ? t.matrixify() : typeof t == "string" ? X.fromArray(t.split(Rt).map(parseFloat)) : Array.isArray(t) ? X.fromArray(t) : typeof t == "object" && X.isMatrixLike(t) ? t : typeof t == "object" ? new X().transform(t) : arguments.length === 6 ? X.fromArray([].slice.call(arguments)) : e, this.a = t.a != null ? t.a : e.a, this.b = t.b != null ? t.b : e.b, this.c = t.c != null ? t.c : e.c, this.d = t.d != null ? t.d : e.d, this.e = t.e != null ? t.e : e.e, this.f = t.f != null ? t.f : e.f, this;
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
    const e = X.formatTransforms(t), i = this, { x: s, y: o } = new j(e.ox, e.oy).transform(i), r = new X().translateO(e.rx, e.ry).lmultiplyO(i).translateO(-s, -o).scaleO(e.scaleX, e.scaleY).skewO(e.skewX, e.skewY).shearO(e.shear).rotateO(e.theta).translateO(s, o);
    if (isFinite(e.px) || isFinite(e.py)) {
      const a = new j(s, o).transform(r), l = isFinite(e.px) ? e.px - a.x : 0, c = isFinite(e.py) ? e.py - a.y : 0;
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
G(O, "Matrix");
function Mt() {
  if (!Mt.nodes || Mt.nodes.svg.node.ownerDocument !== L.document) {
    const n = tt().size(2, 0);
    n.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), n.attr("focusable", "false"), n.attr("aria-hidden", "true"), Mt.nodes = {
      svg: n,
      path: n.path().node
    };
  }
  return Mt.nodes.svg.node.parentNode || Mt.nodes.svg.addTo(L.document.body || L.document.documentElement), Mt.nodes;
}
function yo(n) {
  return !n.width && !n.height && !n.x && !n.y;
}
function _l(n) {
  return n === L.document || (L.document.documentElement.contains || function(t) {
    for (; t.parentNode; ) t = t.parentNode;
    return t === L.document;
  }).call(L.document.documentElement, n);
}
var J = class Xe {
  constructor(...t) {
    this.init(...t);
  }
  addOffset() {
    return this.x += L.window.pageXOffset, this.y += L.window.pageYOffset, new Xe(this);
  }
  init(t) {
    return t = typeof t == "string" ? t.split(Rt).map(parseFloat) : Array.isArray(t) ? t : typeof t == "object" ? [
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
    return yo(this);
  }
  merge(t) {
    const e = Math.min(this.x, t.x), i = Math.min(this.y, t.y), s = Math.max(this.x + this.width, t.x + t.width) - e, o = Math.max(this.y + this.height, t.y + t.height) - i;
    return new Xe(e, i, s, o);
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
      new j(this.x, this.y),
      new j(this.x2, this.y),
      new j(this.x, this.y2),
      new j(this.x2, this.y2)
    ].forEach(function(r) {
      r = r.transform(t), e = Math.min(e, r.x), i = Math.max(i, r.x), s = Math.min(s, r.y), o = Math.max(o, r.y);
    }), new Xe(e, s, i - e, o - s);
  }
};
function bo(n, t, e) {
  let i;
  try {
    if (i = t(n.node), yo(i) && !_l(n.node)) throw new Error("Element not in the dom");
  } catch {
    i = e(n);
  }
  return i;
}
function Al() {
  const e = bo(this, (i) => i.getBBox(), (i) => {
    try {
      const s = i.clone().addTo(Mt().svg).show(), o = s.node.getBBox();
      return s.remove(), o;
    } catch (s) {
      throw new Error(`Getting bbox of element "${i.node.nodeName}" is not possible: ${s.toString()}`);
    }
  });
  return new J(e);
}
function Sl(n) {
  const i = bo(this, (o) => o.getBoundingClientRect(), (o) => {
    throw new Error(`Getting rbox of element "${o.node.nodeName}" is not possible`);
  }), s = new J(i);
  return n ? s.transform(n.screenCTM().inverseO()) : s.addOffset();
}
function Cl(n, t) {
  const e = this.bbox();
  return n > e.x && t > e.y && n < e.x + e.width && t < e.y + e.height;
}
I({ viewbox: {
  viewbox(n, t, e, i) {
    return n == null ? new J(this.attr("viewBox")) : this.attr("viewBox", new J(n, t, e, i));
  },
  zoom(n, t) {
    let { width: e, height: i } = this.attr(["width", "height"]);
    if ((!e && !i || typeof e == "string" || typeof i == "string") && (e = this.node.clientWidth, i = this.node.clientHeight), !e || !i) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const s = this.viewbox(), o = e / s.width, r = i / s.height, a = Math.min(o, r);
    if (n == null) return a;
    let l = a / n;
    l === 1 / 0 && (l = Number.MAX_SAFE_INTEGER / 100), t = t || new j(e / 2 / o + s.x, i / 2 / r + s.y);
    const c = new J(s).transform(new O({
      scale: l,
      origin: t
    }));
    return this.viewbox(c);
  }
} });
G(J, "Box");
var Tt = class extends Array {
  constructor(n = [], ...t) {
    if (super(n, ...t), typeof n == "number") return this;
    this.length = 0, this.push(...n);
  }
};
D([Tt], {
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
Tt.extend = function(n) {
  n = n.reduce((t, e) => ((0, Wt.default)(ns).call(ns, e) || e[0] === "_" || (e in Array.prototype && (t["$" + e] = Array.prototype[e]), t[e] = function(...i) {
    return this.each(e, ...i);
  }), t), {}), D([Tt], n);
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
  const i = t.match(Qa);
  return i ? i[1].slice(1) : null;
}
function wo(n, t) {
  const e = `#${L.window.CSS.escape(t)}`;
  return n.nodeType === 1 && n.matches(e) ? n : n.querySelector(e);
}
function Ml(n, t) {
  const e = Wn(t);
  return e ? wo(n.getRootNode(), e) : null;
}
function Pe(n, t, e = `[${t}]`) {
  const i = n.getAttribute("id"), s = n.getRootNode();
  if (!i || wo(s, i) !== n) return new Tt();
  const o = [];
  s.nodeType === 1 && s.matches(e) && Wn(s.getAttribute(t)) === i && o.push(et(s));
  for (const r of s.querySelectorAll(e)) Wn(r.getAttribute(t)) === i && o.push(et(r));
  return new Tt(o);
}
function El(n, t) {
  return new Tt(Ai((t || L.document).querySelectorAll(n), function(e) {
    return et(e);
  }));
}
function Tl(n) {
  return El(n, this.node);
}
function kl(n) {
  return et(this.node.querySelector(n));
}
let Rl = 0;
const Xn = /* @__PURE__ */ new WeakMap(), qn = /* @__PURE__ */ new WeakMap(), Vn = () => /* @__PURE__ */ Object.create(null);
function Ti(n) {
  const t = n.getEventHolder();
  let e = Xn.get(t);
  return e || (e = Vn(), Xn.set(t, e)), e;
}
function ki(n) {
  return n.getEventTarget();
}
function Nl(n) {
  Xn.delete(n.getEventHolder());
}
function Et(n, t, e, i, s) {
  const o = e.bind(i || n), r = s || !1, a = tt(n), l = Ti(a), c = ki(a);
  t = Array.isArray(t) ? t : t.split(Rt);
  let h = qn.get(e);
  h || (h = ++Rl, qn.set(e, h)), t.forEach(function(d) {
    const u = d.split(".")[0], f = d.split(".")[1] || "*";
    l[u] = l[u] || Vn(), l[u][f] = l[u][f] || Vn(), l[u][f][h] = l[u][f][h] || [], l[u][f][h].push({
      listener: o,
      options: r
    }), c.addEventListener(u, o, r);
  });
}
function Z(n, t, e, i) {
  const s = tt(n), o = Ti(s), r = ki(s);
  typeof e == "function" && (e = qn.get(e), !e) || (t = Array.isArray(t) ? t : (t || "").split(Rt), t.forEach(function(a) {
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
        for (d in o[l][c]) Z(r, [l, c].join("."), d);
        delete o[l][c];
      }
    } else if (c)
      for (a in o) for (h in o[a]) c === h && Z(r, [a, c].join("."));
    else if (l) {
      if (o[l]) {
        for (h in o[l]) Z(r, [l, h].join("."));
        delete o[l];
      }
    } else {
      for (a in o) Z(r, a);
      Nl(s);
    }
  }));
}
function Ol(n, t, e, i) {
  const s = ki(n);
  return t instanceof L.window.Event || (t = new L.window.CustomEvent(t, {
    detail: e,
    cancelable: !0,
    ...i
  })), s.dispatchEvent(t), t;
}
var Ie = class extends Ci {
  addEventListener() {
  }
  dispatch(n, t, e) {
    return Ol(this, n, t, e);
  }
  dispatchEvent(n) {
    const t = Ti(this)[n.type];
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
    return Z(this, n, t, e), this;
  }
  on(n, t, e, i) {
    return Et(this, n, t, e, i), this;
  }
  removeEventListener() {
  }
};
G(Ie, "EventTarget");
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
    return n instanceof Array ? n : n.trim().split(Rt).map(parseFloat);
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
}, z = class mt {
  constructor(...t) {
    this.init(...t);
  }
  convert(t) {
    return new mt(this.value, t);
  }
  divide(t) {
    return t = new mt(t), new mt(this / t, this.unit || t.unit);
  }
  init(t, e) {
    return e = Array.isArray(t) ? t[1] : e, t = Array.isArray(t) ? t[0] : t, this.value = 0, this.unit = e || "", typeof t == "number" ? this.value = isNaN(t) ? 0 : isFinite(t) ? t : t < 0 ? -34e37 : 34e37 : typeof t == "string" ? (e = t.match(mo), e && (this.value = parseFloat(e[1]), e[5] === "%" ? this.value /= 100 : e[5] === "s" && (this.value *= 1e3), this.unit = e[5])) : t instanceof mt && (this.value = t.valueOf(), this.unit = t.unit), this;
  }
  minus(t) {
    return t = new mt(t), new mt(this - t, this.unit || t.unit);
  }
  plus(t) {
    return t = new mt(t), new mt(this + t, this.unit || t.unit);
  }
  times(t) {
    return t = new mt(t), new mt(this * t, this.unit || t.unit);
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
]), vo = [];
function Dl(n) {
  vo.push(n);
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
        return t = this.node.getAttribute(n), t == null ? Pl[n] : es.test(t) ? parseFloat(t) : t;
      t = vo.reduce((i, s) => s(n, i, this), t), typeof t == "number" ? t = new z(t) : Il.has(n) && vt.isColor(t) ? t = new vt(t) : t.constructor === Array && (t = new le(t)), n === "leading" ? this.leading && this.leading(t) : typeof e == "string" ? this.node.setAttributeNS(e, n, t.toString()) : this.node.setAttribute(n, t.toString()), this.rebuild && (n === "font-size" || n === "x") && this.rebuild();
    }
  }
  return this;
}
var Gt = class xo extends Ie {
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
    return new Tt(Ai(this.node.children, function(t) {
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
    return e && (i = po(i)), new this.constructor(i);
  }
  each(t, e) {
    const i = this.children();
    let s, o;
    for (s = 0, o = i.length; s < o; s++)
      t.apply(i[s], [s, i]), e && i[s].each(t, e);
    return this;
  }
  element(t, e) {
    return this.put(new xo(Ae(t), e));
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
    return this.xml(t, e, Ia);
  }
  id(t) {
    return typeof t > "u" && !this.node.id && (this.node.id = Ke(this.type)), this.attr("id", t);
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
    return this.xml(t, e, Si);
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
D(Gt, {
  attr: Ll,
  find: Tl,
  findOne: kl
});
G(Gt, "Dom");
var ut = class extends Gt {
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
    return this.x(new z(n).plus(this.x()));
  }
  dy(n = 0) {
    return this.y(new z(n).plus(this.y()));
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
    const s = new Tt();
    let o = this;
    for (; (o = o.parent()) && o.node !== L.document && o.node.nodeName !== "#document-fragment" && (s.push(o), !(!t && o.node === n || t && o.matches(n))); )
      if (i && o.node === i) return null;
    return s;
  }
  reference(n) {
    if (n = this.attr(n), !n) return null;
    const t = Ml(this.node, n);
    return t ? tt(t) : null;
  }
  root() {
    const n = this.parent(La(Mi));
    return n && n.root();
  }
  setData(n) {
    return this.dom = n, this;
  }
  size(n, t) {
    const e = Zt(this, n, t);
    return this.width(new z(e.width)).height(new z(e.height));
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
D(ut, {
  bbox: Al,
  rbox: Sl,
  inside: Cl,
  point: wl,
  ctm: vl,
  screenCTM: xl
});
G(ut, "Element");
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
    if (typeof i == "string" || i instanceof vt || vt.isRgb(i) || i instanceof ut) this.attr(n, i);
    else for (e = ue[n].length - 1; e >= 0; e--) i[ue[n][e]] != null && this.attr(ue.prefix(n, ue[n][e]), i[ue[n][e]]);
    return this;
  }, I(["Element", "Runner"], t);
});
I(["Element", "Runner"], {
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
I("radius", { radius: function(n, t = n) {
  return (this._element || this).type === "radialGradient" ? this.attr("r", new z(n)) : this.rx(n).ry(t);
} });
I("Path", {
  length: function() {
    return this.node.getTotalLength();
  },
  pointAt: function(n) {
    return new j(this.node.getPointAtLength(n));
  }
});
I(["Element", "Runner"], { font: function(n, t) {
  if (typeof n == "object") {
    for (t in n) this.font(t, n[t]);
    return this;
  }
  return n === "leading" ? this.leading(t) : n === "anchor" ? this.attr("text-anchor", t) : n === "size" || n === "family" || n === "weight" || n === "stretch" || n === "variant" || n === "style" ? this.attr("font-" + n, t) : this.attr(n, t);
} });
I("Element", [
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
    return [t[0].trim(), t[1].split(Rt).map(function(e) {
      return parseFloat(e);
    })];
  }).reverse().reduce(function(n, t) {
    return t[0] === "matrix" ? n.lmultiply(O.fromArray(t[1])) : n[t[0]].apply(n, t[1]);
  }, new O());
}
function Bl(n, t) {
  if (this === n) return this;
  if (Yn(this.node)) return this.addTo(n, t);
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
I("Element", {
  untransform: Gl,
  matrixify: zl,
  toParent: Bl,
  toRoot: Fl,
  transform: Hl
});
var ft = class _o extends ut {
  flatten() {
    return this.each(function() {
      if (this instanceof _o) return this.flatten().ungroup();
    }), this;
  }
  ungroup(t = this.parent(), e = t.index(this)) {
    return e = e === -1 ? t.children().length : e, this.each(function(i, s) {
      return s[s.length - i - 1].toParent(t, e);
    }), this.remove();
  }
};
G(ft, "Container");
var Ri = class extends ft {
  constructor(n, t = n) {
    super(U("defs", n), t);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
G(Ri, "Defs");
var at = class extends ut {
};
G(at, "Shape");
var $l = /* @__PURE__ */ he({
  cx: () => Co,
  cy: () => Mo,
  height: () => To,
  rx: () => Ni,
  ry: () => Oi,
  width: () => Eo,
  x: () => Ao,
  y: () => So
});
function Ni(n) {
  return this.attr("rx", n);
}
function Oi(n) {
  return this.attr("ry", n);
}
function Ao(n) {
  return n == null ? this.cx() - this.rx() : this.cx(n + this.rx());
}
function So(n) {
  return n == null ? this.cy() - this.ry() : this.cy(n + this.ry());
}
function Co(n) {
  return this.attr("cx", n);
}
function Mo(n) {
  return this.attr("cy", n);
}
function Eo(n) {
  return n == null ? this.rx() * 2 : this.rx(new z(n).divide(2));
}
function To(n) {
  return n == null ? this.ry() * 2 : this.ry(new z(n).divide(2));
}
var De = class extends at {
  constructor(n, t = n) {
    super(U("ellipse", n), t);
  }
  size(n, t) {
    const e = Zt(this, n, t);
    return this.rx(new z(e.width).divide(2)).ry(new z(e.height).divide(2));
  }
};
D(De, $l);
I("Container", { ellipse: $(function(n = 0, t = n) {
  return this.put(new De()).size(n, t).move(0, 0);
}) });
G(De, "Ellipse");
var ko = class extends Gt {
  constructor(n = L.document.createDocumentFragment()) {
    super(n);
  }
  xml(n, t, e) {
    if (typeof n == "boolean" && (e = t, t = n, n = null), n == null || typeof n == "function") {
      const i = new Gt(Ae("wrapper", e));
      return i.add(this.node.cloneNode(!0)), i.xml(!1, e);
    }
    return super.xml(n, !1, e);
  }
};
G(ko, "Fragment");
var Ul = /* @__PURE__ */ he({
  from: () => Ro,
  to: () => No
});
function Ro(n, t) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new z(n),
    fy: new z(t)
  }) : this.attr({
    x1: new z(n),
    y1: new z(t)
  });
}
function No(n, t) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new z(n),
    cy: new z(t)
  }) : this.attr({
    x2: new z(n),
    y2: new z(t)
  });
}
var Le = class extends ft {
  constructor(n, t) {
    super(U(n + "Gradient", typeof n == "string" ? null : n), t);
  }
  attr(n, t, e) {
    return n === "transform" && (n = "gradientTransform"), super.attr(n, t, e);
  }
  bbox() {
    return new J();
  }
  targets() {
    return Pe(this.node, "fill");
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
D(Le, Ul);
I({
  Container: { gradient(...n) {
    return this.defs().gradient(...n);
  } },
  Defs: { gradient: $(function(n, t) {
    return this.put(new Le(n)).update(t);
  }) }
});
G(Le, "Gradient");
var Se = class extends ft {
  constructor(n, t = n) {
    super(U("pattern", n), t);
  }
  attr(n, t, e) {
    return n === "transform" && (n = "patternTransform"), super.attr(n, t, e);
  }
  bbox() {
    return new J();
  }
  targets() {
    return Pe(this.node, "fill");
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
I({
  Container: { pattern(...n) {
    return this.defs().pattern(...n);
  } },
  Defs: { pattern: $(function(n, t, e) {
    return this.put(new Se()).update(e).attr({
      x: 0,
      y: 0,
      width: n,
      height: t,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
G(Se, "Pattern");
var dn = class extends at {
  constructor(t, e = t) {
    super(U("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const i = new L.window.Image();
    return Et(i, "load", function(s) {
      const o = this.parent(Se);
      this.width() === 0 && this.height() === 0 && this.size(i.width, i.height), o instanceof Se && o.width() === 0 && o.height() === 0 && o.size(this.width(), this.height()), typeof e == "function" && e.call(this, s);
    }, this), Et(i, "load error", function() {
      Z(i);
    }), this.attr("href", i.src = t, Oe);
  }
};
Dl(function(n, t, e) {
  return (n === "fill" || n === "stroke") && el.test(t) && (t = e.root().defs().image(t)), t instanceof dn && (t = e.root().defs().pattern(0, 0, (i) => {
    i.add(t);
  })), t;
});
I({ Container: { image: $(function(n, t) {
  return this.put(new dn()).size(0, 0).load(n, t);
}) } });
G(dn, "Image");
var zt = class extends le {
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
    n instanceof Array ? n = Array.prototype.concat.apply([], n) : n = n.trim().split(Rt).map(parseFloat), n.length % 2 !== 0 && n.pop();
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
}, Pi = /* @__PURE__ */ he({
  MorphArray: () => jl,
  height: () => ql,
  width: () => Xl,
  x: () => Yl,
  y: () => Wl
});
const jl = zt;
function Yl(n) {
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
var Ce = class extends at {
  constructor(n, t = n) {
    super(U("line", n), t);
  }
  array() {
    return new zt([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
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
    } : n = new zt(n).toLine(), this.attr(n));
  }
  size(n, t) {
    const e = Zt(this, n, t);
    return this.attr(this.array().size(e.width, e.height).toLine());
  }
};
D(Ce, Pi);
I({ Container: { line: $(function(...n) {
  return Ce.prototype.plot.apply(this.put(new Ce()), n[0] != null ? n : [
    0,
    0,
    0,
    0
  ]);
}) } });
G(Ce, "Line");
var Qe = class extends ft {
  constructor(n, t = n) {
    super(U("marker", n), t);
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
I({
  Container: { marker(...n) {
    return this.defs().marker(...n);
  } },
  Defs: { marker: $(function(n, t, e) {
    return this.put(new Qe()).size(n, t).ref(n / 2, t / 2).viewbox(0, 0, n, t).attr("orient", "auto").update(e);
  }) },
  marker: { marker(n, t, e, i) {
    let s = ["marker"];
    return n !== "all" && s.push(n), s = s.join("-"), n = arguments[1] instanceof Qe ? arguments[1] : this.defs().marker(t, e, i), this.attr(s, n);
  } }
});
G(Qe, "Marker");
function se(n, t) {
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
var Ii = class {
  done() {
    return !1;
  }
}, Zn = class extends Ii {
  constructor(n = me.ease) {
    super(), this.ease = Vl[n] || n;
  }
  step(n, t, e) {
    return typeof n != "number" ? e < 1 ? n : t : n + (t - n) * this.ease(e);
  }
}, Je = class extends Ii {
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
var Zl = class extends Je {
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
D(Zl, {
  duration: se("_duration", ss),
  overshoot: se("_overshoot", ss)
});
var Kl = class extends Je {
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
D(Kl, {
  windup: se("_windup"),
  p: se("P"),
  i: se("I"),
  d: se("D")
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
}, _n = "mlhvqtcsaz".split("");
for (let n = 0, t = _n.length; n < t; ++n) Kn[_n[n]] = /* @__PURE__ */ function(e) {
  return function(i, s, o) {
    if (e === "H") i[0] = i[0] + s.x;
    else if (e === "V") i[0] = i[0] + s.y;
    else if (e === "A")
      i[5] = i[5] + s.x, i[6] = i[6] + s.y;
    else for (let r = 0, a = i.length; r < a; ++r) i[r] = i[r] + (r % 2 ? s.y : s.x);
    return Kn[e](i, s, o);
  };
}(_n[n].toUpperCase());
function Jl(n) {
  return Kn[n.segment[0]](n.segment.slice(1), n.p, n.p0);
}
function Qn(n) {
  return n.segment.length && n.segment.length - 1 === Ql[n.segment[0].toUpperCase()];
}
function tc(n, t) {
  n.inNumber && Yt(n, !1);
  const e = Ei.test(t);
  if (e) n.segment = [t];
  else {
    const i = n.lastCommand, s = i.toLowerCase();
    n.segment = [s === "m" ? i === s ? "l" : "L" : i];
  }
  return n.inSegment = !0, n.lastCommand = n.segment[0], e;
}
function Yt(n, t) {
  if (!n.inNumber) throw new Error("Parser Error");
  n.number && n.segment.push(parseFloat(n.number)), n.inNumber = t, n.number = "", n.pointSeen = !1, n.hasExponent = !1, Qn(n) && Jn(n);
}
function Jn(n) {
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
    p0: new j(),
    p: new j()
  };
  for (; s.lastToken = i, i = n.charAt(e++); )
    if (!(!s.inSegment && tc(s, i))) {
      if (i === ".") {
        if (s.pointSeen || s.hasExponent) {
          Yt(s, !1), --e;
          continue;
        }
        s.inNumber = !0, s.pointSeen = !0, s.number += i;
        continue;
      }
      if (!isNaN(parseInt(i))) {
        if (s.number === "0" || ec(s)) {
          s.inNumber = !0, s.number = i, Yt(s, !0);
          continue;
        }
        s.inNumber = !0, s.number += i;
        continue;
      }
      if (ic.has(i)) {
        s.inNumber && Yt(s, !1);
        continue;
      }
      if (i === "-" || i === "+") {
        if (s.inNumber && !nc(s)) {
          Yt(s, !1), --e;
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
        if (s.inNumber) Yt(s, !1);
        else if (Qn(s)) Jn(s);
        else throw new Error("parser Error");
        --e;
      }
    }
  return s.inNumber && Yt(s, !1), s.inSegment && Qn(s) && Jn(s), s.segments;
}
function oc(n) {
  let t = "";
  for (let e = 0, i = n.length; e < i; e++)
    t += n[e][0], n[e][1] != null && (t += n[e][1], n[e][2] != null && (t += " ", t += n[e][2], n[e][3] != null && (t += " ", t += n[e][3], t += " ", t += n[e][4], n[e][5] != null && (t += " ", t += n[e][5], t += " ", t += n[e][6], n[e][7] != null && (t += " ", t += n[e][7])))));
  return t + " ";
}
var Bt = class extends le {
  bbox() {
    return Mt().path.setAttribute("d", this.toString()), new J(Mt.nodes.path.getBBox());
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
const Oo = (n) => {
  const t = typeof n;
  return t === "number" ? z : t === "string" ? vt.isColor(n) ? vt : Rt.test(n) ? Ei.test(n) ? Bt : le : mo.test(n) ? z : ti : Di.indexOf(n.constructor) > -1 ? n.constructor : Array.isArray(n) ? le : t === "object" ? Me : ti;
};
var It = class {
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
    this._type || this.type(Oo(n));
    let t = new this._type(n);
    return this._type === vt && (t = this._to ? t[this._to[4]]() : this._from ? t[this._from[4]]() : t), this._type === Me && (t = this._to ? t.align(this._to) : this._from ? t.align(this._from) : t), t = t.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(t.length)).map(Object).map(function(e) {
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
}, ve = class Po {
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
    }), Object.assign(this, Po.defaults, t), this;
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
var Me = class {
  constructor(...n) {
    this.init(...n);
  }
  align(n) {
    const t = this.values;
    for (let e = 0, i = t.length; e < i; ++e) {
      if (t[e + 1] === n[e + 1]) {
        if (t[e + 1] === vt && n[e + 7] !== t[e + 7]) {
          const r = n[e + 7], a = new vt(this.values.splice(e + 3, 5))[r]().toArray();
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
      const i = Oo(n[e]), s = new i(n[e]).toArray();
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
const Di = [
  ti,
  ve,
  Me
];
function ac(n = []) {
  Di.push(...[].concat(n));
}
function lc() {
  D(Di, {
    to(n) {
      return new It().type(this.constructor).from(this.toArray()).to(n);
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
    super(U("path", n), t);
  }
  array() {
    return this._array || (this._array = new Bt(this.attr("d")));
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
    return n == null ? this.array() : this.clear().attr("d", typeof n == "string" ? n : this._array = new Bt(n));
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
de.prototype.MorphArray = Bt;
I({ Container: { path: $(function(n) {
  return this.put(new de()).plot(n || new Bt());
}) } });
G(de, "Path");
var Io = /* @__PURE__ */ he({
  array: () => cc,
  clear: () => hc,
  move: () => dc,
  plot: () => uc,
  size: () => fc
});
function cc() {
  return this._array || (this._array = new zt(this.attr("points")));
}
function hc() {
  return delete this._array, this;
}
function dc(n, t) {
  return this.attr("points", this.array().move(n, t));
}
function uc(n) {
  return n == null ? this.array() : this.clear().attr("points", typeof n == "string" ? n : this._array = new zt(n));
}
function fc(n, t) {
  const e = Zt(this, n, t);
  return this.attr("points", this.array().size(e.width, e.height));
}
var Ge = class extends at {
  constructor(n, t = n) {
    super(U("polygon", n), t);
  }
};
I({ Container: { polygon: $(function(n) {
  return this.put(new Ge()).plot(n || new zt());
}) } });
D(Ge, Pi);
D(Ge, Io);
G(Ge, "Polygon");
var ze = class extends at {
  constructor(n, t = n) {
    super(U("polyline", n), t);
  }
};
I({ Container: { polyline: $(function(n) {
  return this.put(new ze()).plot(n || new zt());
}) } });
D(ze, Pi);
D(ze, Io);
G(ze, "Polyline");
var Be = class extends at {
  constructor(n, t = n) {
    super(U("rect", n), t);
  }
};
D(Be, {
  rx: Ni,
  ry: Oi
});
I({ Container: { rect: $(function(n, t) {
  return this.put(new Be()).size(n, t);
}) } });
G(Be, "Rect");
var An = class {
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
const B = {
  nextDraw: null,
  frames: new An(),
  timeouts: new An(),
  immediates: new An(),
  timer: () => L.window.performance || L.window.Date,
  frame(n) {
    const t = B.frames.push({ run: n });
    return B.nextDraw === null && (B.nextDraw = L.window.requestAnimationFrame(B._draw)), t;
  },
  timeout(n, t) {
    t = t || 0;
    const e = B.timer().now() + t, i = B.timeouts.push({
      run: n,
      time: e
    });
    return B.nextDraw === null && (B.nextDraw = L.window.requestAnimationFrame(B._draw)), i;
  },
  immediate(n) {
    const t = B.immediates.push(n);
    return B.nextDraw === null && (B.nextDraw = L.window.requestAnimationFrame(B._draw)), t;
  },
  cancelFrame(n) {
    n != null && B.frames.remove(n);
  },
  clearTimeout(n) {
    n != null && B.timeouts.remove(n);
  },
  cancelImmediate(n) {
    n != null && B.immediates.remove(n);
  },
  _draw(n) {
    try {
      let t = null;
      const e = B.timeouts.last();
      for (; (t = B.timeouts.shift()) && (n >= t.time ? t.run() : B.timeouts.push(t), t !== e); )
        ;
      let i = null;
      const s = B.frames.last();
      for (; i !== s && (i = B.frames.shift()); ) i.run(n);
      let o = null;
      for (; o = B.immediates.shift(); ) o();
    } finally {
      const t = B.timeouts.first() || B.frames.first() || B.immediates.first();
      B.nextDraw = t ? L.window.requestAnimationFrame(B._draw) : null;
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
var Do = class extends Ie {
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
    return B.cancelFrame(this._nextFrame), this._nextFrame = null, n ? this._stepImmediate() : this._paused ? this : (this._nextFrame = B.frame(this._step), this);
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
    B.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: n } of this._runners || [])
      n._retired = !0, n._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
I({ Element: { timeline: function(n) {
  return n == null ? (this._timeline = this._timeline || new Do(), this._timeline) : (this._timeline = n, this);
} } });
var kt = class qe extends Ie {
  constructor(t) {
    super(), this.id = qe.id++, t = t ?? me.duration, t = typeof t == "function" ? new Je(t) : t, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof t == "number" && t, this._isDeclarative = t instanceof Je, this._stepper = this._isDeclarative ? t : new Zn(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new O(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(t, e, i) {
    let s = 1, o = !1, r = 0;
    return t = t ?? me.duration, e = e ?? me.delay, i = i || "last", typeof t == "object" && !(t instanceof Ii) && (e = t.delay ?? e, i = t.when ?? i, o = t.swing || o, s = t.times ?? s, r = t.wait ?? r, t = t.duration ?? me.duration), {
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
    const s = qe.sanitise(t, e, i), o = new qe(s.duration);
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
kt.id = 0;
var ei = class {
  constructor(n = new O(), t = -1, e = !0, i = !1) {
    this.transforms = n, this.id = t, this.done = e, this._isAbsoluteTransform = i, this._transformActive = !0, this._retired = !0;
  }
};
D([kt, ei], { mergeWith(n) {
  return new ei(this._isAbsoluteTransform ? this.transforms : n.transforms.lmultiply(this.transforms), n.id, !0, n._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Lo = (n, t) => n.lmultiplyO(t), Go = (n) => n.transforms, gc = (n) => n._transformActive;
function zo(n) {
  const t = n.filter(gc);
  let e = 0;
  for (let i = 0; i < t.length; ++i) t[i]._isAbsoluteTransform && (e = i);
  return t.slice(e);
}
function yc() {
  const n = zo(this._transformationRunners.runners).map(Go).reduce(Lo, new O());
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
I({ Element: {
  animate(n, t, e) {
    const i = kt.sanitise(n, t, e), s = this.timeline();
    return new kt(i.duration).loop(i).element(this).timeline(s.play()).schedule(i.delay, i.when);
  },
  delay(n, t) {
    return this.animate(0, n, t);
  },
  _currentTransform(n) {
    const t = this._transformationRunners.runners, e = t.indexOf(n);
    return zo(t.slice(0, e + 1)).map(Go).reduce(Lo, new O());
  },
  _addRunner(n) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new O(this)), this._transformationRunners.add(n), B.cancelImmediate(this._frameId), this._frameId = B.immediate(yc.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new bc().add(new ei(new O(this))));
  }
} });
const wc = (n, t) => n.filter((e) => !(0, Wt.default)(t).call(t, e));
D(kt, {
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
    let o = new It(this._stepper).to(i), r = Object.keys(i);
    return this.queue(function() {
      o = o.from(this.element()[n](r));
    }, function(a) {
      return this.element()[n](o.at(a).valueOf()), o.done();
    }, function(a) {
      const l = wc(Object.keys(a), r);
      if (l.length && o.from() != null) {
        const h = this.element()[n](l), d = new Me(o.from()).valueOf();
        Object.assign(d, h), o.from(d);
      }
      const c = new Me(o.to()).valueOf();
      Object.assign(c, a), o.to(c), r = Object.keys(c);
    }), this._rememberMorpher(n, o), this;
  },
  zoom(n, t) {
    if (this._tryRetarget("zoom", n, t)) return this;
    let e = new It(this._stepper).to(new z(n));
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
    const s = new It(this._stepper).type(e ? ve : O), o = e ? new It(this._stepper).type(O) : s;
    let r, a, l, c, h;
    function d() {
      a = a || this.element(), r = r || jn(n, a), h = new O(t ? void 0 : a), a._addRunner(this);
    }
    function u(p) {
      t || this.clearTransform();
      const { x: m, y: g } = new j(r).transform(a._currentTransform(this)), y = {
        ...n,
        origin: [m, g]
      };
      y.relative === !0 && delete y.relative;
      let b = new O(y), w = this._isDeclarative && l ? l : h, x = s;
      if (e) {
        const S = b.decompose(m, g), E = w.decompose(m, g);
        if (!new ve(S).toArray().concat(new ve(E).toArray()).every(Number.isFinite)) x = o;
        else {
          b = S, w = E;
          const _ = b.rotate, M = w.rotate, A = [
            _ - 360,
            _,
            _ + 360
          ], C = A.map((P) => Math.abs(P - M)), R = Math.min(...C), N = C.indexOf(R);
          b.rotate = A[N];
        }
      }
      t && x === s && (i || (b.rotate = n.rotate || 0), this._isDeclarative && c && (w.rotate = c)), x.from(w), x.to(b);
      const v = x.at(p);
      return c = v.rotate, l = new O(v), this.addTransform(l), a._addRunner(this), x.done();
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
    if (t = new z(t), this._tryRetarget(n, t)) return this;
    const e = new It(this._stepper).to(t);
    let i = null;
    return this.queue(function() {
      i = this.element()[n](), e.from(i), e.to(i + t);
    }, function(s) {
      return this.element()[n](e.at(s)), e.done();
    }, function(s) {
      e.to(i + new z(s));
    }), this._rememberMorpher(n, e), this;
  },
  _queueObject(n, t) {
    if (this._tryRetarget(n, t)) return this;
    const e = new It(this._stepper).to(t);
    return this.queue(function() {
      e.from(this.element()[n]());
    }, function(i) {
      return this.element()[n](e.at(i)), e.done();
    }), this._rememberMorpher(n, e), this;
  },
  _queueNumber(n, t) {
    return this._queueObject(n, new z(t));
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
    const s = new It(this._stepper).type(this._element.MorphArray).to(n);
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
D(kt, {
  rx: Ni,
  ry: Oi,
  from: Ro,
  to: No
});
G(kt, "Runner");
var un = class extends ft {
  constructor(n, t = n) {
    super(U("svg", n), t), this.namespace();
  }
  defs() {
    return this.isRoot() ? et(this.node.querySelector("defs")) || this.put(new Ri()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof L.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: Si,
      version: "1.1"
    }).attr("xmlns:xlink", Oe, wn) : this.root().namespace();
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
I({ Container: { nested: $(function() {
  return this.put(new un());
}) } });
G(un, "Svg", !0);
var Li = class extends ft {
  constructor(n, t = n) {
    super(U("symbol", n), t);
  }
};
I({ Container: { symbol: $(function() {
  return this.put(new Li());
}) } });
G(Li, "Symbol");
var Bo = /* @__PURE__ */ he({
  amove: () => Rc,
  ax: () => Tc,
  ay: () => kc,
  build: () => Nc,
  center: () => Ec,
  cx: () => Cc,
  cy: () => Mc,
  length: () => xc,
  move: () => Sc,
  plain: () => vc,
  x: () => _c,
  y: () => Ac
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
function Ac(n, t = this.bbox()) {
  return n == null ? t.y : this.attr("y", this.attr("y") + n - t.y);
}
function Sc(n, t, e = this.bbox()) {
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
function Rc(n, t) {
  return this.ax(n).ay(t);
}
function Nc(n) {
  return this._build = !!n, this;
}
var yt = class extends at {
  constructor(n, t = n) {
    super(U("text", n), t), this.dom.leading = this.dom.leading ?? new z(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(n) {
    return n == null ? this.dom.leading : (this.dom.leading = new z(n), this.rebuild());
  }
  rebuild(n) {
    if (typeof n == "boolean" && (this._rebuild = n), this._rebuild) {
      const t = this;
      let e = 0;
      const i = this.dom.leading;
      this.each(function(s) {
        if (Yn(this.node)) return;
        const o = L.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = i * new z(o);
        this.dom.newLined && (this.attr("x", t.attr("x")), this.text() === `
` ? e += r : (this.attr("dy", s ? r + e : 0), e = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(n) {
    return this.dom = n, this.dom.leading = new z(n.leading || 1.3), this;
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
        if (t[i].nodeName === "textPath" || Yn(t[i])) {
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
D(yt, Bo);
I({ Container: {
  text: $(function(n = "") {
    return this.put(new yt()).text(n);
  }),
  plain: $(function(n = "") {
    return this.put(new yt()).plain(n);
  })
} });
G(yt, "Text");
var fn = class extends at {
  constructor(n, t = n) {
    super(U("tspan", n), t), this._build = !1;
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
    if (!(n instanceof yt)) return this;
    const t = n.index(this), e = L.window.getComputedStyle(this.node).getPropertyValue("font-size"), i = n.dom.leading * new z(e);
    return this.dy(t ? i : 0).attr("x", n.x());
  }
  text(n) {
    return n == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof n == "function" ? (this.clear().build(!0), n.call(this, this), this.build(!1)) : this.plain(n), this);
  }
};
D(fn, Bo);
I({
  Tspan: { tspan: $(function(n = "") {
    const t = new fn();
    return this._build || this.clear(), this.put(t).text(n);
  }) },
  Text: { newLine: function(n = "") {
    return this.tspan(n).newLine();
  } }
});
G(fn, "Tspan");
var pn = class extends at {
  constructor(n, t = n) {
    super(U("circle", n), t);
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
    return this.radius(new z(n).divide(2));
  }
};
D(pn, {
  x: Ao,
  y: So,
  cx: Co,
  cy: Mo,
  width: Eo,
  height: To
});
I({ Container: { circle: $(function(n = 0) {
  return this.put(new pn()).size(n).move(0, 0);
}) } });
G(pn, "Circle");
var ni = class extends ft {
  constructor(n, t = n) {
    super(U("clipPath", n), t);
  }
  remove() {
    return this.targets().forEach(function(n) {
      n.unclip();
    }), super.remove();
  }
  targets() {
    return Pe(this.node, "clip-path");
  }
};
I({
  Container: { clip: $(function() {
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
G(ni, "ClipPath");
var Fo = class extends ut {
  constructor(n, t = n) {
    super(U("foreignObject", n), t);
  }
};
I({ Container: { foreignObject: $(function(n, t) {
  return this.put(new Fo()).size(n, t);
}) } });
G(Fo, "ForeignObject");
var Ho = /* @__PURE__ */ he({
  dmove: () => Oc,
  dx: () => Pc,
  dy: () => Ic,
  height: () => Dc,
  move: () => Lc,
  size: () => Gc,
  width: () => zc,
  x: () => Bc,
  y: () => Fc
});
function Oc(n, t) {
  return this.children().forEach((e) => {
    let i;
    try {
      i = e.node instanceof Da().SVGSVGElement ? new J(e.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : e.bbox();
    } catch {
      return;
    }
    const s = new O(e), o = s.translate(n, t).transform(s.inverse()), r = new j(i.x, i.y).transform(o);
    e.dmove(r.x - i.x, r.y - i.y);
  }), this;
}
function Pc(n) {
  return this.dmove(n, 0);
}
function Ic(n) {
  return this.dmove(0, n);
}
function Dc(n, t = this.bbox()) {
  return n == null ? t.height : this.size(t.width, n, t);
}
function Lc(n = 0, t = 0, e = this.bbox()) {
  const i = n - e.x, s = t - e.y;
  return this.dmove(i, s);
}
function Gc(n, t, e = this.bbox()) {
  const i = Zt(this, n, t, e), s = i.width / e.width, o = i.height / e.height;
  return this.children().forEach((r) => {
    const a = new j(e).transform(new O(r).inverse());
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
var mn = class extends ft {
  constructor(n, t = n) {
    super(U("g", n), t);
  }
};
D(mn, Ho);
I({ Container: { group: $(function() {
  return this.put(new mn());
}) } });
G(mn, "G");
var tn = class extends ft {
  constructor(n, t = n) {
    super(U("a", n), t);
  }
  target(n) {
    return this.attr("target", n);
  }
  to(n) {
    return this.attr("href", n, Oe);
  }
};
D(tn, Ho);
I({
  Container: { link: $(function(n) {
    return this.put(new tn()).to(n);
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
      return t || (t = new tn(), this.wrap(t)), typeof n == "function" ? n.call(t, t) : t.to(n), this;
    },
    linker() {
      const n = this.parent();
      return n && n.node.nodeName.toLowerCase() === "a" ? n : null;
    }
  }
});
G(tn, "A");
var ii = class extends ft {
  constructor(n, t = n) {
    super(U("mask", n), t);
  }
  remove() {
    return this.targets().forEach(function(n) {
      n.unmask();
    }), super.remove();
  }
  targets() {
    return Pe(this.node, "mask");
  }
};
I({
  Container: { mask: $(function() {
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
G(ii, "Mask");
var $o = class extends ut {
  constructor(n, t = n) {
    super(U("stop", n), t);
  }
  update(n) {
    return (typeof n == "number" || n instanceof z) && (n = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", new z(n.offset)), this;
  }
};
I({ Gradient: { stop: function(n, t, e) {
  return this.put(new $o()).update(n, t, e);
} } });
G($o, "Stop");
function Hc(n, t) {
  if (!n) return "";
  if (!t) return n;
  let e = n + "{";
  for (const i in t) e += uo(i) + ":" + t[i] + ";";
  return e += "}", e;
}
var si = class extends ut {
  constructor(n, t = n) {
    super(U("style", n), t);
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
I("Dom", {
  style(n, t) {
    return this.put(new si()).rule(n, t);
  },
  fontface(n, t, e) {
    return this.put(new si()).font(n, t, e);
  }
});
G(si, "Style");
var Gi = class extends yt {
  constructor(n, t = n) {
    super(U("textPath", n), t);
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
I({
  Container: { textPath: $(function(n, t) {
    return n instanceof yt || (n = this.text(n)), n.path(t);
  }) },
  Text: {
    path: $(function(n, t = !0) {
      const e = new Gi();
      n instanceof de || (n = this.defs().path(n)), e.attr("href", "#" + n, Oe);
      let i;
      if (t) for (; i = this.node.firstChild; ) e.node.appendChild(i);
      return this.put(e);
    }),
    textPath() {
      return this.findOne("textPath");
    }
  },
  Path: {
    text: $(function(n) {
      return n instanceof yt || (n = new yt().addTo(this.parent()).text(n)), n.path(this);
    }),
    targets() {
      return Pe(this.node, "href", "textPath");
    }
  }
});
Gi.prototype.MorphArray = Bt;
G(Gi, "TextPath");
var Uo = class extends at {
  constructor(n, t = n) {
    super(U("use", n), t);
  }
  use(n, t) {
    return this.attr("href", (t || "") + "#" + n, Oe);
  }
};
I({ Container: { use: $(function(n, t) {
  return this.put(new Uo()).use(n, t);
}) } });
G(Uo, "Use");
const zi = tt;
D([
  un,
  Li,
  dn,
  Se,
  Qe
], st("viewbox"));
D([
  Ce,
  ze,
  Ge,
  de
], st("marker"));
D(yt, st("Text"));
D(de, st("Path"));
D(Ri, st("Defs"));
D([yt, fn], st("Tspan"));
D([
  Be,
  De,
  Le,
  kt
], st("radius"));
D(Ie, st("EventTarget"));
D(Gt, st("Dom"));
D(ut, st("Element"));
D(at, st("Shape"));
D([ft, ko], st("Container"));
D(Le, st("Gradient"));
D(kt, st("Runner"));
Tt.extend(Ur());
ac([
  z,
  vt,
  J,
  O,
  le,
  zt,
  Bt,
  j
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
    Et(window, e, this.drag, this, { passive: !1 }), Et(window, i, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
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
    }), Z(window, "mousemove.drag"), Z(window, "touchmove.drag"), Z(window, "mouseup.drag"), Z(window, "touchend.drag"), this.init(!0);
  }
};
D(ut, { draggable(n = !0) {
  return (this.remember("_draggable") || new $c(this)).init(n), this;
} });
var fe = (n) => n.touches || [{
  clientX: n.clientX,
  clientY: n.clientY
}];
D(un, { panZoom(n) {
  if (this.off(".panZoom"), n === !1) return this;
  n = n ?? {};
  const t = n.zoomFactor ?? 2, e = n.zoomMin ?? Number.MIN_VALUE, i = n.zoomMax ?? Number.MAX_VALUE, s = n.wheelZoom ?? !0, o = n.pinchZoom ?? !0, r = n.panning ?? !0, a = n.panButton ?? 0, l = n.oneFingerPan ?? !1, c = n.margins ?? !1, h = n.wheelZoomDeltaModeLinePixels ?? 17, d = n.wheelZoomDeltaModeScreenPixels ?? 53;
  let u, f, p = !1;
  const m = this.viewbox(), g = (_) => {
    if (!c) return _;
    const { top: M, left: A, bottom: C, right: R } = c, { width: N, height: P } = this.attr(["width", "height"]), k = this.node.preserveAspectRatio.baseVal;
    let H = 0, q = 0, ot = 0, pt = 0;
    if (k.align !== k.SVG_PRESERVEASPECTRATIO_NONE) {
      const lt = N / P, $t = m.width / m.height;
      if ($t !== lt) {
        const Kt = k.meetOrSlice !== k.SVG_MEETORSLICE_SLICE, St = lt > $t ? "width" : "height", Zi = St === "width", Ki = Kt && Zi || !Kt && !Zi, Dr = Ki ? lt / $t : $t / lt, Pt = _[St] - _[St] * Dr;
        Ki ? k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? (H = Pt / 2, q = -Pt / 2) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMAX ? q = -Pt : (k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (H = Pt) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMID || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (ot = Pt / 2, pt = -Pt / 2) : k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMIN || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? pt = -Pt : (k.align === k.SVG_PRESERVEASPECTRATIO_XMINYMAX || k.align === k.SVG_PRESERVEASPECTRATIO_XMIDYMAX || k.align === k.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (ot = Pt);
      }
    }
    const _t = m.width + m.x - A - H, bt = m.x + R - _.width - q, At = m.height + m.y - M - ot, Ot = m.y + C - _.height - pt;
    return _.x = Math.min(_t, Math.max(bt, _.x)), _.y = Math.min(At, Math.max(Ot, _.y)), _;
  }, y = function(_) {
    _.preventDefault();
    let M;
    switch (_.deltaMode) {
      case 1:
        M = _.deltaY * h;
        break;
      case 2:
        M = _.deltaY * d;
        break;
      default:
        M = _.deltaY;
    }
    let A = Math.pow(1 + t, -1 * M / 100) * this.zoom();
    const C = this.point(_.clientX, _.clientY);
    if (A > i && (A = i), A < e && (A = e), this.dispatch("zoom", {
      level: A,
      focus: C
    }).defaultPrevented) return this;
    if (this.zoom(A, C), c) {
      const R = g(this.viewbox());
      this.viewbox(R);
    }
    this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: C
    });
  }, b = function(_) {
    if (f = fe(_), f.length < 2) {
      r && l && v.call(this, _);
      return;
    }
    r && l && S.call(this, _), _.preventDefault(), !this.dispatch("pinchZoomStart", { event: _ }).defaultPrevented && (this.off("touchstart.panZoom", b), p = !0, Et(document, "touchmove.panZoom", x, this, { passive: !1 }), Et(document, "touchend.panZoom", w, this, { passive: !1 }));
  }, w = function(_) {
    _.preventDefault();
    const M = fe(_);
    M.length > 1 || (p = !1, this.dispatch("pinchZoomEnd", { event: _ }), Z(document, "touchmove.panZoom", x), Z(document, "touchend.panZoom", w), this.on("touchstart.panZoom", b), M.length && r && l && v.call(this, _));
  }, x = function(_) {
    _.preventDefault();
    const M = fe(_), A = this.zoom();
    let C = Math.sqrt(Math.pow(f[0].clientX - f[1].clientX, 2) + Math.pow(f[0].clientY - f[1].clientY, 2)) / Math.sqrt(Math.pow(M[0].clientX - M[1].clientX, 2) + Math.pow(M[0].clientY - M[1].clientY, 2));
    (A < e && C > 1 || A > i && C < 1) && (C = 1);
    const R = {
      x: M[0].clientX + 0.5 * (M[1].clientX - M[0].clientX),
      y: M[0].clientY + 0.5 * (M[1].clientY - M[0].clientY)
    }, N = {
      x: f[0].clientX + 0.5 * (f[1].clientX - f[0].clientX),
      y: f[0].clientY + 0.5 * (f[1].clientY - f[0].clientY)
    }, P = this.point(R.x, R.y), k = this.point(2 * R.x - N.x, 2 * R.y - N.y), H = new J(this.viewbox()).transform(new O().translate(-k.x, -k.y).scale(C, 0, 0).translate(P.x, P.y));
    g(H), this.viewbox(H), f = M, this.dispatch("zoom", {
      box: H,
      focus: k
    }), this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: k
    });
  }, v = function(_) {
    _.type.indexOf("mouse") > -1 && _.button !== a && _.which !== a + 1 || (f = fe(_), !p && (this.dispatch("panStart", { event: _ }).defaultPrevented || (_.preventDefault(), this.off("mousedown.panZoom", v), u = {
      x: f[0].clientX,
      y: f[0].clientY
    }, Et(document, "touchmove.panZoom mousemove.panZoom", E, this, { passive: !1 }), Et(document, "touchend.panZoom mouseup.panZoom", S, this, { passive: !1 }))));
  }, S = function(_) {
    _.preventDefault(), Z(document, "touchmove.panZoom mousemove.panZoom", E), Z(document, "touchend.panZoom mouseup.panZoom", S), this.on("mousedown.panZoom", v), this.dispatch("panEnd", { event: _ });
  }, E = function(_) {
    _.preventDefault();
    const M = fe(_), A = {
      x: M[0].clientX,
      y: M[0].clientY
    }, C = this.point(A.x, A.y), R = this.point(u.x, u.y), N = [R.x - C.x, R.y - C.y];
    if (!N[0] && !N[1]) return;
    const P = new J(this.viewbox()).transform(new O().translate(N[0], N[1]));
    u = A, g(P), !this.dispatch("panning", {
      box: P,
      event: _
    }).defaultPrevented && this.viewbox(P);
  };
  return s && this.on("wheel.panZoom", y, this, { passive: !1 }), o && this.on("touchstart.panZoom", b, this, { passive: !1 }), r && this.on("mousedown.panZoom", v, this, { passive: !1 }), this;
} });
const $e = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function jo(n, t, e, i, s = 20) {
  const o = t[0] - n[0], r = t[1] - n[1], a = n[0] < e[0], l = n[1] < e[1], c = t[0] < i[0], h = t[1] < i[1];
  if (Math.abs(o) <= $e.snap && Math.abs(r) > $e.snap) {
    const u = (n[0] + t[0]) / 2;
    return [[u, n[1]], [u, t[1]]];
  }
  if (Math.abs(r) <= $e.snap && Math.abs(o) > $e.snap) {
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
async function Yo(n, { pause: t = jc, now: e = Yc, budget: i = Uc } = {}) {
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
function Wo() {
  return Sn || (Sn = import("./canvas-handles-BPwDRYMd.mjs").then((n) => oi = n)), Sn;
}
function Wc() {
  const n = [...ri];
  if (ri.clear(), !!n.length)
    return Yo(n.map((t) => () => {
      t.showHandles && t.connector?.node?.isConnected && t.update();
    }));
}
function rs(n, t) {
  if (oi) return oi.updateHandles(n, t);
  n.showHandles && (ri.add(n), Wo().then(Wc, (e) => console.warn("[slatebox] a line's end handles could not load", e)));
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
let en = null, Cn = null;
const ai = /* @__PURE__ */ new Set();
function qo() {
  return Cn || (Cn = import("./canvas-orthoRoute-DCGHJ-kX.mjs").then(async (n) => {
    en = n;
    const t = [...ai];
    return ai.clear(), await Yo(t), n;
  })), Cn;
}
function Xc(n) {
  en || ai.add(n);
}
function qc(n) {
  return en ? en.orthogonalPoints(n) : (qo(), { points: jo(n.start, n.end, n.c1, n.c2, n.curveRadius), routed: null });
}
Xo(globalThis, () => {
  qo().catch(() => {
  }), Wo().catch(() => {
  });
});
function Vc(n) {
  const t = n.p1, e = n.p2, i = n.c1, s = n.c2;
  let o;
  if (n.type === "curved") {
    const l = e[0] - t[0], c = e[1] - t[1], h = Math.sqrt(l * l + c * c);
    if (h < 1)
      return [["M", t[0], t[1]], ["L", e[0], e[1]]];
    const d = (b, w, x, v) => {
      const S = Math.sqrt(b * b + w * w);
      if (S > 1e-4) return [b / S, w / S];
      const E = Math.sqrt(x * x + v * v) || 1;
      return [x / E, v / E];
    }, u = n.sourceAnchored && n.sourceNormal && n.sourceNormal() || d(t[0] - i[0], t[1] - i[1], l, c), f = n.targetAnchored && n.targetNormal && n.targetNormal() || d(e[0] - s[0], e[1] - s[1], -l, -c), p = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, m = Math.max(20, h * (0.12 + p * 0.55)), g = [t[0] + u[0] * m, t[1] + u[1] * m], y = [e[0] + f[0] * m, e[1] + f[1] * m];
    if (n.lineCurveType === "quadratic") {
      const b = [(g[0] + y[0]) / 2, (g[1] + y[1]) / 2];
      o = [
        ["M", t[0], t[1]],
        ["Q", b[0], b[1], e[0], e[1]]
      ];
    } else
      o = [
        ["M", t[0], t[1]],
        ["C", g[0], g[1], y[0], y[1], e[0], e[1]]
      ];
  } else if (n.type === "orthogonal") {
    const l = n.obstacles;
    let c = { points: jo(t, e, i, s, n.curveRadius), routed: null };
    l && n.sourceBox && n.targetBox && (c = qc({
      source: n.sourceBox,
      target: n.targetBox,
      start: t,
      end: e,
      c1: i,
      c2: s,
      curveRadius: n.curveRadius,
      boxes: l,
      startPinned: !!n.startPinned,
      endPinned: !!n.endPinned
    }));
    const h = c.points.map((d) => [d[0], d[1]]);
    if (c.routed && n.settle) {
      const d = (u, f, p, m) => {
        const g = n.settle(p, m);
        if (!g || !isFinite(g[0]) || !isFinite(g[1])) return;
        const y = m === "left" || m === "right";
        h[u] = y ? [g[0], h[f][1]] : [h[f][0], g[1]];
      };
      c.routed.startMoved && h.length > 1 && d(0, 1, "source", c.routed.startSide), c.routed.endMoved && h.length > 1 && d(h.length - 1, h.length - 2, "target", c.routed.endSide);
    }
    o = h.map((d, u) => [u === 0 ? "M" : "L", d[0], d[1]]);
  } else
    o = [
      ["M", t[0], t[1]],
      ["L", e[0], e[1]]
    ];
  const r = n.markerSourceSize;
  if (r && o && o.length >= 2 && Math.hypot(e[0] - t[0], e[1] - t[1]) > r * 1.5) {
    const c = o[0], h = o[1], d = c[c.length - 2], u = c[c.length - 1];
    let f = h[1] - d, p = h[2] - u;
    const m = Math.hypot(f, p);
    m > 1e-3 && (f /= m, p /= m, c[c.length - 2] = d + f * r, c[c.length - 1] = u + p * r, (h[0] === "C" || h[0] === "Q") && (h[1] += f * r, h[2] += p * r));
  }
  const a = n.markerTargetSize;
  if (a && o && o.length >= 2 && Math.hypot(e[0] - t[0], e[1] - t[1]) > a * 1.5) {
    const c = o[o.length - 1], h = c[c.length - 2], d = c[c.length - 1];
    let u, f;
    if (c[0] === "C")
      u = c[3], f = c[4];
    else {
      const y = o[o.length - 2];
      u = y[y.length - 2], f = y[y.length - 1];
    }
    let p = h - u, m = d - f;
    const g = Math.hypot(p, m);
    g > 1e-3 && (p /= g, m /= g, c[c.length - 2] = h - p * a, c[c.length - 1] = d - m * a, c[0] === "C" && (c[3] -= p * a, c[4] -= m * a));
  }
  return o;
}
const xe = 2 * Math.PI;
function it(n, t) {
  return { x: n, y: t };
}
function wt(n, t, e) {
  return it(n.x + (t.x - n.x) * e, n.y + (t.y - n.y) * e);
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
  const m = u * u + f * f, g = (o === r ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), y = g * f, b = -g * u, w = it(e * l, e * c), x = it(-i * c, i * l), v = it(
    (n.x + t.x) / 2 + y * w.x + b * x.x,
    (n.y + t.y) / 2 + y * w.y + b * x.y
  ), S = Math.atan2(f - b, u - y);
  let E = Math.atan2(-f - b, -u - y) - S;
  return r && E < 0 && (E += xe), !r && E > 0 && (E -= xe), { kind: "arc", start: n, end: t, center: v, axisX: w, axisY: x, angle: S, sweep: E };
}
function Bi(n) {
  const t = [];
  let e = it(0, 0), i = e, s, o;
  for (const r of new Bt(n)) {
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
        h = _e(e, s ? wt(s, e, 2) : e, c(0), c(2));
        break;
      case "Q":
      case "T": {
        const u = c(a === "Q" ? 2 : 0);
        d = a === "Q" ? c(0) : o ? wt(o, e, 2) : e, h = _e(e, wt(e, d, 2 / 3), wt(u, d, 2 / 3), u);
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
function Fi(n, t) {
  return it(
    n.center.x + n.axisX.x * Math.cos(t) + n.axisY.x * Math.sin(t),
    n.center.y + n.axisX.y * Math.cos(t) + n.axisY.y * Math.sin(t)
  );
}
function as(n, t) {
  return it(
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
  const e = wt(n.start, n.first, t), i = wt(n.first, n.second, t), s = wt(n.second, n.end, t);
  return wt(wt(e, i, t), wt(i, s, t), t);
}
function Zo(n) {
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
          for (const l of Kc(r.start[a], r.first[a], r.second[a], r.end[a]))
            l > 0 && l < 1 && o(Vo(r, l));
        else {
          const l = Math.atan2(r.axisY[a], r.axisX[a]);
          for (const c of [l, l + Math.PI])
            (Math.sign(r.sweep) * (c - r.angle) % xe + xe) % xe <= Math.abs(r.sweep) && o(Fi(r, c));
        }
    }
  return { x: t, y: e, x2: i, y2: s, width: i - t, height: s - e, cx: (t + i) / 2, cy: (e + s) / 2 };
}
function Ko(n) {
  return Zo(Bi(n));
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
    const a = n.angle + r * e, l = a + e, c = r === t - 1 ? n.end : Fi(n, l), h = as(n, a), d = as(n, l), u = _e(
      s,
      it(s.x + i * h.x, s.y + i * h.y),
      it(c.x - i * d.x, c.y - i * d.y),
      c
    );
    return s = c, u;
  });
}
function th(n, t) {
  const e = Bi(n), i = Zo(e), s = Qc(t, it(i.cx, i.cy)), o = (r) => new j(r.x, r.y).transform(s).toArray().join(",");
  return e.map((r) => r.kind === "move" ? "M" + o(r.end) : (r.kind === "arc" ? Jc(r) : [r]).map((l) => "C" + [l.first, l.second, l.end].map(o).join(",")).join("")).join("");
}
function Qo(n, t = 8) {
  const e = [];
  let i = 0;
  for (const s of Bi(n)) {
    if (s.kind === "move") {
      i++;
      continue;
    }
    for (let o = 0; o <= t; o++) {
      const r = o / t;
      e.push(s.kind === "cubic" ? Vo(s, r) : Fi(s, s.angle + s.sweep * r));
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
function dt(n, t, e) {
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
function Hi(n, t, e) {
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
function Ee(n) {
  const t = qt(n);
  return dt(n, t.cx, t.cy);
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
      e.querySelectorAll("svg path:not([data-node-background-path])").forEach((x) => {
        if (typeof x.getTotalLength == "function")
          try {
            const v = x.getBBox(), S = v.width * v.height;
            S > w && (w = S, i = x);
          } catch {
          }
      });
    }
    if (!i || typeof i.getTotalLength != "function") return null;
    let s = i.ownerSVGElement;
    for (; s && s.ownerSVGElement; ) s = s.ownerSVGElement;
    const o = sh(i), r = s && s.getScreenCTM && s.getScreenCTM();
    if (!s || !o || !r) return null;
    const a = r.inverse().multiply(o), [l, c] = Ee(n), h = t[0] - l, d = t[1] - c, u = Math.sqrt(h * h + d * d) || 1, f = h / u, p = d / u;
    let m = null, g = -1 / 0;
    const y = i.getAttribute("d");
    let b = i.__outlineSamples;
    (!b || i.__outlineLen !== y) && (b = ih(y), i.__outlineSamples = b, i.__outlineLen = y);
    for (const { x: w, y: x } of b) {
      const v = a.a * w + a.c * x + a.e, S = a.b * w + a.d * x + a.f;
      if (!isFinite(v) || !isFinite(S)) continue;
      const E = v - l, _ = S - c, M = E * f + _ * p, A = Math.abs(E * p - _ * f), C = M - A * 1.5;
      C > g && (g = C, m = [v, S]);
    }
    return m;
  } catch {
    return null;
  }
}
function oe(n, t) {
  const e = oh(n, t);
  if (e && isFinite(e[0]) && isFinite(e[1])) {
    const g = qt(n), [y, b] = dt(n, g.cx, g.cy), w = Math.max(g.width, g.height, 1) * 3;
    if (Math.hypot(e[0] - y, e[1] - b) <= w)
      return e;
  }
  const i = qt(n), [s, o] = Hi(n, t[0], t[1]), r = i.cx, a = i.cy, l = s - r, c = o - a, h = Math.sqrt(l * l + c * c);
  if (h === 0)
    return dt(n, r, a);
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
    const g = i.x, y = i.x + i.width, b = i.y, w = i.y + i.height, x = [];
    if (d !== 0) {
      const v = (g - r) / d, S = a + v * u;
      S >= b && S <= w && v > 0 && x.push([g, S, v]);
    }
    if (d !== 0) {
      const v = (y - r) / d, S = a + v * u;
      S >= b && S <= w && v > 0 && x.push([y, S, v]);
    }
    if (u !== 0) {
      const v = (b - a) / u, S = r + v * d;
      S >= g && S <= y && v > 0 && x.push([S, b, v]);
    }
    if (u !== 0) {
      const v = (w - a) / u, S = r + v * d;
      S >= g && S <= y && v > 0 && x.push([S, w, v]);
    }
    x.length > 0 ? (x.sort(function(v, S) {
      return v[2] - S[2];
    }), f = [x[0][0], x[0][1]]) : f = [r, a];
  }
  const [p, m] = dt(n, f[0], f[1]);
  return isNaN(p) || isNaN(m) || !isFinite(p) || !isFinite(m) ? dt(n, r, a) : [p, m];
}
function ls(n, t) {
  const e = qt(n), i = e.x + (t.x != null ? t.x : 0.5) * e.width, s = e.y + (t.y != null ? t.y : 0.5) * e.height, [o, r] = dt(n, i, s);
  return isNaN(o) || isNaN(r) || !isFinite(o) || !isFinite(r) ? Ee(n) : [o, r];
}
function cs(n, t) {
  try {
    const e = qt(n);
    if (!e || !e.width || !e.height) return null;
    const [i, s] = Hi(n, t[0], t[1]), o = (i - e.x) / e.width, r = (s - e.y) / e.height, a = o, l = 1 - o, c = r, h = 1 - r, d = Math.min(a, l, c, h);
    let u = 0, f = 0;
    d === a ? u = -1 : d === l ? u = 1 : d === c ? f = -1 : f = 1;
    const p = dt(n, e.cx, e.cy), m = dt(n, e.cx + u, e.cy + f), g = m[0] - p[0], y = m[1] - p[1], b = Math.hypot(g, y);
    return b > 1e-4 ? [g / b, y / b] : null;
  } catch {
    return null;
  }
}
function hs(n) {
  try {
    const t = qt(n);
    if (!t || !(t.width > 0) || !(t.height > 0)) return null;
    const e = [
      dt(n, t.x, t.y),
      dt(n, t.x + t.width, t.y),
      dt(n, t.x, t.y + t.height),
      dt(n, t.x + t.width, t.y + t.height)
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
  const e = Ee(n.source), i = Ee(n.target);
  n.sourceAnchor ? t.point1 = ls(n.source, n.sourceAnchor) : n.sourceAttach === "center" ? t.point1 = e : t.point1 = oe(n.source, i), n.targetAnchor ? t.point2 = ls(n.target, n.targetAnchor) : n.targetAttach === "center" ? t.point2 = i : t.point2 = oe(n.target, e);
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
    sourceNormal: () => cs(n.source, s),
    targetNormal: () => cs(n.target, o),
    lineCurviness: n.lineCurviness,
    lineCurveType: n.lineCurveType,
    curveRadius: n.curveRadius,
    obstacles: a,
    sourceBox: a ? hs(n.source) : null,
    targetBox: a ? hs(n.target) : null,
    startPinned: !!n.sourceAnchor || n.sourceAttach === "center",
    endPinned: !!n.targetAnchor || n.targetAttach === "center",
    settle: (l, c) => l === "source" ? oe(n.source, r(c, e)) : oe(n.target, r(c, i)),
    markerSourceSize: n.markerSource && n.markerSource.size,
    markerTargetSize: n.markerTarget && n.markerTarget.size
  });
}
const li = "data-sb-ids", ah = () => "s" + Math.random().toString(36).slice(2, 8), Jo = (n) => (n?.node ?? n)?.closest?.(`[${li}]`)?.getAttribute(li) ?? "", ds = /* @__PURE__ */ new WeakMap();
function lh(n) {
  const e = (typeof n?.root == "function" ? n.root() : null)?.node, i = e ? ds.get(e) : null;
  if (i?.node?.parentNode && e.contains(i.node)) return i;
  const s = n.defs();
  return e && s?.node && ds.set(e, s), s;
}
function us(n, t, e, i, s, o) {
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
function nn(n, t, e, i) {
  return i && (n.markers = i), n.markerSourceType = t || "null", n.markerTargetType = e || "null", n.markerSource && (n.markerSource.element.remove(), n.connector.attr("marker-start", null)), n.markerTarget && (n.markerTarget.element.remove(), n.connector.attr("marker-end", null)), t && t !== "null" ? (n.markerSource = us(
    t,
    0,
    !0,
    n.strokeWidth,
    n.markers || i,
    n.color
  ), n.connector.attr("marker-start", "url(#" + n.markerSource.id + ")")) : n.markerSource = null, e && e !== "null" ? (n.markerTarget = us(
    e,
    0,
    !1,
    n.strokeWidth,
    n.markers || i,
    n.color
  ), n.connector.attr("marker-end", "url(#" + n.markerTarget.id + ")")) : n.markerTarget = null, n;
}
function ch(n, t, e) {
  return n.markerSourceType = t || "null", n.markerTargetType = e || "null", nn(n, n.markerSourceType, n.markerTargetType), n;
}
function hh(n, t) {
  return n.strokeWidth = t || 2, n.connector.attr("stroke-width", n.strokeWidth), nn(n, n.markerSourceType, n.markerTargetType), n;
}
function fs(n, t) {
  n.color = t, n.connector.stroke(t).attr("stroke-width", n.strokeWidth), n.markerSource && n.markerSource.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  }), n.markerTarget && n.markerTarget.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  });
}
const sn = "data-sb-culled", Mn = { active: 0 }, tr = (n, t) => Mn.active && Mn.all ? Mn.all(n, t) : t(), ye = (n, t) => tr([n], t);
function dh(n) {
  let t = null, e = null, i = !1, s = !1, o = null;
  const r = () => e || (e = import("./canvas-viewCull-D_OODJw3.mjs").then(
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
const ae = (n) => n?.button > 0 || !!n?.ctrlKey && /^Mac/.test(navigator.platform);
function ht(n, t) {
  return n && typeof n[t] == "function";
}
function uh(n, t) {
  t.current && t.current !== n && er(t.current), t.current = n, n.isSelected = !0, n.showHandles = !0, n.update();
}
function er(n) {
  n.isSelected = !1, n.showHandles = !1, n.update();
}
function fh(n, t) {
  let e = null;
  const i = 5;
  function s(a) {
    if (ae(a)) {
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
function ph(n, t) {
  return n.showHandles = t, n.update(), n;
}
function mh(n, t) {
  ["straight", "curved", "orthogonal"].indexOf(t) != -1 && n.type != t && (n.type = t, n.update());
}
function gh(n, t) {
  return t = t || {}, ht(n.source, "select") ? n.source.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), ht(n.target, "select") ? n.target.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), n;
}
function yh(n, t) {
  return ht(n.source, "draggable") ? n.source.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), ht(n.target, "draggable") ? n.target.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), n;
}
function bh(n, t) {
  return t = t || {}, ht(n.source, "resize") ? n.source.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), ht(n.target, "resize") ? n.target.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), n;
}
function wh(n, t, e, i, s) {
  return t = t || {}, i = i || {}, ht(n.source, "draggable") && ht(n.target, "draggable"), ht(n.source, "select") && ht(n.target, "select"), ht(n.source, "resize") && ht(n.target, "resize"), yh(n), gh(n, t), bh(n, i), n;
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
const Tn = { current: null };
function vh(n, t) {
  const e = {};
  t === void 0 && (t = n, n = {}), Ut = n.container || this.parent() || Ut;
  const i = this;
  if (En = n.markers || this.parent() || En, e.container = Ut, e.source = i, e.target = t, e.type = n.type || "straight", e.strokeWidth = n.strokeWidth || 2, e.color = n.color || "#000000", e.clickAreaWidth = n.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = n.debugMode || !1, n.connector) {
    const d = zi.find(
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
  e.connector || (e.connector = Ut.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth)), e.hitArea = Ut.path().attr({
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
    return rh(d || e);
  }, i.cons = i.cons || [], i.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e);
  const s = (d) => tr([e.source?.node, e.target?.node, e.connector?.node], d);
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
  nn(e, e.markerSourceType, e.markerTargetType, En), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(d, u, f) {
    return nn(e, d, u, f);
  }, e.setMarkerSettings = function(d, u) {
    return ch(e, d, u);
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
    e.label ? e.label.text(e.labelText) : (e.labelBg = Ut.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = Ut.text(e.labelText).attr({
      "font-size": 13,
      "font-family": "Arial, sans-serif",
      fill: "#333333",
      "text-anchor": "middle",
      "pointer-events": "none"
    })), e.positionLabel();
  }, e.setStrokeWidth = function(d) {
    return hh(e, d);
  }, e.setConnectorColor = function(d) {
    return fs(e, d), e;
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
      const p = Ee(f), m = oe(u, p), g = Hi(u, m[0], m[1]), y = qt(u);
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
    uh(e, Tn);
  }, e.deselectConnector = function() {
    er(e), Tn.current === e && (Tn.current = null);
  }, e.setHandleVisibility = function(d) {
    return ph(e, d);
  }, e.setType = function(d) {
    mh(e, d);
  }, e.makeInteractive = function(d, u, f) {
    return wh(e, d, u, f);
  }, fh(e), e.update(), e.obstacles && Xc(() => {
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
  return e._sourceUpdateFunction = c, e._targetUpdateFunction = h, i.on("dragmove", c), t.on("dragmove", h), i.on("beforedrag", c), i.on("dragstart", c), i.on("dragend", c), t.on("beforedrag", h), t.on("dragstart", h), t.on("dragend", h), i.on("resize", c), t.on("resize", h), i.on("rotate", c), t.on("rotate", h), i.on("transform", c), t.on("transform", h), e.updateConnector = l, fs(e, e.color), e;
}
D(ut, {
  connectable: vh,
  makeConnectableAndInteractive: function(n, t, e, i) {
    const s = this.connectable(n, t);
    return s.makeInteractive(e, i), s;
  }
});
let be = null, kn = null, ps = !1;
function ms() {
  return kn ?? (kn = import("./canvas-ResizeRotate-DORVWxuw.mjs").then(
    (n) => be = n,
    (n) => {
      throw kn = null, console.warn("[slatebox] a note's resize and rotate handles could not load", n), n;
    }
  )), kn;
}
class xh {
  constructor(t, e = {}) {
    this.real = null, this.wanted = !1, this.node = t, this.options = { ...e }, be ? this.real = new be.ResizeRotate(t, e) : ps || (ps = !0, Xo(globalThis, () => void ms().catch(() => {
    })));
  }
  here() {
    return !this.real && be && this.node && (this.real = new be.ResizeRotate(this.node, this.options)), this.real;
  }
  whenHere(t) {
    const e = this.here();
    if (e) return t(e);
    ms().then(() => {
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
const _h = 0.25, ci = 0.05, Lt = (n) => Math.round(n * 1e4) / 1e4, ce = (n) => Math.max(0, Math.min(1, n));
function nr(n, t) {
  if (!Number.isFinite(n) || !Number.isFinite(t)) return null;
  const e = ce(n), i = ce(t);
  return !(n < 0 || n > 1 || t < 0 || t > 1) && Math.min(e, 1 - e, i, 1 - i) >= _h ? null : Te({ x: e, y: i });
}
function Te(n) {
  const t = ce(n.x), e = ce(n.y), i = [t, 1 - t, e, 1 - e], s = Math.min(...i);
  return s === i[0] ? { x: 0, y: Lt(e) } : s === i[1] ? { x: 1, y: Lt(e) } : s === i[2] ? { x: Lt(t), y: 0 } : { x: Lt(t), y: 1 };
}
function Ah(n, t, e = ci) {
  const i = {
    ArrowLeft: [-e, 0],
    ArrowRight: [e, 0],
    ArrowUp: [0, -e],
    ArrowDown: [0, e]
  }, [s, o] = i[t] || [0, 0], r = Te(n), a = { x: ce(Lt(r.x + s)), y: ce(Lt(r.y + o)) };
  return a.x === 0 || a.x === 1 || a.y === 0 || a.y === 1 ? a : r;
}
function ir(n, t, e) {
  if (!e) return { ...n };
  const i = e * Math.PI / 180, s = n.x - t.x, o = n.y - t.y;
  return { x: t.x + s * Math.cos(i) - o * Math.sin(i), y: t.y + s * Math.sin(i) + o * Math.cos(i) };
}
function on(n, t) {
  const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = ir(t, e, -(n.rotation || 0));
  return { x: (i.x - n.x) / (n.width || 1), y: (i.y - n.y) / (n.height || 1) };
}
function Jf(n, t) {
  const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = ir({ x: n.x + t.x * n.width, y: n.y + t.y * n.height }, e, n.rotation || 0);
  return { x: Lt(i.x), y: Lt(i.y) };
}
function tp(n, t) {
  const e = on(n, t), i = (e.x - 0.5) * n.width, s = (e.y - 0.5) * n.height;
  if (Math.abs(i) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const o = i !== 0 ? n.width / 2 / Math.abs(i) : 1 / 0, r = s !== 0 ? n.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(o, r);
  return Te({ x: 0.5 + i * a / n.width, y: 0.5 + s * a / n.height });
}
function Sh(n) {
  const t = { ...n };
  return t.showParentArrow = n.showChildArrow !== !1, t.showChildArrow = !!n.showParentArrow, t.sourceAnchor = n.targetAnchor ?? null, t.targetAnchor = null, t;
}
typeof window < "u" && (window.SVG = zi);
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
        this.node.svgGroup.connectable || (console.warn(
          "CONNECTOR_DEBUG: svg.connectable.js not available - may need SVG.js 3+ compatibility update"
        ), console.warn(
          "CONNECTOR_DEBUG: Connector functionality will be limited until svg.connectable.js is updated"
        )), this.ensureContainers(), this.isActive = !0;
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
          "CONNECTOR_DEBUG: svg.connectable.js not properly loaded or incompatible with SVG.js 3+"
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
      u.lineColor && h.setLineColor && h.setLineColor(u.lineColor), this.applyLineAppearance(h, u), h.labelAt = u.labelPosition, u.label && h.setLabel && h.setLabel(u.label), this.connections.set(i, u), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.();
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
      return console.error("CONNECTOR_DEBUG: Failed to create connection:", i), console.error(
        "CONNECTOR_DEBUG: This might be due to SVG.js 3+ compatibility issues with svg.connectable.js"
      ), null;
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
        if (e.lineColor != null && s.setConnectorColor && s.setConnectorColor(e.lineColor), e.lineWidth != null && s.setStrokeWidth && s.setStrokeWidth(e.lineWidth), this.applyLineAppearance(s, i), e.label != null && s.setLabel && s.setLabel(e.label), "labelPosition" in e && (s.labelAt = e.labelPosition, s.positionLabel && s.positionLabel()), e.lineType != null && s.setType) {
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
      const a = i.connectable?.connector?.node, l = ye(a, () => a.getPointAtLength(e === "source" ? 0 : a.getTotalLength())), c = on(
        { x: o.x || 0, y: o.y || 0, width: o.width || 1, height: o.height || 1, rotation: o.rotate?.rotationAngle || 0 },
        { x: l.x, y: l.y }
      );
      return Te(c);
    } catch {
      return i.connectable?.getCurrentAnchor?.(e) ?? null;
    }
  }
  setEnd(t, e, i) {
    const s = this.connections.get(t), o = s?.source;
    if (!s || o !== this.node || this.endState(t, e) === "free") return !1;
    const r = i === "follow" ? null : i === "pinned" ? this.currentAnchor(t, e) : Te(i), a = e === "source" ? "sourceAnchor" : "targetAnchor";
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
      const x = w.options || {}, v = on(
        { x: x.x || 0, y: x.y || 0, width: x.width || 1, height: x.height || 1, rotation: x.rotate?.rotationAngle || 0 },
        s
      );
      return nr(v.x, v.y);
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
      const { targetPoint: x, ...v } = g;
      return a.removeAssociation(c), a.addAssociation(h, { ...v, childId: h.id, targetAnchor: w }), this.reselect(r.id, c);
    }
    if (!h) {
      if (!s || f) return d();
      const w = o.nodes?.one?.(l.childId);
      return w?.relationships ? (a.removeAssociation(c), w.relationships.addFloatingAssociation(
        { x: Math.round(s.x * 100) / 100, y: Math.round(s.y * 100) / 100 },
        { ...Sh(g), parentId: w.id, childId: void 0 }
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
    u.forEach((w, x) => {
      const v = g + x * p, S = y.group().addClass(`line-tool-${w.key}`);
      S.circle(c * 2).center(v, a).fill("#ffffff").attr("fill-opacity", 1e-3), b.drawToolIcon?.(S, w.key, v, a, w.color), S.attr("pointer-events", "all");
      try {
        S.node.style.cursor = "pointer";
      } catch {
      }
      S.on("mousedown", (E) => E.stopPropagation?.()), S.on("click", (E) => {
        E.stopPropagation?.(), w.onClick();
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
function gs(n, t, e) {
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
    const i = gs(this.node.id, t.id, e), s = this.node.slate;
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
      labelPosition: t.labelPosition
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
    const i = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, s = gs(this.node.id, i, {
      ...e,
      parentId: this.node.id,
      childId: i,
      targetPoint: t,
      targetAnchor: null
    });
    return e?.id || (s.id = this.unusedId(s.id)), this.assocMap.set(s.id, s), this.renderAssociation(s, null), this.node.slate?.broadcast?.("addRelationship", { ...s }), s;
  }
}
function Th(n, t) {
  const e = Number.isFinite(n) && n > 0 ? n : 1, i = Number.isFinite(t) && t > 0 ? t : 1, s = Math.max(e, i);
  return [e / s, i / s];
}
class kh {
  constructor(t) {
    this.patternElement = null, this.imageUrl = "", this.origWidth = 0, this.origHeight = 0, this.preserveAspectRatio = !0, this.node = t;
  }
  set(t, e, i, s = !0) {
    this.imageUrl = t, this.origWidth = e || this.node.options.width || 100, this.origHeight = i || this.node.options.height || 60, this.preserveAspectRatio = this.node.options.imageFit === "cover" ? !1 : s, this.node.options.image = t, this.node.options.imageOrigWidth = this.origWidth, this.node.options.imageOrigHeight = this.origHeight, this.render();
  }
  clear() {
    this.patternElement && (this.patternElement.remove(), this.patternElement = null), this.imageUrl = "", this.node.options.image = void 0;
    const t = this.node.contentPath ?? this.node.backgroundRect;
    t && t.fill(this.node.options.backgroundColor || "#f0f0f0");
  }
  destroy() {
    this.clear(), this.node = null;
  }
  update() {
    this.imageUrl && this.render();
  }
  hasImage() {
    return !!this.imageUrl;
  }
  render() {
    const t = this.node.contentPath ?? this.node.backgroundRect;
    if (!(!this.imageUrl || !t))
      try {
        this.patternElement && this.patternElement.remove();
        const e = this.origWidth || this.node.options.width || 100, i = this.origHeight || this.node.options.height || 60, [s, o] = Th(e, i), r = this.node.svgGroup.root();
        if (!r) return;
        let a = r.defs();
        this.patternElement = a.pattern(s, o, (l) => {
          l.image(this.imageUrl).size(s, o).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        }).attr("patternUnits", "objectBoundingBox").attr("viewBox", `0 0 ${s} ${o}`).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice").attr("width", "100%").attr("height", "100%"), t.fill(this.patternElement), this.node.id, this.imageUrl;
      } catch (e) {
        console.error("IMAGES_DEBUG: Failed to set image:", e);
      }
  }
}
const F = {}, Rh = () => F.lineTool ?? null, Nh = async () => F.lineTool ?? (F.lineTool = await import("./canvas-LineTool-CJHvq1Kd.mjs")), Oh = () => F.birdsEye ?? null, Ph = async () => F.birdsEye ?? (F.birdsEye = await import("./canvas-BirdsEye-BbNj3Aiu.mjs")), Ih = () => F.undoRedo ?? null, Dh = async () => F.undoRedo ?? (F.undoRedo = await import("./canvas-UndoRedo-CYxUcibR.mjs")), Lh = () => F.mediaInput ?? null, Gh = async () => F.mediaInput ?? (F.mediaInput = await import("./canvas-MediaInput-B-AdjVdV.mjs")), zh = () => F.contextMenu ?? null, Bh = async () => F.contextMenu ?? (F.contextMenu = await import("./canvas-ContextMenu-CEicXTzl.mjs")), Fh = () => F.keyboard ?? null, Hh = async () => F.keyboard ?? (F.keyboard = await import("./canvas-Keyboard-D09pzN4v.mjs")), $h = () => F.presentation ?? null, Uh = async () => F.presentation ?? (F.presentation = await import("./canvas-Presentation-8MAY4MlS.mjs")), jh = () => F.mediaNote ?? null, Yh = async () => F.mediaNote ?? (F.mediaNote = await import("./canvas-MediaNote-hXE7umJz.mjs")), ep = () => F.artworkDraw ?? null, np = async () => F.artworkDraw ?? (F.artworkDraw = await import("./canvas-ArtworkDraw-C1y7FpdJ.mjs")), Wh = () => F.exportModes ?? null, Xh = async () => F.exportModes ?? (F.exportModes = await import("./canvas-exportModes-ghTkJ6E-.mjs")), Ue = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map(), qh = /* @__PURE__ */ new Set([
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
function sr(n) {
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
  const i = Array.from(t).map((s) => sr(s));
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
        let x;
        try {
          x = b.policy.onTextCommit?.(e, g, w);
        } catch (S) {
          console.warn("DRAG_POLICY: onTextCommit threw; keeping the old text", S), x = !1;
        }
        if (x === !1) return;
        const v = typeof x == "string" ? x : g;
        (e.options.text || "") !== v && e.setText?.(v);
        return;
      }
      if (p && g !== (e.options.text || "")) {
        const w = {
          type: "onNodeTextChanged",
          data: { id: e.id, text: g }
        }, x = e.slate, v = x?.collab;
        v?.invoke ? (v.invoke(w), typeof x.broadcast == "function" ? x.broadcast("onNodeTextChanged", w.data) : v.send?.(w)) : e.setText?.(g), x?.offerFreeTextCommit?.(e);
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
    t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), s !== void 0 && (this.node.options.fontColor = s), o !== void 0 && (this.node.options.textOpacity = o), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), i !== void 0 && i !== this.node.options.fontFamily && (this.node.options.fontFamily = i, await sr(i)), this.applyText();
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
class td {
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
        this.linkData.data && typeof window < "u" && window.open(this.linkData.data, "_blank");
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
function ed(n = 10) {
  const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let e = "";
  for (let i = 0; i < n; i++)
    e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
function or(n) {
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
function nd(n, t) {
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
const jt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", gn = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${jt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${jt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${jt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${jt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${jt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${jt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${jt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
}, id = ".sb-node-animation{transform-box:fill-box;transform-origin:center}", $i = "data-sb-animation-host", sd = "http://www.w3.org/2000/svg";
function od(n, t) {
  return t.css + `svg.${ji(n)}{animation:none}`;
}
function rr(n) {
  return !!n && n.tagName?.toLowerCase() === "svg" && !!n.ownerSVGElement;
}
function Ui(n) {
  const e = (n?.node ?? n)?.parentNode;
  return e && e.nodeType === 1 && e.hasAttribute?.($i) ? e : null;
}
function rd(n) {
  const t = Ui(n);
  if (t) return t;
  const e = n.ownerDocument.createElementNS(sd, "g");
  return e.setAttribute($i, "1"), n.parentNode.insertBefore(e, n), e.appendChild(n), e;
}
function ad(n) {
  const t = Ui(n);
  !t || !t.parentNode || (t.parentNode.insertBefore(n, t), t.remove());
}
function ld(n) {
  const t = Ui(n);
  n?.remove?.(), t?.remove();
}
function cd(n) {
  if (!n || typeof n.getScreenCTM != "function") return null;
  const t = n.getScreenCTM();
  if (!t) return null;
  try {
    let e = n;
    for (; e && e.nodeType === 1; ) {
      if (e.hasAttribute?.($i)) {
        const i = e, s = i.getScreenCTM(), o = i.parentNode?.getScreenCTM?.();
        return !s || !o ? t : o.multiply(s.inverse()).multiply(t);
      }
      if (e.tagName?.toLowerCase() === "svg" && !e.ownerSVGElement) break;
      e = e.parentNode;
    }
    if (n.classList?.contains("sb-node-animation") && !rr(n)) {
      const i = n.parentNode?.getScreenCTM?.();
      if (!i) return t;
      const s = n.transform?.baseVal?.consolidate?.()?.matrix;
      return s ? i.multiply(DOMMatrix.fromMatrix(s)) : i;
    }
  } catch {
  }
  return t;
}
function hd() {
  return { ...gn };
}
function ji(n) {
  return `sb-animation-${n}`;
}
function dd(n) {
  const e = n?.root?.()?.defs?.();
  if (!e || e.findOne?.("#sb-node-animation-styles")) return;
  const i = e.element("style").id("sb-node-animation-styles");
  i.attr("type", "text/css"), i.node.textContent = id + Object.entries(gn).map(([s, o]) => od(s, o)).join("");
}
function ud(n, t) {
  if (!n || !gn[t]) return !1;
  dd(n), ar(n);
  const e = n.node;
  if (e) {
    const i = ["sb-node-animation", ji(t)];
    if (rr(e) && e.parentNode) {
      const s = rd(e);
      s.getBBox?.(), s.classList.add(...i);
    } else
      e.getBBox?.();
    e.classList.add(...i);
  }
  return !0;
}
function ar(n) {
  const t = n?.node;
  if (t) {
    for (const e of Object.keys(gn)) t.classList.remove(ji(e));
    t.classList.remove("sb-node-animation"), ad(t);
  }
}
let Y = null, Rn = null;
function fd() {
  return Rn ?? (Rn = import("./canvas-Paint-D4ZBGPmh.mjs").then(
    (n) => Y = n,
    (n) => {
      throw Rn = null, console.warn("[slatebox] could not load note paint", n), n;
    }
  )), Rn;
}
const Nt = (n) => void fd().then(n, () => {
}), lr = (n) => !!(n && (n.fillGradient || n.glow || n.elevation && n.elevation !== "e0"));
function pd(n) {
  return Y ? Y.contrastColorOf(n) : (n?.fillGradient && Nt(() => {
  }), n?.backgroundColor);
}
function md(n) {
  if (Y) return Y.refreshNotePaint(n);
  lr(n?.options) && Nt((t) => t.refreshNotePaint(n));
}
function ys(n) {
  Y?.removeNotePaint(n);
}
function gd(n) {
  if (Y) return Y.resizeNotePaint(n);
  lr(n?.options) && Nt((t) => t.resizeNotePaint(n));
}
function yd(n, t) {
  return Y ? Y.paintGradientFill(n, t) : (n?.options?.fillGradient && Nt((e) => e.refreshNotePaint(n)), !1);
}
function Nn(n) {
  if (Y) return Y.paintShapeFilter(n);
  Nt((t) => t.paintShapeFilter(n));
}
function bd(n, t) {
  if (Y) return Y.applyPaintPackage(n, t);
  Nt((e) => e.applyPaintPackage(n, t));
}
function wd(n, t) {
  if (Y) return Y.paintBackdrop(n, t);
  Array.isArray(t) && t.length && Nt((e) => e.paintBackdrop(n, t));
}
function vd(n, t) {
  if (Y) return Y.effectFilterId(n, t);
  const e = n?.attr?.("filter");
  return Nt((i) => {
    if (n?.attr?.("filter") !== e) return;
    const s = i.effectFilterId(n, t);
    s && n.attr("filter", `url(#${s})`);
  }), null;
}
function xd(n, t, e) {
  return Y ? Y.withBackgroundGrain(n, t) : (Number(t?.opacity) > 0 && e && Nt(() => e()), n);
}
const On = (n) => !!(n?.options?.glow || n?.options?.elevation && n.options.elevation !== "e0"), gt = /* @__PURE__ */ new Map(), cr = (n) => {
  try {
    n.attr("filter", null);
  } catch {
  }
}, _d = (n, t) => ({
  name: n,
  types: ["text", "vect", "image", "line"],
  apply: (e) => {
    try {
      e.attr("filter", t);
    } catch {
    }
  },
  remove: cr
}), Yi = (n, t, e) => ({
  name: n,
  types: t,
  apply: (i) => {
    try {
      i.attr("filter", e);
      const s = vd(i, n);
      s && i.attr("filter", `url(#${s})`);
    } catch {
    }
  },
  remove: cr
}), hr = ["text", "vect", "image", "line"];
gt.set("dropShadow", Yi("dropShadow", hr, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
gt.set("blur", _d("blur", "blur(2px)"));
gt.set("outline", {
  name: "outline",
  types: ["text", "vect"],
  apply: (n) => {
    try {
      const t = n.attr("stroke"), e = n.attr("stroke-width");
      n.data("original-stroke", t || "#333"), n.data("original-stroke-width", e || 2);
      const i = n.attr("fill"), s = typeof i == "string" && /^#[0-9a-fA-F]{3,6}$/.test(i) ? or(i) : "#ffffff";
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
gt.set("postItNote", Yi("postItNote", hr, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
gt.set("pencil", Yi("pencil", ["text", "vect", "image"], null));
class Ad {
  constructor(t) {
    this.activeFilters = /* @__PURE__ */ new Set(), this.hidden = !1, this.node = t;
  }
  apply(t, e = "both") {
    const i = gt.get(t);
    if (!i) {
      console.warn("FILTERS_DEBUG: Unknown filter:", t);
      return;
    }
    (e === "vect" || e === "both") && this.node.backgroundRect && (i.apply(this.node.backgroundRect), On(this.node) && Nn(this.node)), (e === "text" || e === "both") && this.node.textElement && i.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), this.node.id;
  }
  remove(t) {
    const e = gt.get(t);
    e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), On(this.node) && Nn(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
  }
  removeAll() {
    for (const t of this.activeFilters)
      this.remove(t);
    this.activeFilters.clear();
  }
  applyAnimation(t, e) {
    const i = e === "text" ? this.node.textElement : this.node.backgroundRect;
    return ud(i, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
  }
  removeAnimation(t) {
    const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
    ar(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
  }
  toggleVisibility(t) {
    if (this.hidden = t, t)
      for (const e of this.activeFilters) {
        const i = gt.get(e);
        i && (this.node.backgroundRect && i.remove(this.node.backgroundRect), this.node.textElement && i.remove(this.node.textElement));
      }
    else
      for (const e of this.activeFilters) {
        const i = gt.get(e);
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
    gt.get(t)?.apply(e);
  }
  destroy() {
    this.removeAll(), this.activeFilters.clear(), this.hidden = !1, this.node = null;
  }
}
function Sd() {
  const n = {};
  for (const [t, e] of gt)
    n[t] = { types: e.types || ["text", "vect"] };
  return n;
}
class Cd {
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
const Md = /* @__PURE__ */ new Map(), Ed = 10, Ct = (n) => String(Math.round(n * 1e3) / 1e3);
function bs(n, t, e = Ed) {
  const i = Math.max(0, Number(n) || 0), s = Math.max(0, Number(t) || 0), o = Math.max(0, Math.min(Number(e) || 0, i / 2, s / 2));
  if (!o) return `M 0 0 H ${Ct(i)} V ${Ct(s)} H 0 Z`;
  const r = Ct(o), a = (l, c) => `A ${r} ${r} 0 0 1 ${Ct(l)} ${Ct(c)}`;
  return [
    `M ${r} 0`,
    `H ${Ct(i - o)}`,
    a(i, o),
    `V ${Ct(s - o)}`,
    a(i - o, s),
    `H ${r}`,
    a(0, s - o),
    `V ${r}`,
    a(o, 0),
    "Z"
  ].join(" ");
}
function ws(n, t, e) {
  if (!n?.pathAt) return null;
  const i = Number(t), s = Number(e);
  return !(i > 0) || !(s > 0) ? null : { path: n.pathAt(i, s), viewBox: `0 0 ${Ct(i)} ${Ct(s)}` };
}
const K = Md;
K.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
const Td = 3 / 16, je = /* @__PURE__ */ new Map();
function vs(n) {
  const t = String(n || "").trim();
  if (!t) return !1;
  const e = je.get(t);
  if (e !== void 0) return e;
  let i = !1;
  try {
    i = kd(t, Td);
  } catch {
    i = !1;
  }
  return je.size > 500 && je.clear(), je.set(t, i), i;
}
function kd(n, t) {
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
    const y = m < d || m > 1 - d, b = g < d || g > 1 - d;
    let w;
    if (y && b) {
      const x = Math.min(Math.max(m, d), 1 - d), v = Math.min(Math.max(g, d), 1 - d);
      w = Math.abs(Math.hypot(m - x, g - v) - d);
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
K.set("roundedrectangle", {
  path: bs(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (n, t) => bs(n, t)
});
K.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
K.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
K.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
K.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
K.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
K.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
K.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
K.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
K.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
K.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
K.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
K.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
K.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function xs(n) {
  return K.get(n.toLowerCase());
}
function _s(n, t) {
  if (t) {
    const e = xs(t);
    if (e) return e;
    if (t.trim().startsWith("M") || t.trim().startsWith("m"))
      return vs(t) ? K.get("roundedrectangle") : {
        path: t,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
      };
  }
  if (n) {
    const e = xs(n);
    if (e) return e;
    if (n.trim().startsWith("M") || n.trim().startsWith("m"))
      return vs(n) ? K.get("roundedrectangle") : {
        path: n,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
      };
  }
}
const Rd = (n) => typeof n == "string" && /^\s*[Mm]/.test(n);
function hi(n) {
  if (!Rd(n)) return !1;
  try {
    const t = Ko(n);
    if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
    const e = Math.max(t.width, t.height, 1);
    return Math.abs(t.x) > e || Math.abs(t.y) > e;
  } catch {
    return !1;
  }
}
function As(n) {
  if (!hi(n)) return n;
  try {
    const t = Ko(n);
    return th(n, `T${-t.x},${-t.y}`) || n;
  } catch {
    return n;
  }
}
function Ss(n) {
  return n && (hi(n.vectorPath) && (n.vectorPath = As(n.vectorPath)), hi(n.shape) && (n.shape = As(n.shape)), n);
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
}), Nd = {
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
    super(Nd[t]), this.code = t;
  }
}
const Od = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]*$/, Pd = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
function Id(n) {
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
function Dd(n) {
  if (typeof n != "string" || !n.trim()) throw new Q("empty");
  if (n.length > nt.maxInput) throw new Q("too_long");
  if (!Od.test(n)) throw new Q("bad_character");
  const t = Id(n), e = [];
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
    const b = d === d.toLowerCase(), w = d.toUpperCase(), x = Pd[w];
    if (w === "Z") {
      g({ c: "Z" }), s = r, o = a, l = c = null, d = "";
      continue;
    }
    if (h >= t.length || f(t[h])) throw new Q("bad_syntax");
    let v = !0;
    for (; h < t.length && !f(t[h]); ) {
      const S = b ? s : 0, E = b ? o : 0;
      switch (w) {
        case "M": {
          const _ = p() + S, M = p() + E;
          if (v) {
            if (e.length >= nt.maxParts) throw new Q("too_many_parts");
            i = [], e.push(i), g({ c: "M", x: _, y: M }), r = _, a = M;
          } else
            g({ c: "L", x: _, y: M });
          s = _, o = M, l = c = null;
          break;
        }
        case "L": {
          const _ = p() + S, M = p() + E;
          g({ c: "L", x: _, y: M }), s = _, o = M, l = c = null;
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
          const _ = p() + S, M = p() + E, A = p() + S, C = p() + E, R = p() + S, N = p() + E;
          g({ c: "C", x1: _, y1: M, x2: A, y2: C, x: R, y: N }), l = { x: A, y: C }, c = null, s = R, o = N;
          break;
        }
        case "S": {
          const _ = l ? 2 * s - l.x : s, M = l ? 2 * o - l.y : o, A = p() + S, C = p() + E, R = p() + S, N = p() + E;
          g({ c: "C", x1: _, y1: M, x2: A, y2: C, x: R, y: N }), l = { x: A, y: C }, c = null, s = R, o = N;
          break;
        }
        case "Q": {
          const _ = p() + S, M = p() + E, A = p() + S, C = p() + E;
          g({ c: "Q", x1: _, y1: M, x: A, y: C }), c = { x: _, y: M }, l = null, s = A, o = C;
          break;
        }
        case "T": {
          const _ = c ? 2 * s - c.x : s, M = c ? 2 * o - c.y : o, A = p() + S, C = p() + E;
          g({ c: "Q", x1: _, y1: M, x: A, y: C }), c = { x: _, y: M }, l = null, s = A, o = C;
          break;
        }
        case "A": {
          const _ = Math.abs(p()), M = Math.abs(p()), A = p(), C = m(), R = m(), N = p() + S, P = p() + E;
          g({ c: "A", rx: _, ry: M, rot: A, large: C, sweep: R, x: N, y: P }), s = N, o = P, l = c = null;
          break;
        }
        default:
          throw new Q("bad_syntax");
      }
      if (v = !1, x === 0) break;
    }
  }
  if (!e.length) throw new Q("bad_syntax");
  return e;
}
function Ld(n, t, e, i = 12) {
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
  const w = b * s * p / o, x = -b * o * f / s, v = c * w - h * x + (n + r) / 2, S = h * w + c * x + (t + a) / 2, E = (R, N, P, k) => Math.atan2(R * k - N * P, R * P + N * k), _ = E(1, 0, (f - w) / s, (p - x) / o);
  let M = E((f - w) / s, (p - x) / o, (-f - w) / s, (-p - x) / o);
  !e.sweep && M > 0 && (M -= 2 * Math.PI), e.sweep && M < 0 && (M += 2 * Math.PI);
  const A = Math.max(2, Math.ceil(Math.abs(M) / (Math.PI / 2) * i)), C = [];
  for (let R = 1; R <= A; R++) {
    const N = _ + M * R / A, P = s * Math.cos(N), k = o * Math.sin(N);
    C.push([c * P - h * k + v, h * P + c * k + S]);
  }
  return C[C.length - 1] = [r, a], C;
}
function Gd(n) {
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
          d.push(...Ld(u, f, p, l));
          break;
      }
      p.c !== "Z" ? (u = p.x, f = p.y) : d.length && ([u, f] = d[0]);
    }
    d.length && c.push(d);
  }
  return c;
}
function zd(n) {
  let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
  for (const o of n)
    for (const [r, a] of o)
      r < t && (t = r), a < e && (e = a), r > i && (i = r), a > s && (s = a);
  return { x: t, y: e, w: i - t, h: s - e };
}
const V = 48;
function Cs(n, t, e, i) {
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
function Bd(n, t) {
  const e = zd(n), i = (l) => Math.min(l, 0.99999) || 1e-5, s = Array.from({ length: V + 1 }, (l, c) => e.x + i(c / V) * e.w), o = Array.from({ length: V }, (l, c) => e.x + (c + 0.5) / V * e.w), r = [];
  for (let l = 0; l <= V; l++) r[l] = Cs(n, e.y + i(l / V) * e.h, s, t);
  const a = [];
  for (let l = 0; l < V; l++) {
    const c = Cs(n, e.y + (l + 0.5) / V * e.h, o, t);
    a[l] = [];
    for (let h = 0; h < V; h++)
      a[l][h] = r[l][h] && r[l][h + 1] && r[l + 1][h] && r[l + 1][h + 1] && c[h];
  }
  return a;
}
function Fd(n, t = "nonzero") {
  let e;
  try {
    e = Gd(Dd(n));
  } catch {
    return null;
  }
  const s = Bd(e, t === "evenodd" ? "evenodd" : "nonzero"), o = new Array(V).fill(0);
  let r = null;
  for (let f = 0; f < V; f++) {
    for (let p = 0; p < V; p++) o[p] = s[f][p] ? o[p] + 1 : 0;
    for (let p = 0; p < V; p++) {
      let m = 1 / 0;
      for (let g = p; g < V && o[g] > 0; g++) {
        m = Math.min(m, o[g]);
        const y = (g - p + 1) / V, b = m / V, w = y * b * Math.min(1, y / b);
        (!r || w > r.score) && (r = { score: w, x: p / V, y: (f - m + 1) / V, w: y, h: b });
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
function Hd(n, t = NaN) {
  const e = (i, s) => {
    const o = Number(i ?? s ?? NaN);
    return Number.isFinite(o) ? o : t;
  };
  return { x: e(n?.x, n?.xPos), y: e(n?.y, n?.yPos) };
}
function Wi(n) {
  const t = { ...n };
  return n.xPos !== void 0 && t.x === void 0 && (t.x = n.xPos, delete t.xPos), n.yPos !== void 0 && t.y === void 0 && (t.y = n.yPos, delete t.yPos), n.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = n.foregroundColor, delete t.foregroundColor), n.shapeHint !== void 0 && t.shape === void 0 && (t.shape = Yd(n.shapeHint), delete t.shapeHint), n.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = n.svgString, delete t.svgString), n.blnStraight !== void 0 && (t.isStraightLine = n.blnStraight, delete t.blnStraight), dr(t), t;
}
function $d(n) {
  if (!n || typeof n != "object") return !1;
  const t = n;
  return t.width !== void 0 || t.height !== void 0;
}
function dr(n) {
  return n && $d(n.textOffset) && (n.textOffset = { x: 0, y: 0 }), n;
}
function ct(n) {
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
    ...typeof n.labelPosition == "number" && { labelPosition: n.labelPosition }
  };
}
function jd(n) {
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
    ...typeof n.labelPosition == "number" && { labelPosition: n.labelPosition }
  };
}
function Yd(n) {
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
}), Ms = Object.freeze({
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
function Wd(n, t) {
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
        capabilities: i === !0 ? Ms : { ...Ms, ...i }
      };
  }
  return null;
}
function Xd(n, t, e = 0) {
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
    Math.abs(h) > r / 2 + e || Math.abs(d) > a / 2 + e || (!i || qd(s, i)) && (i = s);
  }
  return i;
}
function qd(n, t) {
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
}), Es = 0.3, Vd = 0.5, Zd = /(?<=[/.\-_?&=#])(?=.)/u;
function Ts(n, t, e) {
  if (!n) return { text: n, lines: [], scale: 1 };
  const i = Math.max(1, t), s = i / Es, o = (d) => {
    const u = [];
    let f = "";
    for (const p of d)
      f && e(f + p) > i ? (u.push(f), f = p) : f += p;
    return f && u.push(f), u;
  }, r = String(n).split(`
`).map((d) => {
    const u = [];
    for (const f of d.split(/\s+/).filter(Boolean)) {
      if (e(f) <= i / Vd) {
        u.push({ text: f, joined: !1 });
        continue;
      }
      const m = f.split(Zd).filter(Boolean);
      (m.length > 1 ? m : [f]).forEach((y, b) => {
        (e(y) <= s ? [y] : o(y)).forEach(
          (x, v) => u.push({ text: x, joined: b > 0 || v > 0 })
        );
      });
    }
    return u;
  }), a = Math.max(
    0,
    ...r.flat().map((d) => e(d.text))
  ), l = Math.min(Math.max(i, a), s), c = Math.max(Es, Math.min(1, i / l)), h = [];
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
const Kd = [100, 200, 300, 400, 500, 600, 700, 800, 900], rn = Object.freeze({
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), Qd = ["canvas", "portable", "designTools"], ur = 1.3, fr = (n, t, e) => typeof n == "number" && Number.isFinite(n) && n >= t && n <= e;
function Xi(n) {
  if (n === "bold") return "bold";
  const t = typeof n == "number" ? n : typeof n == "string" && /^\d{3}$/.test(n.trim()) ? Number(n) : NaN;
  return !Kd.includes(t) || t === 400 ? null : String(t);
}
function pr(n) {
  return fr(n.lineHeight, rn.lineHeightMin, rn.lineHeightMax) ? n.lineHeight : ur;
}
function di(n) {
  return fr(n.letterSpacing, rn.letterSpacingMin, rn.letterSpacingMax) ? n.letterSpacing : 0;
}
function ks(n, t) {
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
function Jd(n, t, e) {
  const i = Xi(n.fontWeight);
  return `${n.fontStyle === "italic" ? "italic " : ""}${i ? `${i} ` : ""}${t}px ${e}`;
}
function Rs(n, t) {
  if (!n) return;
  const e = di(t);
  n.attr({
    "font-weight": Xi(t.fontWeight),
    "font-style": t.fontStyle || null,
    "letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
  });
  const i = n.node, s = t.numeric === "tabular" ? "tabular-nums" : "";
  i?.style && (s || i.style.fontVariantNumeric) && (i.style.fontVariantNumeric = s, !s && typeof i.getAttribute == "function" && !i.getAttribute("style") && i.removeAttribute("style"));
  const o = pr(t), r = Number(n.dom?.leading ?? ur);
  typeof n.leading == "function" && Math.abs(r - o) > 1e-9 && n.leading(o);
}
const tu = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|object|embed|handler|set|animate\w*|feImage)\b|\son[a-z]+\s*=|javascript\s*:|&#|<!ENTITY|<!DOCTYPE/i;
function mr(n) {
  return typeof n == "string" && !tu.test(n);
}
let rt = null, Dn = null;
function gr() {
  return Dn ?? (Dn = import("./canvas-noteExtras-DHDQenGy.mjs").then(
    (n) => rt = n,
    (n) => {
      throw Dn = null, console.warn("[slatebox] could not load the infographic note code", n), n;
    }
  )), Dn;
}
const Fe = (n) => void gr().then(n, () => {
}), eu = (n) => !!(n && (n.sbRole != null || n.sbPart != null || n.cite != null || n.sbAccent != null));
function nu(n) {
  if (rt) return rt.applyRoleAttributes(n);
  eu(n?.options) && Fe((t) => n?.isRemoved || t.applyRoleAttributes(n));
}
function iu(n) {
  if (rt) return rt.drawArtwork(n);
  Fe((t) => t.drawArtwork(n));
}
function ip(n) {
  if (rt) return rt.previewMarkup(n);
  const t = n?.options || {}, e = t.svgContent;
  return typeof e != "string" || !e ? null : t.artwork ? (gr().catch(() => {
  }), null) : mr(e) ? e : null;
}
function su(n, t) {
  if (rt) return rt.applyTypePackage(n, t);
  Fe((e) => e.applyTypePackage(n, t));
}
function ou(n, t) {
  if (rt) return rt.applyArtworkPackage(n, t);
  Fe((e) => e.applyArtworkPackage(n, t));
}
function ru(n, t) {
  if (rt) return rt.applyNoteRoleOptions(n, t);
  t && ("sbRole" in t || "sbPart" in t || "cite" in t) && Fe((e) => n?.isRemoved || e.applyNoteRoleOptions(n, t));
}
const Ln = /* @__PURE__ */ new Map(), au = 4, lu = 56, cu = 900;
let ui = null, hu = null;
const Ns = () => hu ?? (hu = import("./canvas-plugPreview-Bu-HPjHu.mjs").then((n) => ui = n)), pe = ["top", "right", "bottom", "left"], du = {
  top: "Add connected note above",
  right: "Add connected note to the right",
  bottom: "Add connected note below",
  left: "Add connected note to the left"
};
let ne;
function Os(n) {
  return Xi(n);
}
function uu(n, t = 1.3) {
  const e = String(n ?? "").trim().toLowerCase();
  let i = typeof n == "number" ? n : parseFloat(e);
  return typeof n != "number" && e.endsWith("pt") && (i = i * 4 / 3), (Number.isFinite(i) && i > 0 ? i : 14) * t;
}
const fu = /* @__PURE__ */ new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
function yr(n) {
  return fu.has(n) || /^m\s*[\d.]+[\s,]+0\s*h\s*[\d.]+/.test(n.trim());
}
function pu(n, t, e, i = !1, s = 12, o = null) {
  const r = String(n || "rectangle").toLowerCase();
  return !i && o && o.w >= 2 * s && o.h >= 2 * s ? { cx: o.x + o.w - s - 2, cy: o.y + s + 2 } : !i && (yr(r) || !r) ? { cx: t - s - 4, cy: s + 4 } : !i && (r === "circle" || r === "ellipse") ? { cx: t * 0.85, cy: e * 0.15 } : { cx: t * 0.72, cy: e * 0.28 };
}
const re = class re {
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
    }, Ss(this.options), this.ready = new Promise((i, s) => {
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
    nu(this);
    const t = !!this.options.svgContent;
    if (t && (this.options.backgroundColor = "none", this.options.borderWidth = 0), this.createBackground(), t || this.createText(), this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
      iu(this);
    else if (this.options.svgContent) {
      const s = this.options.width, o = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg = this.svgGroup.nested().size(s, o).move(r, a), mr(this.options.svgContent) && this.nestedSvg.svg(this.options.svgContent), this._svgViewboxTimeoutId = setTimeout(() => {
        if (this._destroyed || !this.nestedSvg) return;
        const l = this.nestedSvg.children()[0];
        if (l) {
          let c = ye(this.svgGroup?.node, () => l.bbox());
          (c.width <= 0 || c.height <= 0) && (c = this.calculatePathBounds(this.options.svgContent, s, o)), c.width > 0 && c.height > 0 ? (this.nestedSvg.viewbox(c.x, c.y, c.width, c.height), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none")) : (this.nestedSvg.viewbox(0, 0, 24, 24), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"));
        }
      }, 10);
    }
    const e = { ...this.options.resizeRotate };
    this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new xh(this, e), this.connector = new Mh(this, this.options.connector), this.relationships = new Eh(this), this.images = new kh(this);
    const i = jh();
    i && (this.media = new i.MediaNote(this)), this.editor = new Jh(this), this.links = new td(this), this.filters = new Ad(this), this.menu = new Cd(this), this.options.image && this.images.set(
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
    }).catch((s) => console.warn("NODE: the video note could not load", s))), this.applyGovernance(), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.(), this._resolveReady();
  }
  updateLinkIndicator() {
    try {
      this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
      const t = this.options.link;
      if (!t?.show || !t.data) return;
      const e = this.options.width || 0, i = this.options.height || 0, s = 12, { cx: o, cy: r } = pu(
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
        import("./canvas-drillNav-BC2qZcrG.mjs").then((p) => {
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
    const f = _s(l, c);
    if (f) {
      const p = this.svgGroup.nested().size(t, e);
      String(c || l || "").toLowerCase() !== "circle" && p.node.setAttribute("preserveAspectRatio", "none");
      const g = ws(f, t, e), y = p.path(g ? g.path : f.path).fill(i).stroke(d);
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
      if (g)
        p.viewbox(g.viewBox);
      else
        try {
          const b = ye(this.svgGroup?.node, () => y.bbox());
          b.width > 0 && b.height > 0 ? p.viewbox(b.x, b.y, b.width, b.height) : p.viewbox(f.viewBox);
        } catch {
          p.viewbox(f.viewBox);
        }
      h !== void 0 && y.opacity(h), this.backgroundRect = p, this.contentPath = y;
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
    i && String(i).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, i), md(this);
  }
  setShape(t, e) {
    if (!this.svgGroup || this.nestedSvg) return;
    const i = !!this.resizeRotate && this.resizeRotate.isEnabled();
    try {
      i && this.resizeRotate.disable();
    } catch {
    }
    try {
      ld(this.backgroundRect);
    } catch {
    }
    this.backgroundRect = void 0, this.contentPath = void 0;
    try {
      this.resizeTarget?.remove?.();
    } catch {
    }
    this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, Ss(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground();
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
      "font-weight": Os(this.options.fontWeight)
    }), Rs(this.textElement, this.options), this.textElement.on("rebuild", () => this.applyLineStyles()), this.applyLineStyles(), this.centerText(), this.fitHeightToText(!0), this.slate?.refitWhenFontLoads?.(this);
  }
  refitText() {
    if (this._removed || !this.textElement || this.nestedSvg) return;
    this.renderWrappedText(this.options.text || ""), this.centerText();
    const t = this.options.height;
    this.fitHeightToText(!0), this.options.height !== t && this.svgGroup?.fire?.("transform");
  }
  applyOpacity() {
    const t = this.contentPath ?? this.backgroundRect;
    t?.opacity && (this.options.opacity !== void 0 ? t.opacity(this.options.opacity) : t.node?.removeAttribute?.("opacity"));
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
    }), this.textElement.attr("font-style", s || null), this.textElement.attr("font-weight", Os(this.options.fontWeight)), Rs(this.textElement, this.options), this.options.text && this.renderWrappedText(this.options.text), this.centerText();
  }
  placeFromDragDelta(t, e, i) {
    const s = this.preDragPosition ?? { x: this.options.x ?? 0, y: this.options.y ?? 0 };
    if (Math.abs(t) <= re.CLICK_SLOP && Math.abs(e) <= re.CLICK_SLOP)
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
        Ln.has(a) || Ln.set(a, Fd(a, this.options.fillRule || "nonzero")), o = Ln.get(a);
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
    return yr(e) && (this.options.width || 0) >= 140 ? 28 : 0;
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
      o = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), o && (o.font = Jd(this.options, i, s));
    } catch {
      o = null;
    }
    const r = di(this.options) * i, a = this.lineStylesOf();
    if (a) {
      const h = [], d = [];
      let u = 1;
      return String(ks(t, this.options.textTransform)).split(`
`).forEach((f, p) => {
        const m = a[p], g = Number(m?.fontSize) || Number(i) || 14, y = (m?.weight ?? this.options.fontWeight) === "bold";
        o && (o.font = `${y ? "bold " : ""}${g}px ${s}`);
        const b = di(this.options) * g, w = (v) => (o ? o.measureText(v).width : v.length * g * 0.55) + b * Array.from(v).length, x = f.trim() ? Ts(f, e, w) : { lines: [""], scale: 1 };
        u = Math.min(u, x.scale);
        for (const v of x.lines)
          h.push(v), d.push(p);
      }), this._textFitScale = u, this._lineParas = d, h.join(`
`);
    }
    this._lineParas = null;
    const l = (h) => (o ? o.measureText(h).width : h.length * i * 0.55) + r * Array.from(h).length;
    t = ks(t, this.options.textTransform);
    const c = Ts(t, e, l);
    return this._textFitScale = c.scale, c.text;
  }
  fitHeightToText(t = !1) {
    if (!this.textElement || this.nestedSvg || this.isCustomShape()) return;
    const e = this.svgGroup?.node;
    if (e?.hasAttribute?.(sn)) return ye(e, () => this.fitHeightToText(t));
    let i = 0;
    try {
      i = this.textElement.node.getBBox?.()?.height || 0;
    } catch {
      return;
    }
    if (!i) return;
    const s = Math.min(1, Math.max(0.3, Number(this._textFitScale) || 1)), o = Math.ceil(i * s) + 14;
    if (o > (this.options.height || 0) + 1) {
      const r = { width: this.options.width || 100, height: this.options.height || 0 };
      this.setSize(this.options.width || 100, o), t && this.slate?.noteSettled?.(this, r);
    }
  }
  centerText() {
    if (!this.textElement) return;
    dr(this.options);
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
      const g = this._textExtraHeight ?? (m - 1) * uu(this.options.fontSize, pr(this.options));
      p -= s === "bottom" ? g : g / 2;
    }
    this.textElement.attr({ x: f, y: p }), this.fitTextToNode();
  }
  fitTextToNode() {
    if (!this.textElement || this.nestedSvg) return;
    const t = this.svgGroup?.node;
    if (t?.hasAttribute?.(sn)) return ye(t, () => this.fitTextToNode());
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
      const e = ae(t.detail?.event), i = this.slate, s = !!i.movesWhileViewOnly?.(this), o = !!i.isReadOnly?.() && !s, r = o ? null : this.slate.governanceOf?.(this);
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
        (ne || (ne = import("./canvas-alignGuides-Dwyd3MOb.mjs").then((l) => ne = l, () => ne = 0))).end?.(this);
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
          ct(this.options),
          ...i.map((d) => ct(d.node.options))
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
    const f = o === "touch" && typeof i?.target?.addEventListener == "function" ? i.target : null, p = e?.detail?.handler, m = (w) => (x) => {
      x.currentTarget?.isConnected || w(x);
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
      if (Math.hypot(i.x - t.startClient.x, i.y - t.startClient.y) < au) return;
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
    const s = Math.max(i.left, 0), o = Math.max(i.top, 0), r = Math.min(i.right, window.innerWidth || i.right), a = Math.min(i.bottom, window.innerHeight || i.bottom), l = Math.min(lu, (r - s) / 4, (a - o) / 4);
    if (!(l > 0)) return { x: 0, y: 0 };
    const c = (u) => {
      if (u >= l) return 0;
      const f = Math.min(1, (l - u) / l);
      return f * f * cu;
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
      Z(window, "mousemove.drag"), Z(window, "touchmove.drag"), Z(window, "mouseup.drag"), Z(window, "touchend.drag"), this.svgGroup.remember?.("_draggable")?.init(!0);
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
    this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.hideNodeCog(), this._removed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this.svgGroup?.remove(), ys(this);
  }
  destroy() {
    this._destroyed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate && this.resizeRotate.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), ys(this), this.isDragging = !1;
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
    const s = ws(
      _s(this.options.shape, this.options.vectorPath),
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
    if (this.options.width = t, this.options.height = e, this.backgroundRect instanceof Be)
      this.backgroundRect.size(t, e);
    else if (this.backgroundRect instanceof pn) {
      const s = Math.min(t, e);
      this.backgroundRect.size(s, s), this.options.width = s, this.options.height = s;
    } else if (this.backgroundRect instanceof De)
      this.backgroundRect.size(t, e);
    else {
      try {
        this.backgroundRect.size?.(t, e);
      } catch (s) {
        console.warn("NODE_DEBUG: Failed to resize custom shape backgroundRect:", s);
      }
      this.redrawSizedOutline(t, e);
    }
    if (this.nestedSvg) {
      const s = this.backgroundRect.x?.() ?? 0, o = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg.size(t, e).move(s, o);
    }
    if (gd(this), this.resizeTarget)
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
    if (this.options.fillGradient && yd(this, t) || !t?.fill || !e) return;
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
      ].includes(s), r = this.options.fontColor || "#000000", a = String(pd(this.options) ?? t);
      if (o && this.textElement && a.startsWith("#") && nd(r, a) < 3) {
        const l = or(a);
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
        console.warn("NODE_DEBUG: child normalization failed:", l);
      }
    try {
      const l = (h) => {
        if (!h?.node?.removeAttribute) return !1;
        const d = typeof h.transform == "function" ? h.transform() : null;
        return d && Math.abs(d.rotate || 0) > 0.01 ? (h.node.removeAttribute("transform"), !0) : !1;
      }, c = l(this.textElement);
      l(this.nestedSvg), c && typeof this.centerText == "function" && this.centerText();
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
    if (this.svgGroup)
      try {
        const t = this.svgGroup.transform();
        if (t && typeof t.rotate < "u" && t.rotate !== 0)
          return t.rotate;
      } catch (t) {
        console.warn("NODE_DEBUG: Failed to read svgGroup transform for rotation:", t);
      }
    if (this.backgroundRect)
      try {
        const t = this.backgroundRect.transform();
        if (t && typeof t.rotation < "u")
          return t.rotation;
        if (t && typeof t.rotate < "u")
          return t.rotate;
      } catch (t) {
        console.warn("NODE_DEBUG: Failed to read backgroundRect transform for rotation:", t);
      }
    return 0;
  }
  enableConnector() {
    this.connector.enable();
  }
  enableConnectorWithInteractive(t) {
    this.id, this.connector.enable();
    const e = this.svgGroup;
    if (e && typeof e.connectable == "function") {
      if (this.id, t)
        try {
          const i = e.connectable({}, e);
          i && typeof i.makeInteractive == "function" ? (this.id, this.enableConnectionHandles(), i.makeInteractive(), i.connector && i.connector.remove && i.connector.remove()) : this.id;
        } catch (i) {
          console.warn(
            "NODE_DEBUG: Error testing svg.connectable.js makeInteractive:",
            i
          );
        }
    } else
      this.id;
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
      if (this.isResizeRotateHandle(s.target) || ae(s))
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
      const w = p + b * u, x = g.group().addClass(`node-tool-${y.key}`);
      x.circle(o * 2).center(w, m).fill("#ffffff").attr("fill-opacity", 1e-3), re.drawToolIcon(x, y.key, w, m, y.color), x.attr("pointer-events", "all");
      try {
        x.node.style.cursor = "pointer";
      } catch {
      }
      x.on("mousedown", (v) => {
        v.stopPropagation?.(), y.onPress && y.onPress(v);
      }), x.on("click", (v) => {
        v.stopPropagation?.(), y.onClick?.();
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
    const c = (b, w, x, v) => {
      const S = Math.hypot(b, w);
      if (S > 1e-4) return [b / S, w / S];
      const E = Math.hypot(x, v) || 1;
      return [x / E, v / E];
    }, h = (b, w, x) => {
      const v = (b.x || 0) + (b.width || 0) / 2, S = (b.y || 0) + (b.height || 0) / 2, E = w - v, _ = x - S;
      if (Math.abs(E) < 1e-3 && Math.abs(_) < 1e-3) return { x: v, y: S };
      const M = E !== 0 ? (b.width || 0) / 2 / Math.abs(E) : 1 / 0, A = _ !== 0 ? (b.height || 0) / 2 / Math.abs(_) : 1 / 0, C = Math.min(M, A);
      return { x: v + E * C, y: S + _ * C };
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
      let x;
      try {
        x = a.node.style.display, a.node.style.display = "none";
      } catch {
      }
      const v = document.elementFromPoint(b, w);
      try {
        x !== void 0 && (a.node.style.display = x);
      } catch {
      }
      const E = v?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
      if (E && E !== this.id) return e.nodes?.one?.(E) || null;
      try {
        const _ = e.nodes?.allNodes || [];
        for (const M of _) {
          if (!M || M.id === this.id) continue;
          const A = document.querySelector(`#slateCanvas [data-node-id="${M.id}"]`)?.getBoundingClientRect?.(), C = 14;
          if (A && b >= A.left - C && b <= A.right + C && w >= A.top - C && w <= A.bottom + C)
            return M;
        }
      } catch {
      }
      return null;
    }, m = (b) => !!b && e.capabilitiesOf?.(b).canConnect === !1, g = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      const w = f(b.clientX, b.clientY), x = p(b.clientX, b.clientY), v = m(x) ? null : x;
      if (v && v.options) {
        const S = v.options, E = (S.x || 0) + (S.width || 0) / 2, _ = (S.y || 0) + (S.height || 0) / 2, M = (At, Ot, lt, $t) => {
          try {
            const Kt = At && At.svgGroup;
            if (Kt) {
              const St = oe(Kt, [lt, $t]);
              if (St && isFinite(St[0]) && isFinite(St[1]))
                return { x: St[0], y: St[1] };
            }
          } catch {
          }
          return h(Ot, lt, $t);
        }, A = M(v, S, o, r), C = M(this, this.options, E, _), R = A.x - C.x, N = A.y - C.y, P = Math.hypot(R, N) || 1, k = c(C.x - o, C.y - r, R, N), H = c(A.x - E, A.y - _, -R, -N), q = Math.max(30, Math.min(P * 0.45, 90)), ot = C.x + k[0] * q, pt = C.y + k[1] * q, _t = A.x + H[0] * q, bt = A.y + H[1] * q;
        a.plot(
          `M ${C.x} ${C.y} C ${ot} ${pt} ${_t} ${bt} ${A.x} ${A.y}`
        );
      } else
        a.plot(`M ${o} ${r} L ${w.x} ${w.y}`);
      if (v !== (d?.node || null) && (u(), v && v.backgroundRect)) {
        const S = v.backgroundRect;
        d = { node: v, _preHiStroke: S.attr("stroke") };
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
        ).forEach((v) => v.remove());
      } catch {
      }
      if (u(), b.type === "pointercancel") return;
      const w = p(b.clientX, b.clientY);
      if (!m(w)) {
        if (w && w.id !== this.id)
          try {
            let x;
            try {
              const v = f(b.clientX, b.clientY), S = w.options || {}, E = on(
                { x: S.x || 0, y: S.y || 0, width: S.width || 1, height: S.height || 1, rotation: S.rotate?.rotationAngle || 0 },
                v
              ), _ = nr(E.x, E.y);
              _ && (x = { targetAnchor: _ });
            } catch {
            }
            this.relationships.addAssociation(w, x);
          } catch {
          }
        else if (!w)
          try {
            const x = f(b.clientX, b.clientY), v = this.options, S = 16, E = x.x >= (v.x || 0) - S && x.x <= (v.x || 0) + (v.width || 0) + S && x.y >= (v.y || 0) - S && x.y <= (v.y || 0) + (v.height || 0) + S;
            if (!e.isReadOnly?.() && !E) {
              const A = e.addNode({
                x: Math.round(x.x - 60),
                y: Math.round(x.y - 35),
                width: 120,
                height: 70,
                text: ""
              });
              if (A) {
                A.announcedByCreator = !0;
                const C = () => {
                  try {
                    this.relationships.addAssociation(A);
                  } catch {
                  }
                  try {
                    e.nodes?.one?.(A.id) === A && this.beginNamingCreatedNode(A, "drop");
                  } catch {
                  }
                };
                A.ready?.then ? A.ready.then(C) : C();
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
    }), Ns().catch(() => {
    }), pe.forEach((e) => {
      const i = this.connectionHandles.container;
      if (!i) return;
      const s = i.circle(0).attr({ "fill-opacity": 0 }).addClass("connection-handle-hit"), o = i.circle(0).fill("#007cff").stroke("#ffffff").attr({ role: "button", tabindex: -1, "aria-label": du[e] }).addClass(`connection-handle connection-handle-${e}`);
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
    if (this.slate.isReadOnly() || ae(t)) return;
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
      const [m, g] = u[f], y = m * a.a + g * a.c + a.e, b = m * a.b + g * a.d + a.f, w = 12 * h / (Math.hypot(y - l, b - c) || 1), x = y + (y - l) * w, v = b + (b - c) * w;
      p.radius(4.5 * h).center(x, v).attr("stroke-width", 1.5 * h), p.prev()?.radius(d).center(x, v);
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
    const o = cd(t.node);
    if (o) {
      const l = new O(o);
      s = i.inverseO().multiplyO(l);
    } else
      s = i.inverseO().multiplyO(t.screenCTM());
    const r = e.x + e.width / 2, a = e.y + e.height / 2;
    return { matrix: s, cx: r * s.a + a * s.c + s.e, cy: r * s.b + a * s.d + s.f };
  }
  showConnectionPreview(t) {
    if (this._previewWanted = t, ui) return ui.showPlugPreview(this, t);
    Ns().then((e) => this._previewWanted === t && e.showPlugPreview(this, t), () => {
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
      let w, x;
      switch (t) {
        case "top":
          w = y, x = g.y;
          break;
        case "right":
          w = g.x + g.width, x = b;
          break;
        case "bottom":
          w = y, x = g.y + g.height;
          break;
        case "left":
          w = g.x, x = b;
          break;
      }
      const v = ([q, ot], { a: pt, b: _t, c: bt, d: At, e: Ot, f: lt }) => [q * pt + ot * bt + Ot, q * _t + ot * At + lt], [S, E] = v([w, x], f), _ = Math.sqrt(
        Math.pow(S - p, 2) + Math.pow(E - m, 2)
      ), M = _, A = _ + o + M, C = p + h * A, R = m + d * A, N = C - i / 2, P = R - s / 2, k = this.cloneNodeOptions(N, P, r), H = this.slate.addNode(k);
      if (!H) {
        console.error("CONNECTION_HANDLES_DEBUG: Failed to create new node");
        return;
      }
      H.id, this.hideConnectionPreview(), H.announcedByCreator = !0, H.ready.then(() => {
        this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(H.id) !== H || (this.connectToNode(H), this.canUseConnectionHandles() ? this.beginNamingCreatedNode(H, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${H.options.text || "(unnamed)"}`));
      }).catch((q) => console.error("Could not connect the new note", q));
    } catch (i) {
      console.error(
        "CONNECTION_HANDLES_DEBUG: Error creating connected node:",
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
        "CONNECTION_HANDLES_DEBUG: Connector not initialized for",
        this.id
      );
      return;
    }
    this.connector.isEnabled() || this.connector.enable(), this.connector.connectTo(t);
  }
};
re.CLICK_SLOP = 0.5;
let fi = re;
function mu(n, t) {
  if (!n) return !1;
  const e = (i) => i ? `${i.x},${i.y}` : "";
  return n.childId === t.childId && e(n.targetPoint) === e(t.targetPoint);
}
class gu {
  constructor(t) {
    this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
  }
  add(t = {}) {
    if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
      return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
    const e = new fi(t, this.slate);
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
        ...Hd(r),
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
      Promise.all(a.map((h) => h.ready)).then(() => this.addRelationship(t, !0)).catch((h) => console.warn("NODESMANAGER_DEBUG: addRelationship after ready failed", h));
      return;
    }
    const l = t.id;
    if (l) {
      const h = this.allNodes.find((d) => d.relationships?.hasAssociationId?.(l));
      if (h) {
        const d = h.relationships.getAssociations?.().find((u) => u.id === l);
        if (h === r && mu(d, t)) return;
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
function br(n, t, e) {
  const i = t || n.nodes.allNodes, o = (typeof n.isDerivedNode == "function" ? i.filter((r) => !n.isDerivedNode(r)) : i).map(
    (r) => bu(r)
  );
  return e && o.forEach((r, a) => {
    r.options._presentationIndex = a;
  }), {
    options: vu(n.options),
    nodes: o,
    shareId: n.options.shareId || ""
  };
}
async function wr(n, t, e = !1, i = !1, s = {}) {
  const o = typeof n == "string" ? JSON.parse(n) : n, r = e ? null : t.takeInlineDraft?.() ?? null;
  t.beginRemoteApply?.();
  let a = !1;
  try {
    const l = yu(o, t, e, i, s);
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
async function yu(n, t, e, i, { settle: s = !0, linesOnly: o = !1 } = {}) {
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
      const c = wu(l.options), h = t.nodes.one(c.id);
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
      const c = l.options.id || l.options.xPos !== void 0 ? Wi(l.options).id : l.options.id;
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
function bu(n) {
  const t = ct(n.options);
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
        ...i.associations.filter((r) => !o(r.childId)).map((r) => jd(r))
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
function wu(n) {
  return Wi(n);
}
function vu(n) {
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
function xu(n) {
  return br(n);
}
const _u = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), Ps = (n) => typeof n == "boolean", Au = {
  isCategory: Ps,
  categoryName: (n) => typeof n == "string" && n.trim().length > 0 && n.length <= 200,
  ...Object.fromEntries(Object.values(_u).map((n) => [n, Ps]))
};
class Su {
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
        const o = Au[i];
        o && (s == null ? delete e.options[i] : o(s) && (e.options[i] = s));
      }
      ru(e, t.data.options || {});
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
      if (r != null && !Mu(r)) {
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
        this.slate.nodes.one(i.id) || this.slate.nodes.add(Wi(i));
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
    e && await wr(e, this.slate, !1, !0);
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
    bd(this.slate, t);
  }
  onNodeTypeChanged(t) {
    su(this.slate, t);
  }
  onNodeArtworkChanged(t) {
    ou(this.slate, t);
  }
  onSlateInfographicChanged(t) {
    const e = t.data?.infographic;
    e && typeof e == "object" && !Array.isArray(e) ? this.slate.options.infographic = e : delete this.slate.options.infographic;
  }
  onSlateHuddleChanged(t) {
    t.data.huddleType != null && (this.slate.options.huddleType = t.data.huddleType), t.data.huddleEnabled != null && (this.slate.options.huddleEnabled = t.data.huddleEnabled);
  }
}
const Cu = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function Mu(n) {
  if (typeof n != "string" || n.length > 2e5) return !1;
  const t = n.trim();
  return /^[Mm]/.test(t) ? Cu.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const Eu = 40, Ye = "data-sb-moving";
class Tu {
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
      this.canvas.panZoom({
        panning: this.options.panning,
        pinchZoom: this.options.pinchZoom,
        wheelZoom: !1,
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
      }), this.attachWheelHandler(), this.attachTouchPan(), this._moved = () => this.viewMoving();
      for (const t of ["panning", "zoom"]) this.canvas.node?.addEventListener?.(t, this._moved);
      this.isEnabled = !0, this.options.onPanStart && this.canvas.on("panStart", this.options.onPanStart), this.options.onPan && this.canvas.on("panning", this.options.onPan), this.options.onPanEnd && this.canvas.on("panEnd", this.options.onPanEnd), this.options.onZoom && this.canvas.on("zoom", this.options.onZoom), this.options.showControls && this.createZoomControls();
    } catch (t) {
      console.warn("Failed to initialize pan/zoom:", t);
    }
  }
  viewMoving() {
    const t = this.canvas?.node;
    !t?.setAttribute || !t.hasAttribute(Ye) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < Eu || (t.setAttribute(Ye, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(Ye), 180));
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
      if (!i && Math.hypot(p, m) < 6) return;
      u.cancelable && u.preventDefault(), i || (i = !0, this.canvas.dispatch("panStart", { event: u }));
      const g = this.canvas.viewbox(), y = t.getBoundingClientRect(), b = g.width / (y.width || g.width), w = { x: g.x - p * b, y: g.y - m * b, width: g.width, height: g.height };
      e.x = f.clientX, e.y = f.clientY, this.canvas.dispatch("panning", { box: w, event: u }).defaultPrevented || this.canvas.viewbox(w.x, w.y, w.width, w.height);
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
        if (!s && Math.hypot(l, c) < 4) return;
        a.preventDefault(), s || (s = !0, this.canvas.dispatch("panStart", { event: a }));
        const h = this.canvas.viewbox(), d = t.getBoundingClientRect(), u = h.width / (d.width || h.width), f = { x: h.x - l * u, y: h.y - c * u, width: h.width, height: h.height };
        i = { x: a.clientX, y: a.clientY }, this.canvas.dispatch("panning", { box: f, event: a }).defaultPrevented || this.canvas.viewbox(f.x, f.y, f.width, f.height);
      }, r = (a) => {
        document.removeEventListener("mousemove", o), document.removeEventListener("mouseup", r), s && this.canvas.dispatch("panEnd", { event: a });
      };
      document.addEventListener("mousemove", o), document.addEventListener("mouseup", r);
    }, t.addEventListener("mousedown", this._viewOnlyMouse));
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
    for (const v of t) {
      const S = v.options.x ?? 0, E = v.options.y ?? 0, _ = v.options.width ?? 100, M = v.options.height ?? 60;
      e = Math.min(e, S), i = Math.min(i, E), s = Math.max(s, S + _), o = Math.max(o, E + M);
    }
    if (!isFinite(e)) return;
    const r = 50, a = this.getViewportSize(), l = a.w / a.h, c = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
    let h = e, d = i, u = s, f = o, p = 0, m = 0, g = 0, y = 0, b = 1;
    for (let v = 0; v < (c.length ? 4 : 1); v++) {
      h = e, d = i, u = s, f = o;
      for (const A of c) {
        let C = null;
        try {
          C = A.box(b);
        } catch {
          C = null;
        }
        !C || ![C.x, C.y, C.width, C.height].every(Number.isFinite) || (h = Math.min(h, C.x), d = Math.min(d, C.y), u = Math.max(u, C.x + C.width), f = Math.max(f, C.y + C.height));
      }
      g = u - h, y = f - d;
      const S = g + r * 2, E = y + r * 2, _ = S / E;
      p = S, m = E, _ > l ? m = p / l : p = m * l, p < a.w && (p = a.w, m = a.h);
      const M = a.w / p;
      if (Math.abs(M - b) < 5e-3) break;
      b = M;
    }
    const w = h + g / 2, x = d + y / 2;
    this.canvas.viewbox(
      w - p / 2,
      x - m / 2,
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
      clearTimeout(this._shadowsBack), this.canvas.node?.removeAttribute?.(Ye), this.removeZoomControls(), this.isEnabled = !1;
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
class ku {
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
      if (!this.options.enabled || this.slate.isReadOnly?.() || ae(e)) return;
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
class Ru {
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
const Nu = (n) => vr(n) !== "canvas" || !!n.a11y || !!n.embedFonts?.length;
function vr(n) {
  return Qd.includes(n.mode) ? n.mode : "canvas";
}
const Dt = "http://www.w3.org/2000/svg", pi = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))$/i;
function Ou(n, t) {
  const e = (n.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
  if (e.length !== 4 || !e.every(Number.isFinite)) return;
  n.querySelector("rect[data-background-grain]")?.remove();
  const i = n.ownerDocument, s = String(t?.backgroundColor || "").trim();
  let o = null;
  if (pi.test(s) && !/^(#fff(fff)?|white|transparent)$/i.test(s) && !t?.backgroundImage) {
    n.querySelector("rect[data-background]")?.remove();
    const l = Is(i, e);
    l.setAttribute("data-background", ""), l.setAttribute("fill", s);
    let c = null;
    const h = Iu(t);
    if (t?.backgroundColorAsGradient && h.length > 1) {
      const d = t.backgroundGradientType === "radial", u = i.createElementNS(Dt, d ? "radialGradient" : "linearGradient");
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
        const y = i.createElementNS(Dt, "stop");
        y.setAttribute("offset", String(p)), y.setAttribute("stop-color", m), g !== void 0 && g < 1 && y.setAttribute("stop-opacity", String(g)), u.appendChild(y);
      }
      c = i.createElementNS(Dt, "defs"), c.appendChild(u), n.insertBefore(c, n.firstChild), l.setAttribute("fill", "url(#sb-export-background)");
    }
    n.insertBefore(l, c ? c.nextSibling : n.firstChild), o = l;
  }
  const r = t?.backgroundGrain, a = Number(r?.opacity);
  if (r && Number.isFinite(a) && a > 0) {
    const l = (m, g, y, b) => typeof m == "number" && Number.isFinite(m) ? Math.min(Math.max(m, g), y) : b, c = i.createElementNS(Dt, "filter");
    c.setAttribute("id", "sb-export-grain"), c.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((m, g) => c.setAttribute(m, String(e[g])));
    const h = i.createElementNS(Dt, "feTurbulence");
    h.setAttribute("type", "fractalNoise"), h.setAttribute("baseFrequency", String(l(r.frequency, 0.2, 2, 0.9))), h.setAttribute("numOctaves", "2"), h.setAttribute("seed", String(Math.round(l(r.seed, 0, 9999, 1)))), h.setAttribute("stitchTiles", "stitch");
    const d = i.createElementNS(Dt, "feColorMatrix");
    d.setAttribute("type", "saturate"), d.setAttribute("values", "0"), c.append(h, d);
    const u = i.createElementNS(Dt, "defs");
    u.appendChild(c);
    const f = Is(i, e);
    f.setAttribute("data-background-grain", ""), f.setAttribute("filter", "url(#sb-export-grain)"), f.setAttribute("opacity", String(Math.min(a, 0.3))), f.setAttribute("pointer-events", "none");
    const p = o ? o.nextSibling : n.firstChild;
    n.insertBefore(u, p), n.insertBefore(f, u.nextSibling);
  }
}
function Pu(n) {
  n.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function Is(n, t) {
  const e = n.createElementNS(Dt, "rect");
  return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function Iu(n) {
  const t = Array.isArray(n?.backgroundGradientStops) ? n.backgroundGradientStops.filter((i) => i && pi.test(String(i.color).trim()) && Number.isFinite(i.offset)).map((i) => ({ offset: Math.min(Math.max(i.offset, 0), 1), color: String(i.color).trim(), ...Number.isFinite(i.opacity) ? { opacity: Math.min(Math.max(i.opacity, 0), 1) } : {} })) : [];
  if (t.length > 1) return t;
  const e = Array.isArray(n?.backgroundGradientColors) ? n.backgroundGradientColors.filter((i) => pi.test(String(i))) : [];
  return e.map((i, s) => ({ offset: s / (e.length - 1), color: i }));
}
const Gn = "data-export-omit", Du = "data-export-never";
function Lu(n) {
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
function Gu(n, t, e) {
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
function xr(n, t = {}, e) {
  return zu(n, t, [], e);
}
function zu(n, t, e, i, s) {
  const o = n.canvas;
  if (!o) {
    const a = "";
    return i?.(a), a;
  }
  const r = Lu(n);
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
      `[${Du}]`,
      `[${Gn}]`
    ];
    for (const m of Array.from(a.querySelectorAll(`[${sn}]`))) m.removeAttribute(sn);
    for (const m of l)
      a.querySelectorAll(m).forEach((y) => y.remove());
    const c = Gu(n, a, !!(t.backgroundOnly || t.nodes));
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
        let y = 1 / 0, b = 1 / 0, w = -1 / 0, x = -1 / 0;
        for (const v of Array.from(m)) {
          const S = v.getAttribute("data-node-id"), _ = n.nodes?.one?.(S)?.options;
          if (!_) continue;
          const M = _.x || 0, A = _.y || 0, C = _.width || 0, R = _.height || 0, N = Number(
            typeof _.rotate == "object" ? _.rotate?.rotationAngle : _.rotate
          ) || 0;
          if (N) {
            const P = M + C / 2, k = A + R / 2, H = N * Math.PI / 180, q = Math.cos(H), ot = Math.sin(H);
            for (const [pt, _t] of [
              [M, A],
              [M + C, A],
              [M + C, A + R],
              [M, A + R]
            ]) {
              const bt = pt - P, At = _t - k, Ot = P + bt * q - At * ot, lt = k + bt * ot + At * q;
              y = Math.min(y, Ot), b = Math.min(b, lt), w = Math.max(w, Ot), x = Math.max(x, lt);
            }
          } else
            y = Math.min(y, M), b = Math.min(b, A), w = Math.max(w, M + C), x = Math.max(x, A + R);
        }
        for (const v of c)
          y = Math.min(y, v.x), b = Math.min(b, v.y), w = Math.max(w, v.x + v.width), x = Math.max(x, v.y + v.height);
        if (isFinite(y) && w > y) {
          const v = w - y + 80, S = x - b + 40 * 2;
          a.setAttribute(
            "viewBox",
            `${y - 40} ${b - 40} ${v} ${S}`
          ), a.setAttribute("width", String(Math.round(v))), a.setAttribute("height", String(Math.round(S))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
        }
      }
    } catch {
    }
    t.noBackground ? Pu(a) : Ou(a, n.options?.containerStyle);
    const u = vr(t);
    if (u !== "canvas" || t.a11y) {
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
function Bu(n) {
  return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(n);
}
async function Fu(n, t = globalThis.fetch) {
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
async function Hu(n, t = {}, e) {
  const i = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
  Nu({ ...t, mode: i }) && await Xh();
  const s = xr(n, { ...t, mode: i, size: void 0 }), o = s && Bu(s) ? await Fu(s) : s;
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
            (x) => {
              const v = x || new Blob();
              e?.(v), b(v);
            },
            "image/png"
          );
        else {
          const x = f.toDataURL("image/png"), v = t.base64 ? x.split(",")[1] : x;
          e?.(v), b(v);
        }
      }, m.onerror = (x) => {
        URL.revokeObjectURL(y), console.error("EXPORT_DEBUG: PNG rendering failed:", x);
        const v = t.asBinary ? new Blob() : "";
        e?.(v), b(v);
      }, m.src = y;
    });
  } catch (a) {
    console.error("EXPORT_DEBUG: PNG export failed:", a);
    const l = t.asBinary ? new Blob() : "";
    return e?.(l), l;
  }
}
let Bn = null, Ds = !1;
function $u(n) {
  return Ds ? null : (Bn ?? (Bn = import("./canvas-collabRoom-C22LIOYC.mjs").then(
    ({ installRoom: t, roomMethods: e }) => {
      t(n, e), Ds = !0;
    },
    (t) => {
      throw Bn = null, t;
    }
  )), Bn);
}
const sp = /* @__PURE__ */ new Set([4401, 4403]);
function Uu(n) {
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
function ju(n) {
  if (typeof n != "string" || !n) return null;
  const t = n.indexOf(".");
  if (t <= 0) return null;
  const e = Uu(n.slice(0, t));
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
function Yu(n) {
  const t = n && typeof n == "object" ? n : {};
  if (typeof t.token == "string" && t.token) {
    const i = ju(t.token), s = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : i?.exp ?? null;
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
function op(n) {
  if (!n || typeof n != "object") return null;
  const t = n, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
  return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function Wu(n, t) {
  if (n.t !== t.t) return n.t - t.t;
  if (n.c !== t.c) return n.c - t.c;
  const e = n.k ?? "", i = t.k ?? "";
  return e < i ? -1 : e > i ? 1 : 0;
}
const _r = "onSlateReplaced", Xu = /* @__PURE__ */ new Set([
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
  if (!n || n.type === _r || n.type === we) return n;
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
function ap(n) {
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
const qu = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), Hn = (n) => "trade:" + n, Vu = 500;
function Ls(n) {
  return `${n.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}
class qi {
  constructor(t, e = {}) {
    this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = Yu(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.renewAsk = 0, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this.heldForRoom = [], this._relayRefusedSaid = !1, this.slate = t, this.options = {
      wsUrl: "ws://localhost:1234",
      roomName: "default-slate",
      userName: "",
      userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
      ...e
    };
  }
  async init(t) {
    t && Object.assign(this.options, t), this.relayGaveUp = !1, this.renewedInPlace = !1, this.authFailures = 0;
    const e = $u(qi);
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
      if (qu.has(o.type) && !Array.isArray(o.data?.order)) {
        const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
        return [{ ...o, data: { ...o.data, order: r } }];
      }
      return [o];
    });
    if (this.collabMap && this.canWriteRoom())
      for (const i of e) this.writeToRoom(i, Ls(i));
    else if (this.collabMap && this.role === "read")
      for (const i of e) {
        if (this.heldForRoom.length >= Vu) break;
        this.heldForRoom.push({ key: Ls(i), pkg: i });
      }
    for (const i of e)
      this.slate.emitSlateChange?.(i.type, i.data);
  }
  run(t) {
    const e = () => {
      try {
        return t();
      } catch (o) {
        console.warn("COLLAB_DEBUG: Applying packages from the room failed:", o);
      }
    }, i = this.applying ? this.applying.then(e) : e();
    if (!i) return;
    const s = i.catch((o) => console.warn("COLLAB_DEBUG: Applying packages from the room failed:", o)).then(() => {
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
      console.warn("COLLAB_DEBUG: Undo history could not take in the room's changes:", e);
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
    Xu.has(t) || (this.hostChangeAt = Date.now());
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
          this.tradeTruth.set(a, c ? ct(c.options) : null), c && this.fromRecord.add(a);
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
    if (this.absorbLoadedTrades(), !this.trades.size || t?.type === we || t?.type === _r) return [];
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
        console.warn("COLLAB_DEBUG: A note the room's trade record says is a card could not be taken off:", s);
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
      console.warn("COLLAB_DEBUG: A traded note could not be drawn as the server has it:", s);
    }
  }
  joinTradeLines(t) {
    const e = [];
    for (const i of this.tradeLines.get(t) ?? [])
      try {
        const s = this.handleRemotePackage({ type: "addRelationship", data: { ...i } });
        s && typeof s.then == "function" && e.push(s);
      } catch (s) {
        console.warn("COLLAB_DEBUG: A traded note's line could not be drawn:", s);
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
        const r = s.as === "card" ? null : this.slate?.nodes?.one?.(i), a = s.as === "card" ? null : this.tradeTruth.get(i), l = r ? ct(r.options) : a, c = l ? { type: "onNodeAdded", data: { id: i, nodeOptions: { ...l, id: i }, traded: s.r } } : { type: "onNodeDeleted", data: { id: i, isComment: !1, traded: s.r } };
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
      console.warn("COLLAB_DEBUG: The room could not be told of a trade:", i);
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
    return e && this.sawTime(e.t), this.baseline ? e ? Wu(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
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
const Vi = 28, an = 44, yn = 20, Gs = 15, Zu = 4, Ku = 24, Qu = 48, Ju = 20, tf = 32, ef = 15, mi = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5", $n = "#2d6cdf", zs = "#1f56b8", Bs = "#c7ccd4", nf = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${mi}" stroke="#fff" stroke-width="5"/><path d="${mi}" stroke="#1b1f1d" stroke-width="2"/></svg>`, Ar = `url("data:image/svg+xml,${encodeURIComponent(nf)}") 12 12, grab`;
function Sr(n) {
  let t = n % 360;
  return t <= -180 && (t += 360), t > 180 && (t -= 360), t === 0 ? 0 : t;
}
function lp(n, t, e, i, s = {}) {
  const o = Math.atan2(e.y - t.y, e.x - t.x), r = Math.atan2(i.y - t.y, i.x - t.x);
  return Cr(n + (r - o) * 180 / Math.PI, s);
}
function Cr(n, t = {}) {
  let e = n;
  if (t.shift)
    e = Math.round(e / Gs) * Gs;
  else {
    const i = Math.round(e / 90) * 90;
    e = t.coarse && Math.abs(e - i) <= Zu ? i : Math.round(e);
  }
  return Sr(e);
}
function Mr(n, t, e = yn, i = "right") {
  const s = n?.[0], o = n?.[2], r = n?.[4];
  if (!s || !o || !r) return null;
  const a = t > 0 && Number.isFinite(t) ? t : 1, l = (f, p) => {
    const m = f[0] - p[0], g = f[1] - p[1], y = Math.hypot(m, g);
    return y > 1e-9 ? [m / y, g / y] : [0, 0];
  };
  let c = l(o, s), h = l(o, r);
  !c[0] && !c[1] && (c = [1, 0]), !h[0] && !h[1] && (h = [-c[1], c[0]]);
  const d = e / a, u = i === "left" ? [s[0] + (h[0] - c[0]) * d, s[1] + (h[1] - c[1]) * d] : [o[0] + (c[0] + h[0]) * d, o[1] + (c[1] + h[1]) * d];
  return Number.isFinite(u[0]) && Number.isFinite(u[1]) ? u : null;
}
function sf(n, t) {
  const e = n("right");
  return e >= t ? "right" : n("left") > e ? "left" : "right";
}
function of(n, t) {
  if (typeof document > "u" || typeof document.elementFromPoint != "function" || !t) return n.length;
  const e = window.innerWidth || 0, i = window.innerHeight || 0;
  let s = 0;
  for (const o of n) {
    if (!(o.x >= 0 && o.y >= 0 && o.x <= e && o.y <= i)) continue;
    const r = document.elementFromPoint(o.x, o.y);
    r && t.contains(r) && (s += 1);
  }
  return s;
}
function rf(n, t = !1) {
  const e = Number.isFinite(n) ? n : 1 / 0;
  return e < Ku ? { visible: !1, size: 0, hit: 0, offset: 0 } : e < Qu && !t ? { visible: !0, size: Ju, hit: tf, offset: ef } : { visible: !0, size: Vi, hit: an, offset: yn };
}
function af(n, t) {
  const e = n?.[0], i = n?.[2], s = n?.[4];
  if (!e || !i || !s) return 1 / 0;
  const o = t > 0 && Number.isFinite(t) ? t : 1;
  return Math.min(Math.hypot(i[0] - e[0], i[1] - e[1]), Math.hypot(s[0] - i[0], s[1] - i[1])) * o;
}
function lf() {
  try {
    return typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches;
  } catch {
    return !1;
  }
}
function cf(n) {
  try {
    const t = n?.el?.root?.()?.screenCTM?.(), e = t ? Math.hypot(t.a, t.b) : 1;
    return e > 0 && Number.isFinite(e) ? e : 1;
  } catch {
    return 1;
  }
}
function hf(n) {
  n.rect(an, an).addClass("svg_select_handle_rot_hit").attr({
    fill: "#fff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }), n.circle(Vi).addClass("svg_select_handle_rot_knob").attr({
    fill: "#fff",
    stroke: Bs,
    "stroke-width": 1,
    "pointer-events": "all"
  }), n.path(mi).addClass("svg_select_handle_rot_icon").attr({
    fill: "none",
    stroke: $n,
    "stroke-width": 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "pointer-events": "none"
  });
  const t = n.node;
  t.style.cursor = Ar, t.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))", t.setAttribute("data-rotate-knob", ""), t.setAttribute("aria-label", "Rotate");
  const e = () => {
    const i = t.getAttribute("data-state"), s = t.querySelector("circle"), o = t.querySelector("path");
    s?.setAttribute("fill", i === "active" ? zs : i === "hover" ? $n : "#fff"), s?.setAttribute("stroke", i ? zs : Bs), o?.setAttribute("stroke", i ? "#fff" : $n);
  };
  t.__paintKnob = e, t.addEventListener("pointerenter", () => {
    t.getAttribute("data-state") !== "active" && t.setAttribute("data-state", "hover"), e(), n.__relayout?.();
  }), t.addEventListener("pointerleave", () => {
    t.getAttribute("data-state") !== "active" && t.removeAttribute("data-state"), e(), n.__relayout?.();
  });
}
function df(n, t, e) {
  Er(n, e, cf(this));
  const i = () => df.call(this, n, t, e);
  n.__relayout = i, n.node.__relayout = i;
}
function uf(n) {
  n?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
    try {
      t.__relayout?.();
    } catch {
    }
  });
}
function Er(n, t, e) {
  const i = n.node, s = rf(af(t, e), lf());
  if (!s.visible) {
    i.setAttribute("display", "none"), i.setAttribute("data-knob-size", "0");
    return;
  }
  i.removeAttribute("display"), i.setAttribute("data-knob-size", String(s.size));
  const o = i.getAttribute("data-state") === "active", r = o && i.getAttribute("data-knob-side") === "left" ? "left" : o ? "right" : ff(i, t, e, s);
  i.setAttribute("data-knob-side", r);
  const a = Mr(t, e, s.offset, r);
  if (!a) return;
  const [l, c] = a, h = i.getAttribute("data-state") ? 1.1 : 1, d = n.findOne?.("rect"), u = n.findOne?.("circle"), f = n.findOne?.("path"), p = s.hit / e;
  d?.attr({ x: l - p / 2, y: c - p / 2, width: p, height: p, rx: p / 2, ry: p / 2 }), u?.attr({ cx: l, cy: c, r: s.size * h / 2 / e, "stroke-width": 1 / e });
  const m = s.size * 4 / 7 * h / 24 / e;
  f?.attr({ transform: `translate(${l - 12 * m} ${c - 12 * m}) scale(${m})` });
}
function ff(n, t, e, i) {
  try {
    const s = n.getScreenCTM?.();
    let o = n.ownerSVGElement;
    for (; o?.ownerSVGElement; ) o = o.ownerSVGElement;
    if (!s || !o) return "right";
    const r = i.size / 2, a = (l) => {
      const c = Mr(t, e, i.offset, l);
      if (!c) return [];
      const h = s.a * c[0] + s.c * c[1] + s.e, d = s.b * c[0] + s.d * c[1] + s.f;
      return [{ x: h, y: d }, { x: h - r, y: d }, { x: h + r, y: d }, { x: h, y: d - r }, { x: h, y: d + r }];
    };
    return sf((l) => of(a(l), o), 5);
  } catch {
    return "right";
  }
}
class pf {
  constructor() {
    this.el = null;
  }
  show(t, e, i, s = !1) {
    if (typeof document > "u") return;
    if (!this.el) {
      const d = document.createElement("div");
      d.className = "slatebox-rotate-readout", d.setAttribute("aria-hidden", "true"), d.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:3px 8px;border-radius:999px;background:#1b1f1d;color:#fff;font:600 12px/16px system-ui,-apple-system,'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 6px rgba(0,0,0,.3);white-space:nowrap", document.body.appendChild(d), this.el = d;
    }
    this.el.textContent = `${Math.round(t)}°`;
    const o = this.el.offsetWidth || 40, r = this.el.offsetHeight || 22, a = window.innerWidth || 0, l = window.innerHeight || 0, c = Math.max(4, Math.min(s ? e - o / 2 : e + 24, a - o - 4)), h = Math.max(4, Math.min(s ? i - 56 - r : i + 24, l - r - 4));
    this.el.style.transform = `translate(${Math.round(c)}px, ${Math.round(h)}px)`;
  }
  hide() {
    this.el?.remove(), this.el = null;
  }
}
function mf(n) {
  const e = n?.touches?.[0] ?? n?.changedTouches?.[0] ?? n, i = e?.clientX, s = e?.clientY;
  return Number.isFinite(i) && Number.isFinite(s) ? { x: i, y: s } : null;
}
function Tr(n) {
  const { x: t, y: e, width: i, height: s } = n, o = n.rotationAngle || 0;
  if (!o) return { minX: t, minY: e, maxX: t + i, maxY: e + s };
  const r = t + i / 2, a = e + s / 2, l = o * Math.PI / 180, c = Math.cos(l), h = Math.sin(l);
  let d = 1 / 0, u = 1 / 0, f = -1 / 0, p = -1 / 0;
  for (const [g, y] of [[t, e], [t + i, e], [t + i, e + s], [t, e + s]]) {
    const b = g - r, w = y - a, x = r + b * c - w * h, v = a + b * h + w * c;
    d = Math.min(d, x), u = Math.min(u, v), f = Math.max(f, x), p = Math.max(p, v);
  }
  const m = (g) => Math.round(g * 1e6) / 1e6;
  return { minX: m(d), minY: m(u), maxX: m(f), maxY: m(p) };
}
function gf(n, t) {
  if (t.length < 2) return [];
  const e = t.map(Tr), i = Math.min(...e.map((c) => c.minX)), s = Math.max(...e.map((c) => c.maxX)), o = Math.min(...e.map((c) => c.minY)), r = Math.max(...e.map((c) => c.maxY)), a = (i + s) / 2, l = (o + r) / 2;
  return t.map((c, h) => {
    const d = e[h];
    let { x: u, y: f } = c;
    return n === "left" ? u += i - d.minX : n === "right" ? u += s - d.maxX : n === "centerH" ? u += a - (d.minX + d.maxX) / 2 : n === "top" ? f += o - d.minY : n === "bottom" ? f += r - d.maxY : n === "middle" && (f += l - (d.minY + d.maxY) / 2), { id: c.id, x: u, y: f };
  });
}
function yf(n, t) {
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
function gi(n, t, e) {
  const i = Math.min(n.x + n.width + e - t.x, t.x + t.width + e - n.x), s = Math.min(n.y + n.height + e - t.y, t.y + t.height + e - n.y);
  return i > 0 && s > 0 ? { x: i, y: s } : null;
}
const bf = 4e6;
function wf(n, t, { gap: e = 20 } = {}) {
  const i = n.map((h) => ({ ...h })), s = t.map((h) => ({ ...h })), o = (h, d, u, f, p) => {
    const m = h.x + h.width / 2 - (d.x + d.width / 2), g = h.y + h.height / 2 - (d.y + d.height / 2);
    u.y <= u.x ? h.y += (g > 0 || g === 0 && p > 0 ? 1 : -1) * u.y * f : h.x += (m > 0 || m === 0 && p > 0 ? 1 : -1) * u.x * f;
  }, r = Math.max(1, i.length * (s.length + i.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(bf / r)));
  let l = !1;
  for (let h = 0; h < a; h += 1) {
    let d = !1;
    for (let u = 0; u < i.length; u += 1) {
      for (const f of s) {
        const p = gi(i[u], f, e);
        p && (o(i[u], f, p, 1, 1), d = !0);
      }
      for (let f = u + 1; f < i.length; f += 1) {
        const p = gi(i[u], i[f], e);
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
  return l || vf(i, s, e), i.map(({ id: h, x: d, y: u }) => ({ id: h, x: d, y: u }));
}
function vf(n, t, e) {
  const i = [...t], s = [];
  for (const f of n)
    i.some((p) => gi(f, p, e)) ? s.push(f) : i.push(f);
  if (!s.length) return;
  const o = Math.min(...n.map((f) => f.x)), r = i.length ? Math.max(...i.map((f) => f.y + f.height)) + e : Math.min(...n.map((f) => f.y)), a = i.length ? Math.max(...i.map((f) => f.x + f.width)) : o, l = s.reduce((f, p) => f + (p.width + e) * (p.height + e), 0), c = Math.max(a - o, Math.sqrt(l) * 1.5, ...s.map((f) => f.width));
  let h = o, d = r, u = 0;
  for (const f of s)
    h > o && h + f.width > o + c && (h = o, d += u + e, u = 0), f.x = h, f.y = d, h += f.width + e, u = Math.max(u, f.height);
}
function xf(n, t = 20) {
  const e = n.nodes.allNodes, s = (n.freeNodes?.() ?? e).filter((c) => !c.options.isLocked && n.capabilitiesOf?.(c)?.canMove !== !1);
  if (s.length < 1 || e.length < 2) return;
  const o = (c) => ({
    id: c.id ?? c.options.id,
    x: c.options.x || 0,
    y: c.options.y || 0,
    width: c.options.width || 100,
    height: c.options.height || 60
  }), r = new Set(s), l = wf(s.map(o), e.filter((c) => !r.has(c)).map(o), { gap: t }).filter((c, h) => {
    const d = s[h];
    return c.x !== (d.options.x || 0) || c.y !== (d.options.y || 0);
  });
  l.length && (l.forEach((c) => {
    s.find((d) => (d.id ?? d.options.id) === c.id).position(c.x, c.y);
  }), n.broadcast?.("onNodesMove", { nodes: l }));
}
function _f(n, t, e, i = !1) {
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
function Af(n) {
  return (n.freeNodes?.() ?? n.nodes.allNodes).map((t) => ({
    id: t.id,
    x: t.options.x || 0,
    y: t.options.y || 0
  }));
}
class Sf {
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
const kr = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, Rr = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, Cf = 0.8;
function Mf(n) {
  return `url("${n.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function Nr(n, t) {
  const e = typeof n == "string" && kr.test(n.trim()) ? n.trim().slice(1) : "000000", i = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [s, o, r] = [0, 2, 4].map((a) => parseInt(i.slice(a, a + 2), 16));
  return `rgba(${s}, ${o}, ${r}, ${Math.round(t * 100) / 100})`;
}
function Ef(n) {
  if (!Array.isArray(n)) return [];
  const t = [];
  for (const e of n) {
    if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
    const i = e.color.trim(), s = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${s < 1 && kr.test(i) ? Nr(i, s) : i} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
    Rr.test(r) && t.push(r);
  }
  return t;
}
function Tf(n) {
  const t = { image: "", size: "", repeat: "", position: "" };
  if (!n) return t;
  const e = Array.isArray(n.backgroundGradientColors) ? n.backgroundGradientColors.filter((s) => typeof s == "string" && Rr.test(s.trim())).map((s) => s.trim()) : [], i = Ef(n.backgroundGradientStops);
  if (n.backgroundColorAsGradient && (i.length > 1 || e.length > 1)) {
    const s = (i.length > 1 ? i : e).join(", ");
    if (n.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${s})` };
    const o = Number(n.backgroundGradientAngle), r = Number.isFinite(o) && n.backgroundGradientAngle !== null && n.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((o % 360 + 360) % 360)}deg, ${s})` : `linear-gradient(${s})`;
    return { ...t, image: r };
  }
  if (typeof n.backgroundImage == "string" && n.backgroundImage && n.backgroundImage !== "none") {
    const s = n.backgroundSize === "contain" || n.backgroundSize === "repeat" ? n.backgroundSize : "cover", o = Math.min(Math.max(Number(n.backgroundDim) || 0, 0), Cf), r = {
      image: Mf(n.backgroundImage),
      size: s === "repeat" ? "auto" : s,
      repeat: s === "repeat" ? "repeat" : "no-repeat",
      position: "center"
    };
    if (!o) return r;
    const a = Nr(n.backgroundColor, o);
    return {
      image: `linear-gradient(${a}, ${a}), ${r.image}`,
      size: `100% 100%, ${r.size}`,
      repeat: `no-repeat, ${r.repeat}`,
      position: `center, ${r.position}`
    };
  }
  return t;
}
const kf = (n, t) => !!n.groupId && t.groupId === n.groupId && !t.linked, Rf = (n, t) => n !== t && !kf(n, t) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function Nf(n) {
  for (let t = 0; t < n.length; t++) {
    let e = !1;
    for (let i = t + 1; i < n.length && !e; i++) e = Rf(n[t], n[i]);
    if (!e) return n[t];
  }
  return null;
}
function Of(n, t, e) {
  if (t.parentNode !== n) return !1;
  const i = /* @__PURE__ */ new Map();
  for (const u of e) u.element.parentNode === n && i.set(u.element, u);
  const s = [];
  for (const u of Array.from(n.children)) {
    const f = i.get(u);
    f && s.push(f);
  }
  const o = Nf(s), r = o ? s.slice(0, s.indexOf(o)) : s, a = r[r.length - 1] ?? null, l = (u) => Array.prototype.indexOf.call(n.children, u), c = l(t), h = !a || l(a.element) < c, d = !o || c < l(o.element);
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
function Pf(n, t) {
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
const If = (n) => n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2, Ir = (n) => Math.min(1, Math.max(0, n));
function Df(n, t, e = {}) {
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
function Lf(n, t, e, i, s = "prezi", o = If) {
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
function Fs(n, t, e) {
  const i = -n.roll * Math.PI / 180, s = -Math.sin(i) * n.dy, o = Math.cos(i) * n.dy, r = (e ?? t.w) / n.scale, a = (e ?? t.h) / n.scale, l = n.cx - s / n.scale, c = n.cy - o / n.scale;
  return { x: l - r / 2, y: c - a / 2, width: r, height: a };
}
function Gf(n, t, e, i) {
  const s = Math.max(1, e.w), o = Math.max(1, e.h), r = i ?? s, a = i ?? o, l = Math.max(1e-9, n.width), c = Math.max(1e-9, n.height), h = Math.min(r / l, a / c);
  let d = s / h, u = o / h;
  const f = Math.max(t.width, t.height * s / o), p = d > f ? f / d : 1;
  d *= p, u *= p;
  const m = (b, w, x, v) => w >= v ? x + v / 2 : Math.min(x + v - w / 2, Math.max(x + w / 2, b)), g = m(n.x + l / 2, d, t.x, t.width), y = m(n.y + c / 2, u, t.y, t.height);
  return { x: g - l * p / 2, y: y - c * p / 2, width: l * p, height: c * p };
}
function Hs(n) {
  let t = n;
  if (n.length === 1) {
    const i = n[0];
    typeof i == "string" ? t = i.trim().split(/[\s,]+/) : Array.isArray(i) ? t = i : i && typeof i == "object" && (t = [i.x, i.y, i.width, i.height]);
  }
  if (!t || t.length < 4) return null;
  const e = [0, 1, 2, 3].map((i) => Number(t[i]));
  return e.every(Number.isFinite) && e[2] > 0 && e[3] > 0 ? { x: e[0], y: e[1], width: e[2], height: e[3] } : null;
}
function zf(n, t, e) {
  const i = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), s = Math.abs(Math.log(t.scale / n.scale));
  return Math.round(Math.min(2e3, 900 + i * 260 + s * 180));
}
const We = () => {
  const n = new Error("The camera flight was aborted.");
  return n.name = "AbortError", n;
};
class Bf {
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
      const i = Fs(this.state, e, this.hostSide), s = Math.max(1e-6, Math.abs(i.width) * 1e-3);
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
    return s ? Df(s, this.viewport(), { ...t, roll: i }) : null;
  }
  apply(t) {
    const e = Fs(t, this.viewport(), this.hostSide);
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
    const o = this.current(), r = i || !o ? "cut" : e.arc ?? "prezi", a = this.viewport(), l = e.duration ?? (o ? zf(o, s, a) : 0);
    if (r === "cut" || l <= 0 || typeof requestAnimationFrame > "u")
      return e.signal?.aborted ? Promise.reject(We()) : (this.apply(s), e.onFrame?.(s, 1), Promise.resolve({ ...s }));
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
      }, m = () => p(We());
      if (e.signal?.aborted) {
        p(We());
        return;
      }
      e.signal?.addEventListener?.("abort", m), this.cancelCurrent = m;
      const g = (y) => {
        if (f) return;
        u === null && (u = y);
        const b = Ir((y - u) / l), w = Lf(o, s, b, a, r, e.ease);
        this.apply(w), e.onFrame?.(w, b), b < 1 ? this.raf = requestAnimationFrame(g) : p();
      };
      this.raf = requestAnimationFrame(g);
    });
    return c.catch(() => {
    }), c;
  }
  async drill(t, e = {}) {
    const { drillPlan: i } = await import("./canvas-drillNav-BC2qZcrG.mjs"), s = i({ ...t, view: this.viewport() });
    if (!this.slate) return s.to;
    if (this.stop(), e.signal?.aborted) throw We();
    return this.apply(s.from), this.flyTo({ state: s.to }, { arc: s.arc, duration: s.duration, reduced: s.arc === "cut", signal: e.signal, onFrame: e.onFrame });
  }
  bounds(t) {
    if (t === void 0) return this.limits ? { ...this.limits } : null;
    if (t === null)
      return this.limits = null, this.unhold?.(), this.unhold = null, null;
    const e = Hs([t]);
    if (!e) throw new RangeError("camera.bounds takes a box with a finite x and y and a width and height above 0, or null.");
    this.limits = e;
    const i = this.slate?.canvas;
    if (!i || typeof i.viewbox != "function") return { ...e };
    if (!this.unhold) {
      const s = Object.prototype.hasOwnProperty.call(i, "viewbox"), o = i.viewbox, r = this, a = function(...l) {
        if (!l.length || l[0] == null || r.writing || !r.limits) return o.apply(this, l);
        const c = Hs(l);
        if (!c) return o.apply(this, l);
        const h = Gf(c, r.limits, r.viewport(), r.hostSide);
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
let $s = !1;
function Ff() {
  if ($s) return;
  let n;
  try {
    n = Gt?.prototype;
  } catch {
    return;
  }
  if (typeof n?.id != "function" || typeof Ke != "function" || ($s = !0, n.__sbScopedIds)) return;
  const t = n.id;
  D(Gt, {
    id(e) {
      if (e === void 0 && this.node && !this.node.id) {
        const i = Jo(this.node);
        i && (this.node.id = Ke(this.type).replace(/(\d+)$/, `-${i}-$1`));
      }
      return t.call(this, e);
    }
  }), n.__sbScopedIds = !0;
}
let yi = null, Hf = null;
const Us = () => Hf ?? (Hf = import("./canvas-effects-Dr1QPlKC.mjs").then((n) => yi = n));
let bi = null, $f = null;
const js = () => $f ?? ($f = import("./canvas-pathEffects-B5LTW27p.mjs").then((n) => bi = n)), Ys = yn + an / 2 + 4, Uf = (n) => {
  const t = n?.options, e = t?.sbPart;
  return t?.sbRole === "backdrop" || e?.section === "page" && (e.slot === "backdrop" || e.slot === "glow");
}, jf = ["canMove", "canResize", "canRotate", "canDuplicate", "canConnect", "canEditText"];
function Yf(n) {
  return { left: n.left, top: n.top, right: n.right, bottom: n.bottom, width: n.right - n.left, height: n.bottom - n.top };
}
const ln = class ln {
  constructor(t, e = {}) {
    if (this._undoListenersWaiting = /* @__PURE__ */ new Map(), this._lineTool = null, this.selectedNodes = [], this.groupResizeRotate = null, this._entered = null, this._coordinateIntervalId = null, this._lastPointerDown = null, this._windowPointerDownHandler = null, this._othersChange = 0, this._undoPointers = /* @__PURE__ */ new Set(), this._undoGestureHandlers = [], this._destroyed = !1, this._applyingRemote = 0, this._onlyHere = 0, this._held = /* @__PURE__ */ new Set(), this._loadsInFlight = /* @__PURE__ */ new Set(), this._hadGroupSelection = !1, this._emitDeferred = !1, this._emitQueue = [], this._birdsEyeTimeoutId = null, this._coordDisplayTimeoutId = null, this._nodeNotifyTimeoutId = null, this._liveRegion = null, this._announcementsHeld = 0, this._resizeObserver = null, this._dragPolicies = [], this._selectionListeners = [], this._selectionNoticeQueued = !1, this._selectedLine = null, this._frameGestures = /* @__PURE__ */ new Set(), this._frameMovingSent = !1, this._frameQueued = !1, this._frameLastKey = "", this._frameViewTimer = null, this._frameSettleTimer = null, this._frameRecheck = null, this._settled = /* @__PURE__ */ new Map(), this._settledTimer = null, this._fontWaits = /* @__PURE__ */ new Map(), this._recheck = /* @__PURE__ */ new Set(), this._recheckQueued = !1, this._policyAuthority = 0, this._governedDragNode = null, this._arrowKeys = null, this._viewSizeW = 0, this._viewSizeH = 0, this._decoRefreshQueued = !1, typeof t == "string") {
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
      availableFilters: Sd(),
      availableAnimations: hd()
    };
  }
  init() {
    this.canvas = zi().addTo(this.element), this.canvas.node.setAttribute(li, ah()), Ff(), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
    const t = this.canvas.node;
    t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
    const e = this.element.getBoundingClientRect();
    this.options.viewPort = this.options.viewPort || {};
    const i = this.options.viewPort.originalWidth || Math.round(e.width) || 800, s = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
    this.options.viewPort.originalWidth = i, this.options.viewPort.originalHeight = s;
    const o = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
    this.canvas.viewbox(o, r, i, s), this._setupResizeObserver(), this.nodes = new gu(this), this.invoker = new Su(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new Tu(this, this.options.panZoom);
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
      for (const [w, x] of this._undoListenersWaiting) x(this.undoRedo.subscribe?.(w) ?? (() => {
      }));
      this._undoListenersWaiting.clear(), this.options.showUndoRedo !== !1 && this.undoRedo.snap?.(!0);
    }, c = Ih();
    c ? l(c) : Dh().then((b) => {
      this._destroyed || l(b);
    }).catch((b) => console.warn("SLATE: the undo history could not load", b)), this.setupUndoGestures(), this.multiSelection = new ku(this, {
      enabled: this.options.showMultiSelect !== !1
    }), this.grid = new Ru(this, {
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
    }, f = Lh();
    f ? u(f) : this.options.enabled !== !1 && Gh().then((b) => {
      !this._destroyed && !this.mediaInput && u(b);
    }).catch((b) => console.warn("SLATE: the video-address paste could not load", b));
    const p = (b) => {
      this.contextMenu = new b.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
    }, m = zh();
    m ? p(m) : this.options.enabled !== !1 && Bh().then((b) => {
      !this._destroyed && !this.contextMenu && p(b);
    }).catch((b) => console.warn("SLATE: the right-click menu could not load", b)), this.collab = new qi(this), this.zoomSlider = new Sf(this, {
      enabled: this.options.showZoom || !1
    });
    const g = (b) => {
      this.presentation = new b.Presentation(this);
    }, y = $h();
    y ? g(y) : Uh().then((b) => {
      !this._destroyed && !this.presentation && g(b);
    }).catch((b) => console.warn("SLATE: the presentation mode could not load", b)), this.camera = new Bf(this), this.viewCull = dh(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
      this._destroyed || this.addCoordinateDisplay();
    }, 150));
  }
  destroy() {
    try {
      this._lineTool?.cancel();
    } catch {
    }
    if (this._destroyed = !0, this._dragPolicies = [], this._governedDragNode = null, this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameSettleTimer && clearTimeout(this._frameSettleTimer), this._settledTimer && clearTimeout(this._settledTimer), this._settledTimer = null, this._settled.clear(), this._fontWaits.clear(), this._recheck.clear(), this._frameRecheck !== null && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(this._frameRecheck), this._selectedLine = null, this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null), typeof window < "u") {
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
    const e = xd(Tf(t), t.backgroundGrain, () => this.applyContainerStyle()), i = this.element;
    i.style.backgroundImage = e.image, i.style.backgroundSize = e.size, i.style.backgroundRepeat = e.repeat, i.style.backgroundPosition = e.position, t.backgroundColor && (i.style.backgroundColor = t.backgroundColor), wd(this.canvas, t.backgroundGlows);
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
    if (!this.options.showCoordinates) return;
    const t = document.createElement("div");
    t.id = "slate-coordinates", t.style.cssText = `
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(0, 0, 0, 0.7);
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 12px;
      pointer-events: none;
      z-index: 1000;
      min-width: 150px;
    `, this.element.style.position = this.element.style.position || "relative", this.element.appendChild(t), t.style.cssText, this.element, t.textContent = "x: 0, y: 0, zoom: 1.00", this.updateCoordinateDisplay(), this.startCoordinatePolling();
  }
  startCoordinatePolling() {
    this._destroyed || (this._coordinateIntervalId = setInterval(() => {
      this._destroyed || this.updateCoordinateDisplay();
    }, 200));
  }
  updateCoordinateDisplay() {
    const t = this.element.querySelector(
      "#slate-coordinates"
    );
    if (t)
      try {
        let e = { x: 0, y: 0 }, i = 1;
        if (this.panZoom && this.panZoom.isInitialized())
          e = this.getPan(), i = this.getZoom();
        else {
          const o = this.canvas.viewbox();
          e = { x: o.x, y: o.y }, i = (this.element.getBoundingClientRect().width || o.width) / o.width || 1;
        }
        const s = `x: ${Math.round(e.x)}, y: ${Math.round(
          e.y
        )}, zoom: ${i.toFixed(2)}`;
        t.textContent = s, Math.random() < 0.1;
      } catch (e) {
        console.error("COORD_DEBUG: Error updating coordinates:", e), t.textContent = "x: ?, y: ?, zoom: ?";
      }
  }
  makeResponsive() {
  }
  addNode(t = {}) {
    const e = this.nodes.add(t);
    return this._nodeNotifyTimeoutId = setTimeout(() => {
      this._destroyed || this.notifyNodeChanged(), e.announcedByCreator || this.announce(`Node added: ${e.options.text || "(unnamed)"}`);
    }, 100), this.broadcast("onNodeAdded", {
      id: e.id,
      nodeOptions: ct(e.options)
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
      Of(t, e, o);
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
        Pf(r, a) && (o = !0);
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
    this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((i) => !this.mayMove(i) || this.capabilitiesOf(i).canRotate === !1) || this.addGroupRotateHandle(t);
  }
  addGroupRotateHandle(t) {
    const e = this.groupResizeRotate;
    if (e)
      try {
        const i = t.x + t.width / 2, s = t.y + t.height / 2, o = e.group().addClass("slatebox-group-rotate");
        hf(o);
        const r = o.node;
        r.setAttribute("aria-label", "Rotate selection"), r.style.touchAction = "none";
        const { x: a, y: l, width: c, height: h } = t, d = [
          [a, l],
          [i, l],
          [a + c, l],
          [a + c, s],
          [a + c, l + h],
          [i, l + h],
          [a, l + h],
          [a, s]
        ], u = () => {
          const A = e.node.getScreenCTM?.(), C = A ? Math.hypot(A.a, A.b) : 1;
          return C > 0 && Number.isFinite(C) ? C : 1;
        }, f = () => Er(o, d, u());
        o.__relayout = f, r.__relayout = f, f();
        const p = new pf();
        let m = !1, g = 0, y = { x: 0, y: 0 }, b = [];
        const w = () => {
          const A = e.node.getScreenCTM();
          return A ? { x: A.a * i + A.c * s + A.e, y: A.b * i + A.d * s + A.f } : { x: 0, y: 0 };
        }, x = (A) => {
          const C = A * Math.PI / 180, R = Math.cos(C), N = Math.sin(C);
          b.forEach((P) => {
            const k = P.cx - i, H = P.cy - s, q = i + k * R - H * N, ot = s + k * N + H * R, pt = P.node.options.width || 0, _t = P.node.options.height || 0, bt = P.node.options.rotate = P.node.options.rotate || {};
            bt.rotationAngle = A ? Sr(P.angle + A) : P.angle, P.node.position(q - pt / 2, ot - _t / 2);
          });
        };
        let v = 0;
        const S = (A) => {
          if (!m) return;
          this.frameGestureStart("group-rotate");
          const C = Math.atan2(A.clientY - y.y, A.clientX - y.x), R = A.pointerType === "touch";
          v = Cr((C - g) * 180 / Math.PI, { shift: A.shiftKey, coarse: R }), x(v);
          const N = mf(A);
          N && p.show(v, N.x, N.y, R);
        }, E = () => {
          m = !1, p.hide(), document.documentElement.style.cursor = "", r.removeAttribute("data-state"), r.__paintKnob?.(), window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("keydown", M, !0);
        }, _ = () => {
          m && (E(), this.broadcast("onNodesMove", {
            nodeOptions: this.selectedNodes.map((A) => ct(A.options))
          }), this.announce(`Rotated the selection by ${Math.round(v)} degrees`), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        }, M = (A) => {
          A.key !== "Escape" || !m || (A.preventDefault(), A.stopImmediatePropagation(), E(), x(0), this.announce("Rotate cancelled"), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        };
        o.on("pointerdown", (A) => {
          ae(A) || (A.preventDefault?.(), A.stopPropagation?.(), m = !0, v = 0, y = w(), g = Math.atan2(A.clientY - y.y, A.clientX - y.x), b = this.selectedNodes.map((C) => ({
            node: C,
            cx: (C.options.x || 0) + (C.options.width || 0) / 2,
            cy: (C.options.y || 0) + (C.options.height || 0) / 2,
            angle: C.options.rotate?.rotationAngle || 0
          })), r.setAttribute("data-state", "active"), r.__paintKnob?.(), f(), document.documentElement.style.cursor = Ar, window.addEventListener("pointermove", S), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _), window.addEventListener("keydown", M, !0));
        });
      } catch {
      }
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
        o?.isConnected && (s = Yf(o.getBoundingClientRect()));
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
      uf(this.element);
      for (const t of [...this.selectedNodes, this._connHoverOwner]) t?.updateConnectionHandlePositions();
      this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameViewTimer = setTimeout(() => {
        this._frameViewTimer = null, this.settleFrameSoon();
      }, 180), this.sendMovingFrame();
    }
  }
  noteSettled(t, e) {
    this._destroyed || typeof this.options.events?.onNotesSettled != "function" || (this._settled.has(t.id) || this._settled.set(t.id, { width: e.width, height: e.height }), this.recheckWhenFontsReady(t), !this._settledTimer && (this._settledTimer = setTimeout(() => this.flushSettled(), 0)));
  }
  refitWhenFontLoads(t) {
    if (this._destroyed || typeof document > "u") return;
    const e = document.fonts;
    if (!e?.check || !e?.load) return;
    const i = String(t.options.fontFamily || "").split(",")[0].trim().replace(/['"]/g, "");
    if (!i) return;
    const s = `${Number(t.options.fontSize) || 16}px "${i}"`;
    let o = !0;
    try {
      o = e.check(s);
    } catch {
      return;
    }
    if (o) return;
    const r = this._fontWaits.get(s);
    if (r) {
      r.add(t);
      return;
    }
    this._fontWaits.set(s, /* @__PURE__ */ new Set([t])), Promise.resolve().then(() => e.load(s)).catch(() => []).then((a) => {
      const l = this._fontWaits.get(s);
      if (this._fontWaits.delete(s), !(this._destroyed || !l || !Array.isArray(a) || !a.length))
        for (const c of l) this.refitQuietly(c);
    });
  }
  recheckWhenFontsReady(t) {
    if (typeof document > "u" || typeof requestAnimationFrame > "u") return;
    const e = document.fonts;
    if (!e?.ready?.then || (this._recheck.add(t), this._recheckQueued)) return;
    this._recheckQueued = !0;
    const i = () => new Promise((o) => requestAnimationFrame(() => o(void 0)));
    (async () => {
      await i();
      for (let o = 0; o < 5 && e.status === "loading"; o++) await Promise.resolve(e.ready).catch(() => {
      });
      await i();
    })().then(() => {
      this._recheckQueued = !1;
      const o = [...this._recheck];
      if (this._recheck.clear(), !this._destroyed)
        for (const r of o) this.refitQuietly(r);
    });
  }
  refitQuietly(t) {
    try {
      t.refitText();
    } catch (e) {
      console.warn("SLATE_EVENTS_DEBUG: a note's words could not be fitted again", e);
    }
  }
  flushSettled() {
    if (this._settledTimer = null, this._destroyed) return;
    const t = [];
    for (const [e, i] of this._settled) {
      const s = this.nodes.one(e);
      if (!s || s._removed) continue;
      const { width: o, height: r } = s.options;
      o === i.width && r === i.height || t.push({ id: e, width: o, height: r, before: i });
    }
    if (this._settled.clear(), !!t.length)
      try {
        this.options.events?.onNotesSettled?.(t);
      } catch (e) {
        console.warn("SLATE_EVENTS_DEBUG: onNotesSettled handler threw", e);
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
    return Number.isFinite(s) && s < e.top ? Math.ceil(e.top - s) : t.length === 1 ? Math.ceil(35 * i + 9) : yn + Vi / 2 + 4;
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
      const x = b - l, v = w - c, S = l + x * d - v * u, E = c + x * u + v * d;
      f = Math.min(f, S), p = Math.min(p, E), m = Math.max(m, S), g = Math.max(g, E);
    }
    return { minX: f, minY: p, maxX: m, maxY: g };
  }
  alignNodes(t, e) {
    const i = this.freeNodes(e || this.getSelectedNodes()).filter((s) => this.mayMove(s));
    !i || i.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(i, gf(t, i.map((s) => this.layoutBoxOf(s))));
  }
  distributeNodes(t, e) {
    const i = this.freeNodes(e || this.getSelectedNodes()).filter((s) => this.mayMove(s));
    !i || i.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(i, yf(t, i.map((s) => this.layoutBoxOf(s))));
  }
  layoutBoxOf(t) {
    const e = t.options;
    return { id: t.id, x: e.x || 0, y: e.y || 0, width: e.width || 0, height: e.height || 0, rotationAngle: e.rotate?.rotationAngle || 0 };
  }
  moveToPositions(t, e) {
    e.forEach((i, s) => t[s].position(i.x, i.y)), this.broadcast("onNodesMove", {
      nodeOptions: t.map((i) => ct(i.options))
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
    const i = "grp-" + ed(8);
    return e.forEach((s) => {
      s.options.groupId = i;
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      nodeOptions: e.map((s) => ct(s.options))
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
        ...ct(o.options),
        groupId: null
      }))
    }), this.selectNodes(s);
  }
  lockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((i) => i.lock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((i) => ct(i.options))
    }), this.updateSelectionResizeRotate());
  }
  unlockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((i) => i.unlock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((i) => ct(i.options))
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
      return typeof t != "string" ? !1 : bi ? bi.playPathEffect(this, t, e, i) : e !== "flow" && ![t, ...i.path ?? []].some((l) => this.nodes?.one?.(l)?.svgGroup?.node) ? !1 : (js().then((l) => l.playPathEffect(this, t, e, i)).catch(() => {
      }), !0);
    const s = typeof t == "string" ? this.nodes?.one?.(t) : null;
    if (yi) return yi.playNodeEffect(s, e, i);
    const o = Number(s?.options?.width), r = Number(s?.options?.height);
    return !!s?.svgGroup?.node && o > 0 && r > 0 && ["ripple", "pulse", "glow", "shake"].includes(e) ? (Us().then((l) => l.playNodeEffect(s, e, i)).catch(() => {
    }), !0) : !1;
  }
  preloadEffects() {
    return Promise.all([Us(), js()]).then(() => {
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
    return !t || this._dragPolicies.length === 0 ? null : Wd(this._dragPolicies, t);
  }
  capabilitiesOf(t) {
    if (this._policyAuthority > 0) return Pn;
    const e = this._dragPolicies.length === 0 ? Pn : this.governanceOf(t)?.capabilities ?? Pn, i = this.hostCapabilities(t), s = Uf(t) ? { canConnect: !1, ...!(this.selectedNodes || []).includes(t) && { canMove: !1 } } : null;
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
    for (const o of jf) i[o] === !1 && (s[o] = !1);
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
    return Xd(t, s, i.padding ?? 0);
  }
  exportJSON(t, e) {
    const i = br(this, t, e);
    return JSON.stringify(i);
  }
  async loadJSON(t, e = !1, i = !1, s, o = {}) {
    await wr(t, this, e, i, { settle: !o.partial, linesOnly: o.linesOnly }), o.partial || this.loaded(o.history);
  }
  settleLoad({ history: t } = {}) {
    this._destroyed || (this.keepFramesBehind(), this.keepLinesUnderNotes(), this.loaded(t));
  }
  loaded(t) {
    this.viewCull?.refresh(), this.collab?.documentLoaded?.(), t !== !1 && (this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0));
  }
  snapshot() {
    return xu(this);
  }
  svg(t, e) {
    return xr(this, t, e);
  }
  async png(t, e) {
    return Hu(this, t, e);
  }
  pngSync(t) {
    return this.png(t);
  }
  removeLayoutOverlaps(t) {
    xf(this, t);
  }
  applyLayout(t, e, i) {
    _f(this, t, e, i);
  }
  packageLayout() {
    return Af(this);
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
let Ws = ln;
const cp = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), Wf = 6e3, Xf = 600, qf = 6, Vf = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function ie(n) {
  if (n == null) return null;
  const t = n instanceof Date ? n.getTime() : typeof n == "number" ? n : Date.parse(n);
  return Number.isFinite(t) ? t : null;
}
const Ve = (n) => String(n ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), Zf = (n) => (n.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), Xs = "Suggesting…", Kf = "Waiting for you";
function hp(n, { landing: t = !1 } = {}) {
  const e = n.plan?.steps ?? [], i = e.findIndex((o) => o.status === "stopped");
  if (i >= 0) return "Stopped: " + Ve(e[i].text);
  if (t) return Xs;
  if (n.waiting) return Kf;
  if (n.status === "live" && ie(n.endedAt ?? null) === null && Zf(n)) return Xs;
  if (e.length) {
    const o = e.findIndex((a) => a.status === "doing");
    if (e.every((a) => a.status === "done" || a.status === "skipped")) return "Done";
    const r = o >= 0 ? o : Math.min(Math.max(n.plan.current ?? 0, 0), e.length - 1);
    return Ve(e[r].text);
  }
  return Ve(n.message ?? "") || null;
}
function dp(n) {
  return (n.plan?.steps ?? []).map((t) => Vf[t.status] + " " + (t.status === "stopped" ? "Stopped: " : "") + Ve(t.text));
}
function up(n, t, { holdMs: e = Wf, fadeMs: i = Xf, max: s = qf } = {}) {
  const o = [];
  for (const r of n) {
    if (!r || typeof r.agentKey != "string") continue;
    const a = ie(r.expiresAt), l = ie(r.endedAt);
    if (r.status === "live" && l === null) {
      if (a === null || t >= a) continue;
      o.push({ record: r, opacity: 1, until: a });
      continue;
    }
    const h = (l ?? ie(r.updatedAt) ?? t) + e;
    t >= h + i || o.push({ record: r, opacity: t <= h ? 1 : 1 - (t - h) / i, until: h + i });
  }
  return o.sort((r, a) => (ie(a.record.updatedAt) ?? 0) - (ie(r.record.updatedAt) ?? 0)), o.slice(0, s);
}
export {
  Z as $,
  fr as A,
  op as B,
  sn as C,
  Yu as D,
  we as E,
  Kd as F,
  _r as G,
  Wu as H,
  Fn as I,
  ap as J,
  D as K,
  ut as L,
  ze as M,
  Ce as N,
  $e as O,
  Ge as P,
  mn as Q,
  sp as R,
  zi as S,
  rn as T,
  Da as U,
  Xu as V,
  Et as W,
  J as X,
  O as Y,
  qu as Z,
  j as _,
  nr as a,
  pf as a0,
  df as a1,
  hf as a2,
  Gs as a3,
  Sr as a4,
  mf as a5,
  Ar as a6,
  lp as a7,
  Cr as a8,
  cp as a9,
  Ws as aa,
  dp as ab,
  hp as ac,
  up as ad,
  Mn as b,
  rh as c,
  jo as d,
  Jf as e,
  tp as f,
  ws as g,
  Ko as h,
  ae as i,
  br as j,
  wr as k,
  ed as l,
  Jo as m,
  on as n,
  nd as o,
  In as p,
  Df as q,
  _s as r,
  Hi as s,
  th as t,
  ip as u,
  ct as v,
  or as w,
  mr as x,
  np as y,
  ep as z
};
