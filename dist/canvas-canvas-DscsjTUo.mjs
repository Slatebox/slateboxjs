var xa = Object.create, un = Object.defineProperty, _a = Object.getOwnPropertyDescriptor, Ca = Object.getOwnPropertyNames, Sa = Object.getPrototypeOf, Aa = Object.prototype.hasOwnProperty, k = (n, t) => () => (t || (n((t = { exports: {} }).exports, t), n = null), t.exports), be = (n, t) => {
  let e = {};
  for (var i in n)
    un(e, i, {
      get: n[i],
      enumerable: !0
    });
  return un(e, Symbol.toStringTag, { value: "Module" }), e;
}, Ma = (n, t, e, i) => {
  if (t && typeof t == "object" || typeof t == "function")
    for (var s = Ca(t), o = 0, r = s.length, a; o < r; o++)
      a = s[o], !Aa.call(n, a) && a !== e && un(n, a, {
        get: ((c) => t[c]).bind(null, a),
        enumerable: !(i = _a(t, a)) || i.enumerable
      });
  return n;
}, Ea = (n, t, e) => (e = n != null ? xa(Sa(n)) : {}, Ma(un(e, "default", {
  value: n,
  enumerable: !0
}), n));
const ti = {}, wo = [];
function G(n, t) {
  if (Array.isArray(n)) {
    for (const e of n) G(e, t);
    return;
  }
  if (typeof n == "object") {
    for (const e in n) G(e, n[e]);
    return;
  }
  vo(Object.getOwnPropertyNames(t)), ti[n] = Object.assign(ti[n] || {}, t);
}
function mt(n) {
  return ti[n] || {};
}
function Ta() {
  return [...new Set(wo)];
}
function vo(n) {
  wo.push(...n);
}
var qt = /* @__PURE__ */ k((n, t) => {
  t.exports = function(e) {
    try {
      return !!e();
    } catch {
      return !0;
    }
  };
}), Cn = /* @__PURE__ */ k((n, t) => {
  var e = qt();
  t.exports = !e(function() {
    var i = function() {
    }.bind();
    return typeof i != "function" || i.hasOwnProperty("prototype");
  });
}), ee = /* @__PURE__ */ k((n, t) => {
  var e = Cn(), i = Function.prototype, s = i.call, o = e && i.bind.bind(s, s);
  t.exports = e ? o : function(r) {
    return function() {
      return s.apply(r, arguments);
    };
  };
}), xo = /* @__PURE__ */ k((n, t) => {
  var e = ee();
  t.exports = e({}.isPrototypeOf);
}), Pt = /* @__PURE__ */ k((n, t) => {
  var e = function(i) {
    return i && i.Math === Math && i;
  };
  t.exports = e(typeof globalThis == "object" && globalThis) || e(typeof window == "object" && window) || e(typeof self == "object" && self) || e(typeof global == "object" && global) || e(typeof n == "object" && n) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), ka = /* @__PURE__ */ k((n, t) => {
  var e = Cn(), i = Function.prototype, s = i.apply, o = i.call;
  t.exports = typeof Reflect == "object" && Reflect.apply || (e ? o.bind(s) : function() {
    return o.apply(s, arguments);
  });
}), Sn = /* @__PURE__ */ k((n, t) => {
  var e = ee(), i = e({}.toString), s = e("".slice);
  t.exports = function(o) {
    return s(i(o), 8, -1);
  };
}), _o = /* @__PURE__ */ k((n, t) => {
  var e = Sn(), i = ee();
  t.exports = function(s) {
    if (e(s) === "Function") return i(s);
  };
}), jt = /* @__PURE__ */ k((n, t) => {
  var e = typeof document == "object" && document.all;
  t.exports = typeof e > "u" && e !== void 0 ? function(i) {
    return typeof i == "function" || i === e;
  } : function(i) {
    return typeof i == "function";
  };
}), $e = /* @__PURE__ */ k((n, t) => {
  var e = qt();
  t.exports = !e(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), Ti = /* @__PURE__ */ k((n, t) => {
  var e = Cn(), i = Function.prototype.call;
  t.exports = e ? i.bind(i) : function() {
    return i.apply(i, arguments);
  };
}), Ra = /* @__PURE__ */ k((n) => {
  var t = {}.propertyIsEnumerable, e = Object.getOwnPropertyDescriptor, i = e && !t.call({ 1: 2 }, 1);
  n.f = i ? function(o) {
    var r = e(this, o);
    return !!r && r.enumerable;
  } : t;
}), Co = /* @__PURE__ */ k((n, t) => {
  t.exports = function(e, i) {
    return {
      enumerable: !(e & 1),
      configurable: !(e & 2),
      writable: !(e & 4),
      value: i
    };
  };
}), Na = /* @__PURE__ */ k((n, t) => {
  var e = ee(), i = qt(), s = Sn(), o = Object, r = e("".split);
  t.exports = i(function() {
    return !o("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return s(a) === "String" ? r(a, "") : o(a);
  } : o;
}), So = /* @__PURE__ */ k((n, t) => {
  t.exports = function(e) {
    return e == null;
  };
}), ki = /* @__PURE__ */ k((n, t) => {
  var e = So(), i = TypeError;
  t.exports = function(s) {
    if (e(s)) throw new i("Can't call method on " + s);
    return s;
  };
}), Ao = /* @__PURE__ */ k((n, t) => {
  var e = Na(), i = ki();
  t.exports = function(s) {
    return e(i(s));
  };
}), Ue = /* @__PURE__ */ k((n, t) => {
  var e = jt();
  t.exports = function(i) {
    return typeof i == "object" ? i !== null : e(i);
  };
}), Ri = /* @__PURE__ */ k((n, t) => {
  t.exports = {};
}), Pa = /* @__PURE__ */ k((n, t) => {
  var e = Ri(), i = Pt(), s = jt(), o = function(r) {
    return s(r) ? r : void 0;
  };
  t.exports = function(r, a) {
    return arguments.length < 2 ? o(e[r]) || o(i[r]) : e[r] && e[r][a] || i[r] && i[r][a];
  };
}), Oa = /* @__PURE__ */ k((n, t) => {
  var e = Pt().navigator, i = e && e.userAgent;
  t.exports = i ? String(i) : "";
}), Da = /* @__PURE__ */ k((n, t) => {
  var e = Pt(), i = Oa(), s = e.process, o = e.Deno, r = s && s.versions || o && o.version, a = r && r.v8, c, l;
  a && (c = a.split("."), l = c[0] > 0 && c[0] < 4 ? 1 : +(c[0] + c[1])), !l && i && (c = i.match(/Edge\/(\d+)/), (!c || c[1] >= 74) && (c = i.match(/Chrome\/(\d+)/), c && (l = +c[1]))), t.exports = l;
}), Mo = /* @__PURE__ */ k((n, t) => {
  var e = Da(), i = qt(), s = Pt().String;
  t.exports = !!Object.getOwnPropertySymbols && !i(function() {
    var o = Symbol("symbol detection");
    return !s(o) || !(Object(o) instanceof Symbol) || !Symbol.sham && e && e < 41;
  });
}), Eo = /* @__PURE__ */ k((n, t) => {
  var e = Mo();
  t.exports = e && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), To = /* @__PURE__ */ k((n, t) => {
  var e = Pa(), i = jt(), s = xo(), o = Eo(), r = Object;
  t.exports = o ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var c = e("Symbol");
    return i(c) && s(c.prototype, r(a));
  };
}), Ia = /* @__PURE__ */ k((n, t) => {
  var e = String;
  t.exports = function(i) {
    try {
      return e(i);
    } catch {
      return "Object";
    }
  };
}), ko = /* @__PURE__ */ k((n, t) => {
  var e = jt(), i = Ia(), s = TypeError;
  t.exports = function(o) {
    if (e(o)) return o;
    throw new s(i(o) + " is not a function");
  };
}), La = /* @__PURE__ */ k((n, t) => {
  var e = ko(), i = So();
  t.exports = function(s, o) {
    var r = s[o];
    return i(r) ? void 0 : e(r);
  };
}), za = /* @__PURE__ */ k((n, t) => {
  var e = Ti(), i = jt(), s = Ue(), o = TypeError;
  t.exports = function(r, a) {
    var c, l;
    if (a === "string" && i(c = r.toString) && !s(l = e(c, r)) || i(c = r.valueOf) && !s(l = e(c, r)) || a !== "string" && i(c = r.toString) && !s(l = e(c, r))) return l;
    throw new o("Can't convert object to primitive value");
  };
}), Ga = /* @__PURE__ */ k((n, t) => {
  t.exports = !0;
}), Ba = /* @__PURE__ */ k((n, t) => {
  var e = Pt(), i = Object.defineProperty;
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
}), Ro = /* @__PURE__ */ k((n, t) => {
  var e = Ga(), i = Pt(), s = Ba(), o = "__core-js_shared__", r = t.exports = i[o] || s(o, {});
  (r.versions || (r.versions = [])).push({
    version: "3.49.0",
    mode: e ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), Ha = /* @__PURE__ */ k((n, t) => {
  var e = Ro();
  t.exports = function(i, s) {
    return e[i] || (e[i] = s || {});
  };
}), Fa = /* @__PURE__ */ k((n, t) => {
  var e = ki(), i = Object;
  t.exports = function(s) {
    return i(e(s));
  };
}), Ni = /* @__PURE__ */ k((n, t) => {
  var e = ee(), i = Fa(), s = e({}.hasOwnProperty);
  t.exports = Object.hasOwn || function(r, a) {
    return s(i(r), a);
  };
}), $a = /* @__PURE__ */ k((n, t) => {
  var e = ee(), i = 0, s = Math.random(), o = e(1.1.toString);
  t.exports = function(r) {
    return "Symbol(" + (r === void 0 ? "" : r) + ")_" + o(++i + s, 36);
  };
}), Ye = /* @__PURE__ */ k((n, t) => {
  var e = Pt(), i = Ha(), s = Ni(), o = $a(), r = Mo(), a = Eo(), c = e.Symbol, l = i("wks"), h = a ? c.for || c : c && c.withoutSetter || o;
  t.exports = function(d) {
    return s(l, d) || (l[d] = r && s(c, d) ? c[d] : h("Symbol." + d)), l[d];
  };
}), Ua = /* @__PURE__ */ k((n, t) => {
  var e = Ti(), i = Ue(), s = To(), o = La(), r = za(), a = Ye(), c = TypeError, l = a("toPrimitive");
  t.exports = function(h, d) {
    if (!i(h) || s(h)) return h;
    var u = o(h, l), f;
    if (u) {
      if (d === void 0 && (d = "default"), f = e(u, h, d), !i(f) || s(f)) return f;
      throw new c("Can't convert object to primitive value");
    }
    return d === void 0 && (d = "number"), r(h, d);
  };
}), No = /* @__PURE__ */ k((n, t) => {
  var e = Ua(), i = To();
  t.exports = function(s) {
    var o = e(s, "string");
    return i(o) ? o : o + "";
  };
}), Ya = /* @__PURE__ */ k((n, t) => {
  var e = Pt(), i = Ue(), s = e.document, o = i(s) && i(s.createElement);
  t.exports = function(r) {
    return o ? s.createElement(r) : {};
  };
}), Po = /* @__PURE__ */ k((n, t) => {
  var e = $e(), i = qt(), s = Ya();
  t.exports = !e && !i(function() {
    return Object.defineProperty(s("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), Xa = /* @__PURE__ */ k((n) => {
  var t = $e(), e = Ti(), i = Ra(), s = Co(), o = Ao(), r = No(), a = Ni(), c = Po(), l = Object.getOwnPropertyDescriptor;
  n.f = t ? l : function(d, u) {
    if (d = o(d), u = r(u), c) try {
      return l(d, u);
    } catch {
    }
    if (a(d, u)) return s(!e(i.f, d, u), d[u]);
  };
}), Wa = /* @__PURE__ */ k((n, t) => {
  var e = qt(), i = jt(), s = /#|\.prototype\./, o = function(h, d) {
    var u = a[r(h)];
    return u === l ? !0 : u === c ? !1 : i(d) ? e(d) : !!d;
  }, r = o.normalize = function(h) {
    return String(h).replace(s, ".").toLowerCase();
  }, a = o.data = {}, c = o.NATIVE = "N", l = o.POLYFILL = "P";
  t.exports = o;
}), qa = /* @__PURE__ */ k((n, t) => {
  var e = _o(), i = ko(), s = Cn(), o = e(e.bind);
  t.exports = function(r, a) {
    return i(r), a === void 0 ? r : s ? o(r, a) : function() {
      return r.apply(a, arguments);
    };
  };
}), ja = /* @__PURE__ */ k((n, t) => {
  var e = $e(), i = qt();
  t.exports = e && i(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), Za = /* @__PURE__ */ k((n, t) => {
  var e = Ue(), i = String, s = TypeError;
  t.exports = function(o) {
    if (e(o)) return o;
    throw new s(i(o) + " is not an object");
  };
}), Va = /* @__PURE__ */ k((n) => {
  var t = $e(), e = Po(), i = ja(), s = Za(), o = No(), r = TypeError, a = Object.defineProperty, c = Object.getOwnPropertyDescriptor, l = "enumerable", h = "configurable", d = "writable";
  n.f = t ? i ? function(f, p, m) {
    if (s(f), p = o(p), s(m), typeof f == "function" && p === "prototype" && "value" in m && d in m && !m[d]) {
      var g = c(f, p);
      g && g[d] && (f[p] = m.value, m = {
        configurable: h in m ? m[h] : g[h],
        enumerable: l in m ? m[l] : g[l],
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
}), Ka = /* @__PURE__ */ k((n, t) => {
  var e = $e(), i = Va(), s = Co();
  t.exports = e ? function(o, r, a) {
    return i.f(o, r, s(1, a));
  } : function(o, r, a) {
    return o[r] = a, o;
  };
}), Oo = /* @__PURE__ */ k((n, t) => {
  var e = Pt(), i = ka(), s = _o(), o = jt(), r = Xa().f, a = Wa(), c = Ri(), l = qa(), h = Ka(), d = Ni();
  Ro();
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
    var m = f.target, g = f.global, y = f.stat, b = f.proto, w = g ? e : y ? e[m] : e[m] && e[m].prototype, v = g ? c : c[m] || h(c, m, {})[m], x = v.prototype, _, A, C, M, S, E, N, P, O;
    for (M in p)
      _ = a(g ? M : m + (y ? "." : "#") + M, f.forced), A = !_ && w && d(w, M), E = v[M], A && (f.dontCallGetSet ? (O = r(w, M), N = O && O.value) : N = w[M]), S = A && N ? N : p[M], !(!_ && !b && typeof E == typeof S) && (f.bind && A ? P = l(S, e) : f.wrap && A ? P = u(S) : b && o(S) ? P = s(S) : P = S, (f.sham || S && S.sham || E && E.sham) && h(P, "sham", !0), h(v, M, P), b && (C = m + "Prototype", d(c, C) || h(c, C, {}), h(c[C], M, S), f.real && x && (_ || !x[M]) && h(x, M, S)));
  };
}), Qa = /* @__PURE__ */ k((n, t) => {
  var e = Math.ceil, i = Math.floor;
  t.exports = Math.trunc || function(o) {
    var r = +o;
    return (r > 0 ? i : e)(r);
  };
}), Do = /* @__PURE__ */ k((n, t) => {
  var e = Qa();
  t.exports = function(i) {
    var s = +i;
    return s !== s || s === 0 ? 0 : e(s);
  };
}), Ja = /* @__PURE__ */ k((n, t) => {
  var e = Do(), i = Math.max, s = Math.min;
  t.exports = function(o, r) {
    var a = e(o);
    return a < 0 ? i(a + r, 0) : s(a, r);
  };
}), tc = /* @__PURE__ */ k((n, t) => {
  var e = Do(), i = Math.min;
  t.exports = function(s) {
    var o = e(s);
    return o > 0 ? i(o, 9007199254740991) : 0;
  };
}), ec = /* @__PURE__ */ k((n, t) => {
  var e = tc();
  t.exports = function(i) {
    return e(i.length);
  };
}), nc = /* @__PURE__ */ k((n, t) => {
  var e = Ao(), i = Ja(), s = ec(), o = function(r) {
    return function(a, c, l) {
      var h = e(a), d = s(h);
      if (d === 0) return !r && -1;
      var u = i(l, d), f;
      if (r && c !== c) {
        for (; d > u; )
          if (f = h[u++], f !== f) return !0;
      } else for (; d > u; u++) if ((r || u in h) && h[u] === c) return r || u || 0;
      return !r && -1;
    };
  };
  t.exports = {
    includes: o(!0),
    indexOf: o(!1)
  };
}), ic = /* @__PURE__ */ k((n, t) => {
  t.exports = function() {
  };
}), sc = /* @__PURE__ */ k(() => {
  var n = Oo(), t = nc().includes, e = qt(), i = ic(), s = e(function() {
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
}), Io = /* @__PURE__ */ k((n, t) => {
  var e = Pt(), i = Ri();
  t.exports = function(s, o) {
    var r = i[s + "Prototype"], a = r && r[o];
    if (a) return a;
    var c = e[s], l = c && c.prototype;
    return l && l[o];
  };
}), oc = /* @__PURE__ */ k((n, t) => {
  sc();
  var e = Io();
  t.exports = e("Array", "includes");
}), rc = /* @__PURE__ */ k((n, t) => {
  var e = Ue(), i = Sn(), s = Ye()("match");
  t.exports = function(o) {
    var r;
    return e(o) && ((r = o[s]) !== void 0 ? !!r : i(o) === "RegExp");
  };
}), ac = /* @__PURE__ */ k((n, t) => {
  var e = rc(), i = TypeError;
  t.exports = function(s) {
    if (e(s)) throw new i("The method doesn't accept regular expressions");
    return s;
  };
}), cc = /* @__PURE__ */ k((n, t) => {
  var e = Ye()("toStringTag"), i = {};
  i[e] = "z", t.exports = String(i) === "[object z]";
}), lc = /* @__PURE__ */ k((n, t) => {
  var e = cc(), i = jt(), s = Sn(), o = Ye()("toStringTag"), r = Object, a = s(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", c = function(l, h) {
    try {
      return l[h];
    } catch {
    }
  };
  t.exports = e ? s : function(l) {
    var h, d, u;
    return l === void 0 ? "Undefined" : l === null ? "Null" : typeof (d = c(h = r(l), o)) == "string" ? d : a ? s(h) : (u = s(h)) === "Object" && i(h.callee) ? "Arguments" : u;
  };
}), hc = /* @__PURE__ */ k((n, t) => {
  var e = lc(), i = String;
  t.exports = function(s) {
    if (e(s) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return i(s);
  };
}), dc = /* @__PURE__ */ k((n, t) => {
  var e = Ye()("match");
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
}), uc = /* @__PURE__ */ k(() => {
  var n = Oo(), t = ee(), e = ac(), i = ki(), s = hc(), o = dc(), r = t("".indexOf);
  n({
    target: "String",
    proto: !0,
    forced: !o("includes")
  }, { includes: function(c) {
    return !!~r(s(i(this)), s(e(c)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), fc = /* @__PURE__ */ k((n, t) => {
  uc();
  var e = Io();
  t.exports = e("String", "includes");
}), pc = /* @__PURE__ */ k((n, t) => {
  var e = xo(), i = oc(), s = fc(), o = Array.prototype, r = String.prototype;
  t.exports = function(a) {
    var c = a.includes;
    return a === o || e(o, a) && c === o.includes ? i : typeof a == "string" || a === r || e(r, a) && c === r.includes ? s : c;
  };
}), mc = /* @__PURE__ */ k((n, t) => {
  var e = pc();
  t.exports = e;
}), Jt = /* @__PURE__ */ Ea(mc());
function Pi(n, t) {
  let e;
  const i = n.length, s = [];
  for (e = 0; e < i; e++) s.push(t(n[e]));
  return s;
}
function gc(n, t) {
  let e;
  const i = n.length, s = [];
  for (e = 0; e < i; e++) t(n[e]) && s.push(n[e]);
  return s;
}
function Dn(n) {
  return n % 360 * Math.PI / 180;
}
function Lo(n) {
  return n.replace(/([A-Z])/g, function(t, e) {
    return "-" + e.toLowerCase();
  });
}
function zo(n) {
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function ne(n, t, e, i) {
  return (t == null || e == null) && (i = i || n.bbox(), t == null ? t = i.width / i.height * e : e == null && (e = i.height / i.width * t)), {
    width: t,
    height: e
  };
}
function ei(n, t) {
  const e = n.origin;
  let i = n.ox != null ? n.ox : n.originX != null ? n.originX : "center", s = n.oy != null ? n.oy : n.originY != null ? n.originY : "center";
  e != null && ([i, s] = Array.isArray(e) ? e : typeof e == "object" ? [e.x, e.y] : [e, e]);
  const o = typeof i == "string", r = typeof s == "string";
  if (o || r) {
    const { height: a, width: c, x: l, y: h } = t.bbox();
    o && (i = (0, Jt.default)(i).call(i, "left") ? l : (0, Jt.default)(i).call(i, "right") ? l + c : l + c / 2), r && (s = (0, Jt.default)(s).call(s, "top") ? h : (0, Jt.default)(s).call(s, "bottom") ? h + a : h + a / 2);
  }
  return [i, s];
}
const yc = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), ni = (n) => yc.has(n.nodeName), bc = (n, t, e = {}) => {
  const i = { ...t };
  for (const s in i) i[s].valueOf() === e[s] && delete i[s];
  Object.keys(i).length ? n.node.setAttribute("data-svgjs", JSON.stringify(i)) : (n.node.removeAttribute("data-svgjs"), n.node.removeAttribute("svgjs:data"));
}, Oi = "http://www.w3.org/2000/svg", wc = "http://www.w3.org/1999/xhtml", In = "http://www.w3.org/2000/xmlns/", Xe = "http://www.w3.org/1999/xlink", Y = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function Di() {
  return Y.window;
}
var Ii = class {
};
const te = {}, Li = "___SYMBOL___ROOT___";
function Ie(n, t = Oi) {
  return Y.document.createElementNS(t, n);
}
function dt(n, t = !1) {
  if (n instanceof Ii) return n;
  if (typeof n == "object") return Ln(n);
  if (n == null) return new te[Li]();
  if (typeof n == "string" && n.trim().charAt(0) !== "<") return Ln(Y.document.querySelector(n));
  const e = t ? Y.document.createElement("div") : Ie("svg");
  return e.innerHTML = n.trim(), n = Ln(e.firstElementChild), e.removeChild(e.firstElementChild), n;
}
function V(n, t) {
  return t && (t instanceof Y.window.Node || t.ownerDocument && t instanceof t.ownerDocument.defaultView.Node) ? t : Ie(n);
}
function ut(n) {
  if (!n) return null;
  if (n.instance instanceof Ii) return n.instance;
  if (n.nodeName === "#document-fragment") return new te.Fragment(n);
  let t = zo(n.nodeName || "Dom");
  return t === "LinearGradient" || t === "RadialGradient" ? t = "Gradient" : te[t] || (t = "Dom"), new te[t](n);
}
let Ln = ut;
function X(n, t = n.name, e = !1) {
  return te[t] = n, e && (te[Li] = n), vo(Object.getOwnPropertyNames(n.prototype)), n;
}
function vc(n) {
  return te[n];
}
let xc = 1e3;
function Go(n) {
  return "Svgjs" + zo(n) + xc++;
}
function Bo(n) {
  for (let t = n.children.length - 1; t >= 0; t--) Bo(n.children[t]);
  return n.id && (n.id = Go(n.nodeName)), n;
}
function L(n, t) {
  let e, i;
  for (n = Array.isArray(n) ? n : [n], i = n.length - 1; i >= 0; i--) for (e in t) n[i].prototype[e] = t[e];
}
function Z(n) {
  return function(...t) {
    const e = t[t.length - 1];
    return e && e.constructor === Object && !(e instanceof Array) ? n.apply(this, t.slice(0, -1)).attr(e) : n.apply(this, t);
  };
}
function _c() {
  return this.parent().children();
}
function Cc() {
  return this.parent().index(this);
}
function Sc() {
  return this.siblings()[this.position() + 1];
}
function Ac() {
  return this.siblings()[this.position() - 1];
}
function Mc() {
  const n = this.position();
  return this.parent().add(this.remove(), n + 1), this;
}
function Ec() {
  const n = this.position();
  return this.parent().add(this.remove(), n ? n - 1 : 0), this;
}
function Tc() {
  return this.parent().add(this.remove()), this;
}
function kc() {
  return this.parent().add(this.remove(), 0), this;
}
function Rc(n) {
  n = dt(n), n.remove();
  const t = this.position();
  return this.parent().add(n, t), this;
}
function Nc(n) {
  n = dt(n), n.remove();
  const t = this.position();
  return this.parent().add(n, t + 1), this;
}
function Pc(n) {
  return n = dt(n), n.before(this), this;
}
function Oc(n) {
  return n = dt(n), n.after(this), this;
}
G("Dom", {
  siblings: _c,
  position: Cc,
  next: Sc,
  prev: Ac,
  forward: Mc,
  backward: Ec,
  front: Tc,
  back: kc,
  before: Rc,
  after: Nc,
  insertBefore: Pc,
  insertAfter: Oc
});
const Ho = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Dc = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Ic = /rgb\((\d+),(\d+),(\d+)\)/, Lc = /^(#[^\s]+)$/, zc = /\)\s*,?\s*/, Gc = /\s/g, ps = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, ms = /^rgb\(/, gs = /^(\s+)?$/, ys = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Bc = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, zt = /[\s,]+/, zi = /[MLHVCSQTAZ]/i;
function Hc() {
  const n = this.attr("class");
  return n == null ? [] : n.trim().split(zt);
}
function Fc(n) {
  return this.classes().indexOf(n) !== -1;
}
function $c(n) {
  if (!this.hasClass(n)) {
    const t = this.classes();
    t.push(n), this.attr("class", t.join(" "));
  }
  return this;
}
function Uc(n) {
  return this.hasClass(n) && this.attr("class", this.classes().filter(function(t) {
    return t !== n;
  }).join(" ")), this;
}
function Yc(n) {
  return this.hasClass(n) ? this.removeClass(n) : this.addClass(n);
}
G("Dom", {
  classes: Hc,
  hasClass: Fc,
  addClass: $c,
  removeClass: Uc,
  toggleClass: Yc
});
const Ke = (n) => n.startsWith("--") ? n : Lo(n);
function Xc(n, t) {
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
        const s = Ke(i);
        e[i] = this.node.style.getPropertyValue(s);
      }
      return e;
    }
    if (typeof n == "string") return this.node.style.getPropertyValue(Ke(n));
    if (typeof n == "object") for (const i in n) this.node.style.setProperty(Ke(i), n[i] == null || gs.test(n[i]) ? "" : n[i]);
  }
  return arguments.length === 2 && this.node.style.setProperty(Ke(n), t == null || gs.test(t) ? "" : t), this;
}
function Wc() {
  return this.css("display", "");
}
function qc() {
  return this.css("display", "none");
}
function jc() {
  return this.css("display") !== "none";
}
G("Dom", {
  css: Xc,
  show: Wc,
  hide: qc,
  visible: jc
});
function Zc(n, t, e) {
  if (n == null) return this.data(Pi(gc(this.node.attributes, (i) => i.nodeName.indexOf("data-") === 0), (i) => i.nodeName.slice(5)));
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
G("Dom", { data: Zc });
function Vc(n, t) {
  if (typeof arguments[0] == "object") for (const e in n) this.remember(e, n[e]);
  else {
    if (arguments.length === 1) return this.memory()[n];
    this.memory()[n] = t;
  }
  return this;
}
function Kc() {
  if (arguments.length === 0) this._memory = {};
  else for (let n = arguments.length - 1; n >= 0; n--) delete this.memory()[arguments[n]];
  return this;
}
function Qc() {
  return this._memory = this._memory || {};
}
G("Dom", {
  remember: Vc,
  forget: Kc,
  memory: Qc
});
function Jc(n) {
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
function tl(n) {
  const t = Math.max(0, Math.min(255, Math.round(n))).toString(16);
  return t.length === 1 ? "0" + t : t;
}
function ie(n, t) {
  for (let e = t.length; e--; ) if (n[t[e]] == null) return !1;
  return !0;
}
function el(n, t) {
  const e = ie(n, "rgb") ? {
    _a: n.r,
    _b: n.g,
    _c: n.b,
    _d: 0,
    space: "rgb"
  } : ie(n, "xyz") ? {
    _a: n.x,
    _b: n.y,
    _c: n.z,
    _d: 0,
    space: "xyz"
  } : ie(n, "hsl") ? {
    _a: n.h,
    _b: n.s,
    _c: n.l,
    _d: 0,
    space: "hsl"
  } : ie(n, "lab") ? {
    _a: n.l,
    _b: n.a,
    _c: n.b,
    _d: 0,
    space: "lab"
  } : ie(n, "lch") ? {
    _a: n.l,
    _b: n.c,
    _c: n.h,
    _d: 0,
    space: "lch"
  } : ie(n, "cmyk") ? {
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
function nl(n) {
  return n === "lab" || n === "xyz" || n === "lch";
}
function zn(n, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? n + (t - n) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? n + (t - n) * (2 / 3 - e) * 6 : n;
}
var Nt = class nt {
  constructor(...t) {
    this.init(...t);
  }
  static isColor(t) {
    return t && (t instanceof nt || this.isRgb(t) || this.test(t));
  }
  static isRgb(t) {
    return t && typeof t.r == "number" && typeof t.g == "number" && typeof t.b == "number";
  }
  static random(t = "vibrant", e) {
    const { random: i, round: s, sin: o, PI: r } = Math;
    if (t === "vibrant") {
      const a = 24 * i() + 57, c = 38 * i() + 45, l = 360 * i();
      return new nt(a, c, l, "lch");
    } else if (t === "sine") {
      e = e ?? i();
      const a = s(80 * o(2 * r * e / 0.5 + 0.01) + 150), c = s(50 * o(2 * r * e / 0.5 + 4.6) + 200), l = s(100 * o(2 * r * e / 0.5 + 2.3) + 150);
      return new nt(a, c, l);
    } else if (t === "pastel") {
      const a = 8 * i() + 86, c = 17 * i() + 9, l = 360 * i();
      return new nt(a, c, l, "lch");
    } else if (t === "dark") {
      const a = 10 + 10 * i(), c = 50 * i() + 86, l = 360 * i();
      return new nt(a, c, l, "lch");
    } else if (t === "rgb") {
      const a = 255 * i(), c = 255 * i(), l = 255 * i();
      return new nt(a, c, l);
    } else if (t === "lab") {
      const a = 100 * i(), c = 256 * i() - 128, l = 256 * i() - 128;
      return new nt(a, c, l, "lab");
    } else if (t === "grey") {
      const a = 255 * i();
      return new nt(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(t) {
    return typeof t == "string" && (ps.test(t) || ms.test(t));
  }
  cmyk() {
    const { _a: t, _b: e, _c: i } = this.rgb(), [s, o, r] = [
      t,
      e,
      i
    ].map((d) => d / 255), a = Math.min(1 - s, 1 - o, 1 - r);
    if (a === 1) return new nt(0, 0, 0, 1, "cmyk");
    const c = (1 - s - a) / (1 - a), l = (1 - o - a) / (1 - a), h = (1 - r - a) / (1 - a);
    return new nt(c, l, h, a, "cmyk");
  }
  hsl() {
    const { _a: t, _b: e, _c: i } = this.rgb(), [s, o, r] = [
      t,
      e,
      i
    ].map((p) => p / 255), a = Math.max(s, o, r), c = Math.min(s, o, r), l = (a + c) / 2, h = a === c, d = a - c, u = h ? 0 : l > 0.5 ? d / (2 - a - c) : d / (a + c), f = h ? 0 : a === s ? ((o - r) / d + (o < r ? 6 : 0)) / 6 : a === o ? ((r - s) / d + 2) / 6 : a === r ? ((s - o) / d + 4) / 6 : 0;
    return new nt(360 * f, 100 * u, 100 * l, "hsl");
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
      const d = el(t, e);
      Object.assign(this, d);
    } else if (typeof t == "string") if (ms.test(t)) {
      const d = t.replace(Gc, ""), [u, f, p] = Ic.exec(d).slice(1, 4).map((m) => parseInt(m));
      Object.assign(this, {
        _a: u,
        _b: f,
        _c: p,
        _d: 0,
        space: "rgb"
      });
    } else if (ps.test(t)) {
      const d = (m) => parseInt(m, 16), [, u, f, p] = Dc.exec(Jc(t)).map(d);
      Object.assign(this, {
        _a: u,
        _b: f,
        _c: p,
        _d: 0,
        space: "rgb"
      });
    } else throw Error("Unsupported string format, can't construct Color");
    const { _a: r, _b: a, _c: c, _d: l } = this, h = this.space === "rgb" ? {
      r,
      g: a,
      b: c
    } : this.space === "xyz" ? {
      x: r,
      y: a,
      z: c
    } : this.space === "hsl" ? {
      h: r,
      s: a,
      l: c
    } : this.space === "lab" ? {
      l: r,
      a,
      b: c
    } : this.space === "lch" ? {
      l: r,
      c: a,
      h: c
    } : this.space === "cmyk" ? {
      c: r,
      m: a,
      y: c,
      k: l
    } : {};
    Object.assign(this, h);
  }
  lab() {
    const { x: t, y: e, z: i } = this.xyz(), s = 116 * e - 16, o = 500 * (t - e), r = 200 * (e - i);
    return new nt(s, o, r, "lab");
  }
  lch() {
    const { l: t, a: e, b: i } = this.lab(), s = Math.sqrt(e ** 2 + i ** 2);
    let o = 180 * Math.atan2(i, e) / Math.PI;
    return o < 0 && (o *= -1, o = 360 - o), new nt(t, s, o, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (nl(this.space)) {
      let { x: t, y: e, z: i } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l: u, a: f, b: p } = this;
        if (this.space === "lch") {
          const { c: x, h: _ } = this, A = Math.PI / 180;
          f = x * Math.cos(A * _), p = x * Math.sin(A * _);
        }
        const m = (u + 16) / 116, g = f / 500 + m, y = m - p / 200, b = 16 / 116, w = 8856e-6, v = 7.787;
        t = 0.95047 * (g ** 3 > w ? g ** 3 : (g - b) / v), e = 1 * (m ** 3 > w ? m ** 3 : (m - b) / v), i = 1.08883 * (y ** 3 > w ? y ** 3 : (y - b) / v);
      }
      const s = t * 3.2406 + e * -1.5372 + i * -0.4986, o = t * -0.9689 + e * 1.8758 + i * 0.0415, r = t * 0.0557 + e * -0.204 + i * 1.057, a = Math.pow, c = 31308e-7, l = s > c ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, h = o > c ? 1.055 * a(o, 1 / 2.4) - 0.055 : 12.92 * o, d = r > c ? 1.055 * a(r, 1 / 2.4) - 0.055 : 12.92 * r;
      return new nt(255 * l, 255 * h, 255 * d);
    } else if (this.space === "hsl") {
      let { h: t, s: e, l: i } = this;
      if (t /= 360, e /= 100, i /= 100, e === 0)
        return i *= 255, new nt(i, i, i);
      const s = i < 0.5 ? i * (1 + e) : i + e - i * e, o = 2 * i - s, r = 255 * zn(o, s, t + 1 / 3), a = 255 * zn(o, s, t), c = 255 * zn(o, s, t - 1 / 3);
      return new nt(r, a, c);
    } else if (this.space === "cmyk") {
      const { c: t, m: e, y: i, k: s } = this, o = 255 * (1 - Math.min(1, t * (1 - s) + s)), r = 255 * (1 - Math.min(1, e * (1 - s) + s)), a = 255 * (1 - Math.min(1, i * (1 - s) + s));
      return new nt(o, r, a);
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
    const [t, e, i] = this._clamped().map(tl);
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
    ].map((g) => g / 255), a = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, c = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92, l = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92, h = (a * 0.4124 + c * 0.3576 + l * 0.1805) / 0.95047, d = (a * 0.2126 + c * 0.7152 + l * 0.0722) / 1, u = (a * 0.0193 + c * 0.1192 + l * 0.9505) / 1.08883, f = h > 8856e-6 ? Math.pow(h, 1 / 3) : 7.787 * h + 16 / 116, p = d > 8856e-6 ? Math.pow(d, 1 / 3) : 7.787 * d + 16 / 116, m = u > 8856e-6 ? Math.pow(u, 1 / 3) : 7.787 * u + 16 / 116;
    return new nt(f, p, m, "xyz");
  }
  _clamped() {
    const { _a: t, _b: e, _c: i } = this.rgb(), { max: s, min: o, round: r } = Math, a = (c) => s(0, o(r(c), 255));
    return [
      t,
      e,
      i
    ].map(a);
  }
}, J = class Fo {
  constructor(...t) {
    this.init(...t);
  }
  clone() {
    return new Fo(this);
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
    I.isMatrixLike(t) || (t = new I(t));
    const { x: e, y: i } = this;
    return this.x = t.a * e + t.c * i + t.e, this.y = t.b * e + t.d * i + t.f, this;
  }
};
function il(n, t) {
  return new J(n, t).transformO(this.screenCTM().inverseO());
}
function se(n, t, e) {
  return Math.abs(t - n) < 1e-6;
}
var I = class it {
  constructor(...t) {
    this.init(...t);
  }
  static formatTransforms(t) {
    const e = t.flip === "both" || t.flip === !0, i = t.flip && (e || t.flip === "x") ? -1 : 1, s = t.flip && (e || t.flip === "y") ? -1 : 1, o = t.skew && t.skew.length ? t.skew[0] : isFinite(t.skew) ? t.skew : isFinite(t.skewX) ? t.skewX : 0, r = t.skew && t.skew.length ? t.skew[1] : isFinite(t.skew) ? t.skew : isFinite(t.skewY) ? t.skewY : 0, a = t.scale && t.scale.length ? t.scale[0] * i : isFinite(t.scale) ? t.scale * i : isFinite(t.scaleX) ? t.scaleX * i : i, c = t.scale && t.scale.length ? t.scale[1] * s : isFinite(t.scale) ? t.scale * s : isFinite(t.scaleY) ? t.scaleY * s : s, l = t.shear || 0, h = t.rotate || t.theta || 0, d = new J(t.origin || t.around || t.ox || t.originX, t.oy || t.originY), u = d.x, f = d.y, p = new J(t.position ?? t.px ?? t.positionX ?? NaN, t.py ?? t.positionY ?? NaN), m = p.x, g = p.y, y = new J(t.translate || t.tx || t.translateX, t.ty || t.translateY), b = y.x, w = y.y, v = new J(t.relative || t.rx || t.relativeX, t.ry || t.relativeY);
    return {
      scaleX: a,
      scaleY: c,
      skewX: o,
      skewY: r,
      shear: l,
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
    const s = t.a * e.a + t.c * e.b, o = t.b * e.a + t.d * e.b, r = t.a * e.c + t.c * e.d, a = t.b * e.c + t.d * e.d, c = t.e + t.a * e.e + t.c * e.f, l = t.f + t.b * e.e + t.d * e.f;
    return i.a = s, i.b = o, i.c = r, i.d = a, i.e = c, i.f = l, i;
  }
  around(t, e, i) {
    return this.clone().aroundO(t, e, i);
  }
  aroundO(t, e, i) {
    const s = t || 0, o = e || 0;
    return this.translateO(-s, -o).lmultiplyO(i).translateO(s, o);
  }
  clone() {
    return new it(this);
  }
  decompose(t = 0, e = 0) {
    const i = this.a, s = this.b, o = this.c, r = this.d, a = this.e, c = this.f, l = i * r - s * o, h = l > 0 ? 1 : -1, d = h * Math.sqrt(i * i + s * s), u = Math.atan2(h * s, h * i), f = 180 / Math.PI * u, p = (i * o + s * r) / l;
    return {
      scaleX: d,
      scaleY: o * d / (p * i - s) || r * d / (p * s + i),
      shear: p,
      rotate: f,
      translateX: a - t + t * i + e * o,
      translateY: c - e + t * s + e * r,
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
    const e = new it(t);
    return se(this.a, e.a) && se(this.b, e.b) && se(this.c, e.c) && se(this.d, e.d) && se(this.e, e.e) && se(this.f, e.f);
  }
  flip(t, e) {
    return this.clone().flipO(t, e);
  }
  flipO(t, e) {
    return t === "x" ? this.scaleO(-1, 1, e, 0) : t === "y" ? this.scaleO(1, -1, 0, e) : this.scaleO(-1, -1, t, e || t);
  }
  init(t) {
    const e = it.fromArray([
      1,
      0,
      0,
      1,
      0,
      0
    ]);
    return t = t instanceof gt ? t.matrixify() : typeof t == "string" ? it.fromArray(t.split(zt).map(parseFloat)) : Array.isArray(t) ? it.fromArray(t) : typeof t == "object" && it.isMatrixLike(t) ? t : typeof t == "object" ? new it().transform(t) : arguments.length === 6 ? it.fromArray([].slice.call(arguments)) : e, this.a = t.a != null ? t.a : e.a, this.b = t.b != null ? t.b : e.b, this.c = t.c != null ? t.c : e.c, this.d = t.d != null ? t.d : e.d, this.e = t.e != null ? t.e : e.e, this.f = t.f != null ? t.f : e.f, this;
  }
  inverse() {
    return this.clone().inverseO();
  }
  inverseO() {
    const t = this.a, e = this.b, i = this.c, s = this.d, o = this.e, r = this.f, a = t * s - e * i;
    if (!a) throw new Error("Cannot invert " + this);
    const c = s / a, l = -e / a, h = -i / a, d = t / a, u = -(c * o + h * r), f = -(l * o + d * r);
    return this.a = c, this.b = l, this.c = h, this.d = d, this.e = u, this.f = f, this;
  }
  lmultiply(t) {
    return this.clone().lmultiplyO(t);
  }
  lmultiplyO(t) {
    const e = this, i = t instanceof it ? t : new it(t);
    return it.matrixMultiply(i, e, this);
  }
  multiply(t) {
    return this.clone().multiplyO(t);
  }
  multiplyO(t) {
    const e = this, i = t instanceof it ? t : new it(t);
    return it.matrixMultiply(e, i, this);
  }
  rotate(t, e, i) {
    return this.clone().rotateO(t, e, i);
  }
  rotateO(t, e = 0, i = 0) {
    t = Dn(t);
    const s = Math.cos(t), o = Math.sin(t), { a: r, b: a, c, d: l, e: h, f: d } = this;
    return this.a = r * s - a * o, this.b = a * s + r * o, this.c = c * s - l * o, this.d = l * s + c * o, this.e = h * s - d * o + i * o - e * s + e, this.f = d * s + h * o - e * o - i * s + i, this;
  }
  scale() {
    return this.clone().scaleO(...arguments);
  }
  scaleO(t, e = t, i = 0, s = 0) {
    arguments.length === 3 && (s = i, i = e, e = t);
    const { a: o, b: r, c: a, d: c, e: l, f: h } = this;
    return this.a = o * t, this.b = r * e, this.c = a * t, this.d = c * e, this.e = l * t - i * t + i, this.f = h * e - s * e + s, this;
  }
  shear(t, e, i) {
    return this.clone().shearO(t, e, i);
  }
  shearO(t, e = 0, i = 0) {
    const { a: s, b: o, c: r, d: a, e: c, f: l } = this;
    return this.a = s + o * t, this.c = r + a * t, this.e = c + l * t - i * t, this;
  }
  skew() {
    return this.clone().skewO(...arguments);
  }
  skewO(t, e = t, i = 0, s = 0) {
    arguments.length === 3 && (s = i, i = e, e = t), t = Dn(t), e = Dn(e);
    const o = Math.tan(t), r = Math.tan(e), { a, b: c, c: l, d: h, e: d, f: u } = this;
    return this.a = a + c * o, this.b = c + a * r, this.c = l + h * o, this.d = h + l * r, this.e = d + u * o - s * o, this.f = u + d * r - i * r, this;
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
    if (it.isMatrixLike(t)) return new it(t).multiplyO(this);
    const e = it.formatTransforms(t), i = this, { x: s, y: o } = new J(e.ox, e.oy).transform(i), r = new it().translateO(e.rx, e.ry).lmultiplyO(i).translateO(-s, -o).scaleO(e.scaleX, e.scaleY).skewO(e.skewX, e.skewY).shearO(e.shear).rotateO(e.theta).translateO(s, o);
    if (isFinite(e.px) || isFinite(e.py)) {
      const a = new J(s, o).transform(r), c = isFinite(e.px) ? e.px - a.x : 0, l = isFinite(e.py) ? e.py - a.y : 0;
      r.translateO(c, l);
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
function sl() {
  return new I(this.node.getCTM());
}
function ol() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const n = this.rect(1, 1), t = n.node.getScreenCTM();
      return n.remove(), new I(t);
    }
    return new I(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new I();
  }
}
X(I, "Matrix");
function Dt() {
  if (!Dt.nodes || Dt.nodes.svg.node.ownerDocument !== Y.document) {
    const n = dt().size(2, 0);
    n.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), n.attr("focusable", "false"), n.attr("aria-hidden", "true"), Dt.nodes = {
      svg: n,
      path: n.path().node
    };
  }
  return Dt.nodes.svg.node.parentNode || Dt.nodes.svg.addTo(Y.document.body || Y.document.documentElement), Dt.nodes;
}
function $o(n) {
  return !n.width && !n.height && !n.x && !n.y;
}
function rl(n) {
  return n === Y.document || (Y.document.documentElement.contains || function(t) {
    for (; t.parentNode; ) t = t.parentNode;
    return t === Y.document;
  }).call(Y.document.documentElement, n);
}
var st = class cn {
  constructor(...t) {
    this.init(...t);
  }
  addOffset() {
    return this.x += Y.window.pageXOffset, this.y += Y.window.pageYOffset, new cn(this);
  }
  init(t) {
    return t = typeof t == "string" ? t.split(zt).map(parseFloat) : Array.isArray(t) ? t : typeof t == "object" ? [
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
    return $o(this);
  }
  merge(t) {
    const e = Math.min(this.x, t.x), i = Math.min(this.y, t.y), s = Math.max(this.x + this.width, t.x + t.width) - e, o = Math.max(this.y + this.height, t.y + t.height) - i;
    return new cn(e, i, s, o);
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
    t instanceof I || (t = new I(t));
    let e = 1 / 0, i = -1 / 0, s = 1 / 0, o = -1 / 0;
    return [
      new J(this.x, this.y),
      new J(this.x2, this.y),
      new J(this.x, this.y2),
      new J(this.x2, this.y2)
    ].forEach(function(r) {
      r = r.transform(t), e = Math.min(e, r.x), i = Math.max(i, r.x), s = Math.min(s, r.y), o = Math.max(o, r.y);
    }), new cn(e, s, i - e, o - s);
  }
};
function Uo(n, t, e) {
  let i;
  try {
    if (i = t(n.node), $o(i) && !rl(n.node)) throw new Error("Element not in the dom");
  } catch {
    i = e(n);
  }
  return i;
}
function al() {
  const e = Uo(this, (i) => i.getBBox(), (i) => {
    try {
      const s = i.clone().addTo(Dt().svg).show(), o = s.node.getBBox();
      return s.remove(), o;
    } catch (s) {
      throw new Error(`Getting bbox of element "${i.node.nodeName}" is not possible: ${s.toString()}`);
    }
  });
  return new st(e);
}
function cl(n) {
  const i = Uo(this, (o) => o.getBoundingClientRect(), (o) => {
    throw new Error(`Getting rbox of element "${o.node.nodeName}" is not possible`);
  }), s = new st(i);
  return n ? s.transform(n.screenCTM().inverseO()) : s.addOffset();
}
function ll(n, t) {
  const e = this.bbox();
  return n > e.x && t > e.y && n < e.x + e.width && t < e.y + e.height;
}
G({ viewbox: {
  viewbox(n, t, e, i) {
    return n == null ? new st(this.attr("viewBox")) : this.attr("viewBox", new st(n, t, e, i));
  },
  zoom(n, t) {
    let { width: e, height: i } = this.attr(["width", "height"]);
    if ((!e && !i || typeof e == "string" || typeof i == "string") && (e = this.node.clientWidth, i = this.node.clientHeight), !e || !i) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const s = this.viewbox(), o = e / s.width, r = i / s.height, a = Math.min(o, r);
    if (n == null) return a;
    let c = a / n;
    c === 1 / 0 && (c = Number.MAX_SAFE_INTEGER / 100), t = t || new J(e / 2 / o + s.x, i / 2 / r + s.y);
    const l = new st(s).transform(new I({
      scale: c,
      origin: t
    }));
    return this.viewbox(l);
  }
} });
X(st, "Box");
var It = class extends Array {
  constructor(n = [], ...t) {
    if (super(n, ...t), typeof n == "number") return this;
    this.length = 0, this.push(...n);
  }
};
L([It], {
  each(n, ...t) {
    return typeof n == "function" ? this.map((e, i, s) => n.call(e, e, i, s)) : this.map((e) => e[n](...t));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const bs = [
  "toArray",
  "constructor",
  "each"
];
It.extend = function(n) {
  n = n.reduce((t, e) => ((0, Jt.default)(bs).call(bs, e) || e[0] === "_" || (e in Array.prototype && (t["$" + e] = Array.prototype[e]), t[e] = function(...i) {
    return this.each(e, ...i);
  }), t), {}), L([It], n);
};
function ii(n) {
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
  const i = t.match(Lc);
  return i ? i[1].slice(1) : null;
}
function Yo(n, t) {
  const e = `#${Y.window.CSS.escape(t)}`;
  return n.nodeType === 1 && n.matches(e) ? n : n.querySelector(e);
}
function hl(n, t) {
  const e = ii(t);
  return e ? Yo(n.getRootNode(), e) : null;
}
function We(n, t, e = `[${t}]`) {
  const i = n.getAttribute("id"), s = n.getRootNode();
  if (!i || Yo(s, i) !== n) return new It();
  const o = [];
  s.nodeType === 1 && s.matches(e) && ii(s.getAttribute(t)) === i && o.push(ut(s));
  for (const r of s.querySelectorAll(e)) ii(r.getAttribute(t)) === i && o.push(ut(r));
  return new It(o);
}
function dl(n, t) {
  return new It(Pi((t || Y.document).querySelectorAll(n), function(e) {
    return ut(e);
  }));
}
function ul(n) {
  return dl(n, this.node);
}
function fl(n) {
  return ut(this.node.querySelector(n));
}
let pl = 0;
const si = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), ri = () => /* @__PURE__ */ Object.create(null);
function Gi(n) {
  const t = n.getEventHolder();
  let e = si.get(t);
  return e || (e = ri(), si.set(t, e)), e;
}
function Bi(n) {
  return n.getEventTarget();
}
function ml(n) {
  si.delete(n.getEventHolder());
}
function bt(n, t, e, i, s) {
  const o = e.bind(i || n), r = s || !1, a = dt(n), c = Gi(a), l = Bi(a);
  t = Array.isArray(t) ? t : t.split(zt);
  let h = oi.get(e);
  h || (h = ++pl, oi.set(e, h)), t.forEach(function(d) {
    const u = d.split(".")[0], f = d.split(".")[1] || "*";
    c[u] = c[u] || ri(), c[u][f] = c[u][f] || ri(), c[u][f][h] = c[u][f][h] || [], c[u][f][h].push({
      listener: o,
      options: r
    }), l.addEventListener(u, o, r);
  });
}
function et(n, t, e, i) {
  const s = dt(n), o = Gi(s), r = Bi(s);
  typeof e == "function" && (e = oi.get(e), !e) || (t = Array.isArray(t) ? t : (t || "").split(zt), t.forEach(function(a) {
    const c = a && a.split(".")[0], l = a && a.split(".")[1];
    let h, d;
    if (e) {
      if (o[c] && o[c][l || "*"]) {
        const u = o[c][l || "*"][e];
        if (!u) return;
        u.forEach(function(f) {
          r.removeEventListener(c, f.listener, f.options ?? i ?? !1);
        }), delete o[c][l || "*"][e];
      }
    } else if (c && l) {
      if (o[c] && o[c][l]) {
        for (d in o[c][l]) et(r, [c, l].join("."), d);
        delete o[c][l];
      }
    } else if (l)
      for (a in o) for (h in o[a]) l === h && et(r, [a, l].join("."));
    else if (c) {
      if (o[c]) {
        for (h in o[c]) et(r, [c, h].join("."));
        delete o[c];
      }
    } else {
      for (a in o) et(r, a);
      ml(s);
    }
  }));
}
function gl(n, t, e, i) {
  const s = Bi(n);
  return t instanceof Y.window.Event || (t = new Y.window.CustomEvent(t, {
    detail: e,
    cancelable: !0,
    ...i
  })), s.dispatchEvent(t), t;
}
var qe = class extends Ii {
  addEventListener() {
  }
  dispatch(n, t, e) {
    return gl(this, n, t, e);
  }
  dispatchEvent(n) {
    const t = Gi(this)[n.type];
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
    return et(this, n, t, e), this;
  }
  on(n, t, e, i) {
    return bt(this, n, t, e, i), this;
  }
  removeEventListener() {
  }
};
X(qe, "EventTarget");
function ws() {
}
const Ae = {
  duration: 400,
  ease: ">",
  delay: 0
}, yl = {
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
var fe = class extends Array {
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
    return n instanceof Array ? n : n.trim().split(zt).map(parseFloat);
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
}, W = class St {
  constructor(...t) {
    this.init(...t);
  }
  convert(t) {
    return new St(this.value, t);
  }
  divide(t) {
    return t = new St(t), new St(this / t, this.unit || t.unit);
  }
  init(t, e) {
    return e = Array.isArray(t) ? t[1] : e, t = Array.isArray(t) ? t[0] : t, this.value = 0, this.unit = e || "", typeof t == "number" ? this.value = isNaN(t) ? 0 : isFinite(t) ? t : t < 0 ? -34e37 : 34e37 : typeof t == "string" ? (e = t.match(Ho), e && (this.value = parseFloat(e[1]), e[5] === "%" ? this.value /= 100 : e[5] === "s" && (this.value *= 1e3), this.unit = e[5])) : t instanceof St && (this.value = t.valueOf(), this.unit = t.unit), this;
  }
  minus(t) {
    return t = new St(t), new St(this - t, this.unit || t.unit);
  }
  plus(t) {
    return t = new St(t), new St(this + t, this.unit || t.unit);
  }
  times(t) {
    return t = new St(t), new St(this * t, this.unit || t.unit);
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
const bl = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), Xo = [];
function wl(n) {
  Xo.push(n);
}
function vl(n, t, e) {
  if (n == null) {
    n = {}, t = this.node.attributes;
    for (const i of t) n[i.nodeName] = ys.test(i.nodeValue) ? parseFloat(i.nodeValue) : i.nodeValue;
    return n;
  } else {
    if (n instanceof Array) return n.reduce((i, s) => (i[s] = this.attr(s), i), {});
    if (typeof n == "object" && n.constructor === Object) for (t in n) this.attr(t, n[t]);
    else if (t === null) this.node.removeAttribute(n);
    else {
      if (t == null)
        return t = this.node.getAttribute(n), t == null ? yl[n] : ys.test(t) ? parseFloat(t) : t;
      t = Xo.reduce((i, s) => s(n, i, this), t), typeof t == "number" ? t = new W(t) : bl.has(n) && Nt.isColor(t) ? t = new Nt(t) : t.constructor === Array && (t = new fe(t)), n === "leading" ? this.leading && this.leading(t) : typeof e == "string" ? this.node.setAttributeNS(e, n, t.toString()) : this.node.setAttribute(n, t.toString()), this.rebuild && (n === "font-size" || n === "x") && this.rebuild();
    }
  }
  return this;
}
var pe = class Wo extends qe {
  constructor(t, e) {
    super(), this.node = t, this.type = t.nodeName, e && t !== e && this.attr(e);
  }
  add(t, e) {
    return t = dt(t), t.removeNamespace && this.node instanceof Y.window.SVGElement && t.removeNamespace(), e == null ? this.node.appendChild(t.node) : t.node !== this.node.childNodes[e] && this.node.insertBefore(t.node, this.node.childNodes[e]), this;
  }
  addTo(t, e) {
    return dt(t).put(this, e);
  }
  children() {
    return new It(Pi(this.node.children, function(t) {
      return ut(t);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(t = !0, e = !0) {
    this.writeDataToDom();
    let i = this.node.cloneNode(t);
    return e && (i = Bo(i)), new this.constructor(i);
  }
  each(t, e) {
    const i = this.children();
    let s, o;
    for (s = 0, o = i.length; s < o; s++)
      t.apply(i[s], [s, i]), e && i[s].each(t, e);
    return this;
  }
  element(t, e) {
    return this.put(new Wo(Ie(t), e));
  }
  first() {
    return ut(this.node.firstChild);
  }
  get(t) {
    return ut(this.node.childNodes[t]);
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
    return this.xml(t, e, wc);
  }
  id(t) {
    return typeof t > "u" && !this.node.id && (this.node.id = Go(this.type)), this.attr("id", t);
  }
  index(t) {
    return [].slice.call(this.node.childNodes).indexOf(t.node);
  }
  last() {
    return ut(this.node.lastChild);
  }
  matches(t) {
    const e = this.node, i = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector || null;
    return i && i.call(e, t);
  }
  parent(t) {
    let e = this;
    if (!e.node.parentNode) return null;
    if (e = ut(e.node.parentNode), !t) return e;
    do
      if (typeof t == "string" ? e.matches(t) : e instanceof t) return e;
    while (e = ut(e.node.parentNode));
    return e;
  }
  put(t, e) {
    return t = dt(t), this.add(t, e), t;
  }
  putIn(t, e) {
    return dt(t).add(this, e);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(t) {
    return this.node.removeChild(t.node), this;
  }
  replace(t) {
    return t = dt(t), this.node.parentNode && this.node.parentNode.replaceChild(t.node, this.node), t;
  }
  round(t = 2, e = null) {
    const i = 10 ** t, s = this.attr(e);
    for (const o in s) typeof s[o] == "number" && (s[o] = Math.round(s[o] * i) / i);
    return this.attr(s), this;
  }
  svg(t, e) {
    return this.xml(t, e, Oi);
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
        if (a = ut(a.node.cloneNode(!0)), e) {
          const c = t(a);
          if (a = c || a, c === !1) return "";
        }
        a.each(function() {
          const c = t(this), l = c || this;
          c === !1 ? this.remove() : c && this !== l && this.replace(l);
        }, !0);
      }
      return e ? a.node.outerHTML : a.node.innerHTML;
    }
    e = e ?? !1;
    const s = Ie("wrapper", i), o = Y.document.createDocumentFragment();
    s.innerHTML = t;
    for (let a = s.children.length; a--; ) o.appendChild(s.firstElementChild);
    const r = this.parent();
    return e ? this.replace(o) && r : this.add(o);
  }
};
L(pe, {
  attr: vl,
  find: ul,
  findOne: fl
});
X(pe, "Dom");
var gt = class extends pe {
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
    return this.x(new W(n).plus(this.x()));
  }
  dy(n = 0) {
    return this.y(new W(n).plus(this.y()));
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
    t || (n = n && dt(n).node);
    const s = new It();
    let o = this;
    for (; (o = o.parent()) && o.node !== Y.document && o.node.nodeName !== "#document-fragment" && (s.push(o), !(!t && o.node === n || t && o.matches(n))); )
      if (i && o.node === i) return null;
    return s;
  }
  reference(n) {
    if (n = this.attr(n), !n) return null;
    const t = hl(this.node, n);
    return t ? dt(t) : null;
  }
  root() {
    const n = this.parent(vc(Li));
    return n && n.root();
  }
  setData(n) {
    return this.dom = n, this;
  }
  size(n, t) {
    const e = ne(this, n, t);
    return this.width(new W(e.width)).height(new W(e.height));
  }
  width(n) {
    return this.attr("width", n);
  }
  writeDataToDom(n) {
    return bc(this, this.dom, n), super.writeDataToDom();
  }
  x(n) {
    return this.attr("x", n);
  }
  y(n) {
    return this.attr("y", n);
  }
};
L(gt, {
  bbox: al,
  rbox: cl,
  inside: ll,
  point: il,
  ctm: sl,
  screenCTM: ol
});
X(gt, "Element");
const Ce = {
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
    if (typeof i == "string" || i instanceof Nt || Nt.isRgb(i) || i instanceof gt) this.attr(n, i);
    else for (e = Ce[n].length - 1; e >= 0; e--) i[Ce[n][e]] != null && this.attr(Ce.prefix(n, Ce[n][e]), i[Ce[n][e]]);
    return this;
  }, G(["Element", "Runner"], t);
});
G(["Element", "Runner"], {
  matrix: function(n, t, e, i, s, o) {
    return n == null ? new I(this) : this.attr("transform", new I(n, t, e, i, s, o));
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
G("radius", { radius: function(n, t = n) {
  return (this._element || this).type === "radialGradient" ? this.attr("r", new W(n)) : this.rx(n).ry(t);
} });
G("Path", {
  length: function() {
    return this.node.getTotalLength();
  },
  pointAt: function(n) {
    return new J(this.node.getPointAtLength(n));
  }
});
G(["Element", "Runner"], { font: function(n, t) {
  if (typeof n == "object") {
    for (t in n) this.font(t, n[t]);
    return this;
  }
  return n === "leading" ? this.leading(t) : n === "anchor" ? this.attr("text-anchor", t) : n === "size" || n === "family" || n === "weight" || n === "stretch" || n === "variant" || n === "style" ? this.attr("font-" + n, t) : this.attr(n, t);
} });
G("Element", [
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
function xl() {
  return this.attr("transform", null);
}
function _l() {
  return (this.attr("transform") || "").split(zc).slice(0, -1).map(function(n) {
    const t = n.trim().split("(");
    return [t[0].trim(), t[1].split(zt).map(function(e) {
      return parseFloat(e);
    })];
  }).reverse().reduce(function(n, t) {
    return t[0] === "matrix" ? n.lmultiply(I.fromArray(t[1])) : n[t[0]].apply(n, t[1]);
  }, new I());
}
function Cl(n, t) {
  if (this === n) return this;
  if (ni(this.node)) return this.addTo(n, t);
  const e = this.screenCTM(), i = n.screenCTM().inverse();
  return this.addTo(n, t).untransform().transform(i.multiply(e)), this;
}
function Sl(n) {
  return this.toParent(this.root(), n);
}
function Al(n, t) {
  if (n == null || typeof n == "string") {
    const i = new I(this).decompose();
    return n == null ? i : i[n];
  }
  I.isMatrixLike(n) || (n = {
    ...n,
    origin: ei(n, this)
  });
  const e = new I(t === !0 ? this : t || !1).transform(n);
  return this.attr("transform", e);
}
G("Element", {
  untransform: xl,
  matrixify: _l,
  toParent: Cl,
  toRoot: Sl,
  transform: Al
});
var Ct = class qo extends gt {
  flatten() {
    return this.each(function() {
      if (this instanceof qo) return this.flatten().ungroup();
    }), this;
  }
  ungroup(t = this.parent(), e = t.index(this)) {
    return e = e === -1 ? t.children().length : e, this.each(function(i, s) {
      return s[s.length - i - 1].toParent(t, e);
    }), this.remove();
  }
};
X(Ct, "Container");
var Hi = class extends Ct {
  constructor(n, t = n) {
    super(V("defs", n), t);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
X(Hi, "Defs");
var vt = class extends gt {
};
X(vt, "Shape");
var Ml = /* @__PURE__ */ be({
  cx: () => Vo,
  cy: () => Ko,
  height: () => Jo,
  rx: () => Fi,
  ry: () => $i,
  width: () => Qo,
  x: () => jo,
  y: () => Zo
});
function Fi(n) {
  return this.attr("rx", n);
}
function $i(n) {
  return this.attr("ry", n);
}
function jo(n) {
  return n == null ? this.cx() - this.rx() : this.cx(n + this.rx());
}
function Zo(n) {
  return n == null ? this.cy() - this.ry() : this.cy(n + this.ry());
}
function Vo(n) {
  return this.attr("cx", n);
}
function Ko(n) {
  return this.attr("cy", n);
}
function Qo(n) {
  return n == null ? this.rx() * 2 : this.rx(new W(n).divide(2));
}
function Jo(n) {
  return n == null ? this.ry() * 2 : this.ry(new W(n).divide(2));
}
var je = class extends vt {
  constructor(n, t = n) {
    super(V("ellipse", n), t);
  }
  size(n, t) {
    const e = ne(this, n, t);
    return this.rx(new W(e.width).divide(2)).ry(new W(e.height).divide(2));
  }
};
L(je, Ml);
G("Container", { ellipse: Z(function(n = 0, t = n) {
  return this.put(new je()).size(n, t).move(0, 0);
}) });
X(je, "Ellipse");
var tr = class extends pe {
  constructor(n = Y.document.createDocumentFragment()) {
    super(n);
  }
  xml(n, t, e) {
    if (typeof n == "boolean" && (e = t, t = n, n = null), n == null || typeof n == "function") {
      const i = new pe(Ie("wrapper", e));
      return i.add(this.node.cloneNode(!0)), i.xml(!1, e);
    }
    return super.xml(n, !1, e);
  }
};
X(tr, "Fragment");
var El = /* @__PURE__ */ be({
  from: () => er,
  to: () => nr
});
function er(n, t) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new W(n),
    fy: new W(t)
  }) : this.attr({
    x1: new W(n),
    y1: new W(t)
  });
}
function nr(n, t) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new W(n),
    cy: new W(t)
  }) : this.attr({
    x2: new W(n),
    y2: new W(t)
  });
}
var Ze = class extends Ct {
  constructor(n, t) {
    super(V(n + "Gradient", typeof n == "string" ? null : n), t);
  }
  attr(n, t, e) {
    return n === "transform" && (n = "gradientTransform"), super.attr(n, t, e);
  }
  bbox() {
    return new st();
  }
  targets() {
    return We(this.node, "fill");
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
L(Ze, El);
G({
  Container: { gradient(...n) {
    return this.defs().gradient(...n);
  } },
  Defs: { gradient: Z(function(n, t) {
    return this.put(new Ze(n)).update(t);
  }) }
});
X(Ze, "Gradient");
var Le = class extends Ct {
  constructor(n, t = n) {
    super(V("pattern", n), t);
  }
  attr(n, t, e) {
    return n === "transform" && (n = "patternTransform"), super.attr(n, t, e);
  }
  bbox() {
    return new st();
  }
  targets() {
    return We(this.node, "fill");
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
G({
  Container: { pattern(...n) {
    return this.defs().pattern(...n);
  } },
  Defs: { pattern: Z(function(n, t, e) {
    return this.put(new Le()).update(e).attr({
      x: 0,
      y: 0,
      width: n,
      height: t,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
X(Le, "Pattern");
var An = class extends vt {
  constructor(t, e = t) {
    super(V("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const i = new Y.window.Image();
    return bt(i, "load", function(s) {
      const o = this.parent(Le);
      this.width() === 0 && this.height() === 0 && this.size(i.width, i.height), o instanceof Le && o.width() === 0 && o.height() === 0 && o.size(this.width(), this.height()), typeof e == "function" && e.call(this, s);
    }, this), bt(i, "load error", function() {
      et(i);
    }), this.attr("href", i.src = t, Xe);
  }
};
wl(function(n, t, e) {
  return (n === "fill" || n === "stroke") && Bc.test(t) && (t = e.root().defs().image(t)), t instanceof An && (t = e.root().defs().pattern(0, 0, (i) => {
    i.add(t);
  })), t;
});
G({ Container: { image: Z(function(n, t) {
  return this.put(new An()).size(0, 0).load(n, t);
}) } });
X(An, "Image");
var Xt = class extends fe {
  bbox() {
    let n = -1 / 0, t = -1 / 0, e = 1 / 0, i = 1 / 0;
    return this.forEach(function(s) {
      n = Math.max(s[0], n), t = Math.max(s[1], t), e = Math.min(s[0], e), i = Math.min(s[1], i);
    }), new st(e, i, n - e, t - i);
  }
  move(n, t) {
    const e = this.bbox();
    if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let i = this.length - 1; i >= 0; i--) this[i] = [this[i][0] + n, this[i][1] + t];
    return this;
  }
  parse(n = [0, 0]) {
    const t = [];
    n instanceof Array ? n = Array.prototype.concat.apply([], n) : n = n.trim().split(zt).map(parseFloat), n.length % 2 !== 0 && n.pop();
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
    I.isMatrixLike(n) || (n = new I(n));
    for (let t = this.length; t--; ) {
      const [e, i] = this[t];
      this[t][0] = n.a * e + n.c * i + n.e, this[t][1] = n.b * e + n.d * i + n.f;
    }
    return this;
  }
}, Ui = /* @__PURE__ */ be({
  MorphArray: () => Tl,
  height: () => Pl,
  width: () => Nl,
  x: () => kl,
  y: () => Rl
});
const Tl = Xt;
function kl(n) {
  return n == null ? this.bbox().x : this.move(n, this.bbox().y);
}
function Rl(n) {
  return n == null ? this.bbox().y : this.move(this.bbox().x, n);
}
function Nl(n) {
  const t = this.bbox();
  return n == null ? t.width : this.size(n, t.height);
}
function Pl(n) {
  const t = this.bbox();
  return n == null ? t.height : this.size(t.width, n);
}
var me = class extends vt {
  constructor(n, t = n) {
    super(V("line", n), t);
  }
  array() {
    return new Xt([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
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
    } : n = new Xt(n).toLine(), this.attr(n));
  }
  size(n, t) {
    const e = ne(this, n, t);
    return this.attr(this.array().size(e.width, e.height).toLine());
  }
};
L(me, Ui);
G({ Container: { line: Z(function(...n) {
  return me.prototype.plot.apply(this.put(new me()), n[0] != null ? n : [
    0,
    0,
    0,
    0
  ]);
}) } });
X(me, "Line");
var fn = class extends Ct {
  constructor(n, t = n) {
    super(V("marker", n), t);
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
G({
  Container: { marker(...n) {
    return this.defs().marker(...n);
  } },
  Defs: { marker: Z(function(n, t, e) {
    return this.put(new fn()).size(n, t).ref(n / 2, t / 2).viewbox(0, 0, n, t).attr("orient", "auto").update(e);
  }) },
  marker: { marker(n, t, e, i) {
    let s = ["marker"];
    return n !== "all" && s.push(n), s = s.join("-"), n = arguments[1] instanceof fn ? arguments[1] : this.defs().marker(t, e, i), this.attr(s, n);
  } }
});
X(fn, "Marker");
function le(n, t) {
  return function(e) {
    return e == null ? this[n] : (this[n] = e, t && t.call(this), this);
  };
}
const Ol = {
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
var Yi = class {
  done() {
    return !1;
  }
}, ai = class extends Yi {
  constructor(n = Ae.ease) {
    super(), this.ease = Ol[n] || n;
  }
  step(n, t, e) {
    return typeof n != "number" ? e < 1 ? n : t : n + (t - n) * this.ease(e);
  }
}, pn = class extends Yi {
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
function vs() {
  const n = (this._duration || 500) / 1e3, t = this._overshoot || 0, e = 1e-10, i = Math.PI, s = Math.log(t / 100 + e), o = -s / Math.sqrt(i * i + s * s), r = 3.9 / (o * n);
  this.d = 2 * o * r, this.k = r * r;
}
var Dl = class extends pn {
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
L(Dl, {
  duration: le("_duration", vs),
  overshoot: le("_overshoot", vs)
});
var Il = class extends pn {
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
L(Il, {
  windup: le("_windup"),
  p: le("P"),
  i: le("I"),
  d: le("D")
});
const Ll = {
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
}, ci = {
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
}, Gn = "mlhvqtcsaz".split("");
for (let n = 0, t = Gn.length; n < t; ++n) ci[Gn[n]] = /* @__PURE__ */ function(e) {
  return function(i, s, o) {
    if (e === "H") i[0] = i[0] + s.x;
    else if (e === "V") i[0] = i[0] + s.y;
    else if (e === "A")
      i[5] = i[5] + s.x, i[6] = i[6] + s.y;
    else for (let r = 0, a = i.length; r < a; ++r) i[r] = i[r] + (r % 2 ? s.y : s.x);
    return ci[e](i, s, o);
  };
}(Gn[n].toUpperCase());
function zl(n) {
  return ci[n.segment[0]](n.segment.slice(1), n.p, n.p0);
}
function li(n) {
  return n.segment.length && n.segment.length - 1 === Ll[n.segment[0].toUpperCase()];
}
function Gl(n, t) {
  n.inNumber && Kt(n, !1);
  const e = zi.test(t);
  if (e) n.segment = [t];
  else {
    const i = n.lastCommand, s = i.toLowerCase();
    n.segment = [s === "m" ? i === s ? "l" : "L" : i];
  }
  return n.inSegment = !0, n.lastCommand = n.segment[0], e;
}
function Kt(n, t) {
  if (!n.inNumber) throw new Error("Parser Error");
  n.number && n.segment.push(parseFloat(n.number)), n.inNumber = t, n.number = "", n.pointSeen = !1, n.hasExponent = !1, li(n) && hi(n);
}
function hi(n) {
  n.inSegment = !1, n.absolute && (n.segment = zl(n)), n.segments.push(n.segment);
}
function Bl(n) {
  if (!n.segment.length) return !1;
  const t = n.segment[0].toUpperCase() === "A", e = n.segment.length;
  return t && (e === 4 || e === 5);
}
function Hl(n) {
  return n.lastToken.toUpperCase() === "E";
}
const Fl = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function $l(n, t = !0) {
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
    p0: new J(),
    p: new J()
  };
  for (; s.lastToken = i, i = n.charAt(e++); )
    if (!(!s.inSegment && Gl(s, i))) {
      if (i === ".") {
        if (s.pointSeen || s.hasExponent) {
          Kt(s, !1), --e;
          continue;
        }
        s.inNumber = !0, s.pointSeen = !0, s.number += i;
        continue;
      }
      if (!isNaN(parseInt(i))) {
        if (s.number === "0" || Bl(s)) {
          s.inNumber = !0, s.number = i, Kt(s, !0);
          continue;
        }
        s.inNumber = !0, s.number += i;
        continue;
      }
      if (Fl.has(i)) {
        s.inNumber && Kt(s, !1);
        continue;
      }
      if (i === "-" || i === "+") {
        if (s.inNumber && !Hl(s)) {
          Kt(s, !1), --e;
          continue;
        }
        s.number += i, s.inNumber = !0;
        continue;
      }
      if (i.toUpperCase() === "E") {
        s.number += i, s.hasExponent = !0;
        continue;
      }
      if (zi.test(i)) {
        if (s.inNumber) Kt(s, !1);
        else if (li(s)) hi(s);
        else throw new Error("parser Error");
        --e;
      }
    }
  return s.inNumber && Kt(s, !1), s.inSegment && li(s) && hi(s), s.segments;
}
function Ul(n) {
  let t = "";
  for (let e = 0, i = n.length; e < i; e++)
    t += n[e][0], n[e][1] != null && (t += n[e][1], n[e][2] != null && (t += " ", t += n[e][2], n[e][3] != null && (t += " ", t += n[e][3], t += " ", t += n[e][4], n[e][5] != null && (t += " ", t += n[e][5], t += " ", t += n[e][6], n[e][7] != null && (t += " ", t += n[e][7])))));
  return t + " ";
}
var Wt = class extends fe {
  bbox() {
    return Dt().path.setAttribute("d", this.toString()), new st(Dt.nodes.path.getBBox());
  }
  move(n, t) {
    const e = this.bbox();
    if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let i, s = this.length - 1; s >= 0; s--)
      i = this[s][0], i === "M" || i === "L" || i === "T" ? (this[s][1] += n, this[s][2] += t) : i === "H" ? this[s][1] += n : i === "V" ? this[s][1] += t : i === "C" || i === "S" || i === "Q" ? (this[s][1] += n, this[s][2] += t, this[s][3] += n, this[s][4] += t, i === "C" && (this[s][5] += n, this[s][6] += t)) : i === "A" && (this[s][6] += n, this[s][7] += t);
    return this;
  }
  parse(n = "M0 0") {
    return Array.isArray(n) && (n = Array.prototype.concat.apply([], n).toString()), $l(n);
  }
  size(n, t) {
    const e = this.bbox();
    let i, s;
    for (e.width = e.width === 0 ? 1 : e.width, e.height = e.height === 0 ? 1 : e.height, i = this.length - 1; i >= 0; i--)
      s = this[i][0], s === "M" || s === "L" || s === "T" ? (this[i][1] = (this[i][1] - e.x) * n / e.width + e.x, this[i][2] = (this[i][2] - e.y) * t / e.height + e.y) : s === "H" ? this[i][1] = (this[i][1] - e.x) * n / e.width + e.x : s === "V" ? this[i][1] = (this[i][1] - e.y) * t / e.height + e.y : s === "C" || s === "S" || s === "Q" ? (this[i][1] = (this[i][1] - e.x) * n / e.width + e.x, this[i][2] = (this[i][2] - e.y) * t / e.height + e.y, this[i][3] = (this[i][3] - e.x) * n / e.width + e.x, this[i][4] = (this[i][4] - e.y) * t / e.height + e.y, s === "C" && (this[i][5] = (this[i][5] - e.x) * n / e.width + e.x, this[i][6] = (this[i][6] - e.y) * t / e.height + e.y)) : s === "A" && (this[i][1] = this[i][1] * n / e.width, this[i][2] = this[i][2] * t / e.height, this[i][6] = (this[i][6] - e.x) * n / e.width + e.x, this[i][7] = (this[i][7] - e.y) * t / e.height + e.y);
    return this;
  }
  toString() {
    return Ul(this);
  }
};
const ir = (n) => {
  const t = typeof n;
  return t === "number" ? W : t === "string" ? Nt.isColor(n) ? Nt : zt.test(n) ? zi.test(n) ? Wt : fe : Ho.test(n) ? W : di : Xi.indexOf(n.constructor) > -1 ? n.constructor : Array.isArray(n) ? fe : t === "object" ? ze : di;
};
var Bt = class {
  constructor(n) {
    this._stepper = n || new ai("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
    this._type || this.type(ir(n));
    let t = new this._type(n);
    return this._type === Nt && (t = this._to ? t[this._to[4]]() : this._from ? t[this._from[4]]() : t), this._type === ze && (t = this._to ? t.align(this._to) : this._from ? t.align(this._from) : t), t = t.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(t.length)).map(Object).map(function(e) {
      return e.done = !0, e;
    }), t;
  }
}, di = class {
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
}, Ee = class sr {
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
    }), Object.assign(this, sr.defaults, t), this;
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
Ee.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const Yl = (n, t) => n[0] < t[0] ? -1 : n[0] > t[0] ? 1 : 0;
var ze = class {
  constructor(...n) {
    this.init(...n);
  }
  align(n) {
    const t = this.values;
    for (let e = 0, i = t.length; e < i; ++e) {
      if (t[e + 1] === n[e + 1]) {
        if (t[e + 1] === Nt && n[e + 7] !== t[e + 7]) {
          const r = n[e + 7], a = new Nt(this.values.splice(e + 3, 5))[r]().toArray();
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
      const i = ir(n[e]), s = new i(n[e]).toArray();
      t.push([
        e,
        i,
        s.length,
        ...s
      ]);
    }
    return t.sort(Yl), this.values = t.reduce((e, i) => e.concat(i), []), this;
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
const Xi = [
  di,
  Ee,
  ze
];
function Xl(n = []) {
  Xi.push(...[].concat(n));
}
function Wl() {
  L(Xi, {
    to(n) {
      return new Bt().type(this.constructor).from(this.toArray()).to(n);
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
var we = class extends vt {
  constructor(n, t = n) {
    super(V("path", n), t);
  }
  array() {
    return this._array || (this._array = new Wt(this.attr("d")));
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
    return n == null ? this.array() : this.clear().attr("d", typeof n == "string" ? n : this._array = new Wt(n));
  }
  size(n, t) {
    const e = ne(this, n, t);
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
we.prototype.MorphArray = Wt;
G({ Container: { path: Z(function(n) {
  return this.put(new we()).plot(n || new Wt());
}) } });
X(we, "Path");
var or = /* @__PURE__ */ be({
  array: () => ql,
  clear: () => jl,
  move: () => Zl,
  plot: () => Vl,
  size: () => Kl
});
function ql() {
  return this._array || (this._array = new Xt(this.attr("points")));
}
function jl() {
  return delete this._array, this;
}
function Zl(n, t) {
  return this.attr("points", this.array().move(n, t));
}
function Vl(n) {
  return n == null ? this.array() : this.clear().attr("points", typeof n == "string" ? n : this._array = new Xt(n));
}
function Kl(n, t) {
  const e = ne(this, n, t);
  return this.attr("points", this.array().size(e.width, e.height));
}
var ve = class extends vt {
  constructor(n, t = n) {
    super(V("polygon", n), t);
  }
};
G({ Container: { polygon: Z(function(n) {
  return this.put(new ve()).plot(n || new Xt());
}) } });
L(ve, Ui);
L(ve, or);
X(ve, "Polygon");
var xe = class extends vt {
  constructor(n, t = n) {
    super(V("polyline", n), t);
  }
};
G({ Container: { polyline: Z(function(n) {
  return this.put(new xe()).plot(n || new Xt());
}) } });
L(xe, Ui);
L(xe, or);
X(xe, "Polyline");
var Ve = class extends vt {
  constructor(n, t = n) {
    super(V("rect", n), t);
  }
};
L(Ve, {
  rx: Fi,
  ry: $i
});
G({ Container: { rect: Z(function(n, t) {
  return this.put(new Ve()).size(n, t);
}) } });
X(Ve, "Rect");
var Bn = class {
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
const q = {
  nextDraw: null,
  frames: new Bn(),
  timeouts: new Bn(),
  immediates: new Bn(),
  timer: () => Y.window.performance || Y.window.Date,
  frame(n) {
    const t = q.frames.push({ run: n });
    return q.nextDraw === null && (q.nextDraw = Y.window.requestAnimationFrame(q._draw)), t;
  },
  timeout(n, t) {
    t = t || 0;
    const e = q.timer().now() + t, i = q.timeouts.push({
      run: n,
      time: e
    });
    return q.nextDraw === null && (q.nextDraw = Y.window.requestAnimationFrame(q._draw)), i;
  },
  immediate(n) {
    const t = q.immediates.push(n);
    return q.nextDraw === null && (q.nextDraw = Y.window.requestAnimationFrame(q._draw)), t;
  },
  cancelFrame(n) {
    n != null && q.frames.remove(n);
  },
  clearTimeout(n) {
    n != null && q.timeouts.remove(n);
  },
  cancelImmediate(n) {
    n != null && q.immediates.remove(n);
  },
  _draw(n) {
    try {
      let t = null;
      const e = q.timeouts.last();
      for (; (t = q.timeouts.shift()) && (n >= t.time ? t.run() : q.timeouts.push(t), t !== e); )
        ;
      let i = null;
      const s = q.frames.last();
      for (; i !== s && (i = q.frames.shift()); ) i.run(n);
      let o = null;
      for (; o = q.immediates.shift(); ) o();
    } finally {
      const t = q.timeouts.first() || q.frames.first() || q.immediates.first();
      q.nextDraw = t ? Y.window.requestAnimationFrame(q._draw) : null;
    }
  }
}, Ql = function(n) {
  const t = n.start, e = n.runner.duration();
  return {
    start: t,
    duration: e,
    end: t + e,
    runner: n.runner
  };
}, Jl = function() {
  const n = Y.window;
  return (n.performance || n.Date).now();
};
var rr = class extends qe {
  constructor(n = Jl) {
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
    if (n == null) return this._runners.map(Ql);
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
    return this._lastRunnerId = n.id, n._runnerInfo = r, this._runners.push(r), this._runners.sort((a, c) => a.start - c.start), this._runnerIds = this._runners.map((a) => a.runner.id), this.updateTime()._continue(), this;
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
    return q.cancelFrame(this._nextFrame), this._nextFrame = null, n ? this._stepImmediate() : this._paused ? this : (this._nextFrame = q.frame(this._step), this);
  }
  _stepFn(n = !1) {
    const t = this._generation, e = this._timeSource();
    let i = e - this._lastSourceTime;
    n && (i = 0);
    const s = this._speed * i + (this._time - this._lastStepTime);
    this._lastSourceTime = e, n || (this._time += s, this._time = this._time < 0 ? 0 : this._time), this._lastStepTime = this._time, this.fire("time", this._time);
    const o = this._runners.slice();
    for (let a = o.length; a--; ) {
      const c = o[a];
      if (c.runner._runnerInfo !== c) continue;
      const l = c.runner;
      this._time - c.start < 0 && l.reset(!0);
    }
    let r = !1;
    for (const a of this._runners.slice()) {
      if (a.runner._runnerInfo !== a) continue;
      const c = a.runner;
      let l = s;
      const h = this._time - a.start;
      if (h < 0) {
        r = !0;
        continue;
      } else if (h === 0) {
        c.reset(), r = !0;
        continue;
      } else h < l && (l = h);
      if (!c.active()) continue;
      const d = (this._finishing && c._isDeclarative ? c.finish() : c.step(l)).done;
      c._runnerInfo === a && (d ? a.persist !== !0 && c.duration() - c.time() + this._time + a.persist <= this._time && c.unschedule() : r = !0);
    }
    return t !== this._generation ? this : (r || (r = this._runners.some(({ start: a, runner: c }) => a >= this._time || c.active() && !c.done)), r && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0 ? this._continue() : (this.pause(), this.fire("finished")), this);
  }
  terminate() {
    q.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: n } of this._runners || [])
      n._retired = !0, n._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
G({ Element: { timeline: function(n) {
  return n == null ? (this._timeline = this._timeline || new rr(), this._timeline) : (this._timeline = n, this);
} } });
var Lt = class ln extends qe {
  constructor(t) {
    super(), this.id = ln.id++, t = t ?? Ae.duration, t = typeof t == "function" ? new pn(t) : t, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof t == "number" && t, this._isDeclarative = t instanceof pn, this._stepper = this._isDeclarative ? t : new ai(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new I(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(t, e, i) {
    let s = 1, o = !1, r = 0;
    return t = t ?? Ae.duration, e = e ?? Ae.delay, i = i || "last", typeof t == "object" && !(t instanceof Yi) && (e = t.delay ?? e, i = t.when ?? i, o = t.swing || o, s = t.times ?? s, r = t.wait ?? r, t = t.duration ?? Ae.duration), {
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
    const s = ln.sanitise(t, e, i), o = new ln(s.duration);
    return this._timeline && o.timeline(this._timeline), this._element && o.element(this._element), o.loop(s).schedule(s.delay, s.when);
  }
  clearTransform() {
    return this.transforms = new I(), this;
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
    return this._stepper = new ai(t), this;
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
    let c;
    if (t == null) {
      const d = function(f) {
        const p = r * Math.floor(f % (2 * (s + i)) / (s + i)), m = p && !a || !p && a, g = Math.pow(-1, m) * (f % (s + i)) / i + m;
        return Math.max(Math.min(g, 1), 0);
      }, u = o * (s + i) - s;
      return c = e <= 0 ? Math.round(d(1e-5)) : e < u ? d(e) : Math.round(d(u - 1e-5)), c;
    }
    const l = Math.floor(this.loops()), h = r && l % 2 === 0;
    return c = l + (h && !a || a && h ? t : 1 - t), this.loops(c);
  }
  progress(t) {
    return t == null ? Math.min(1, this._time / this.duration()) : this.time(t * this.duration());
  }
  queue(t, e, i, s) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: t || ws,
      runner: e || ws,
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
    if (t instanceof rr || (i = e, e = t, t = this.timeline()), !t) throw Error("Runner cannot be scheduled without timeline");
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
    const c = this._hasTransform && (this._time > 0 || i !== 0);
    this._transformActive = c;
    let l = !1;
    return (s || a) && (this._initialise(s), this.transforms = new I(), l = this._run(a ? t : i), this._transformActive = c, this.fire("step", this)), this.done = this.done || l && a, this.done && !e && this.fire("finished", this), this;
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
Lt.id = 0;
var ui = class {
  constructor(n = new I(), t = -1, e = !0, i = !1) {
    this.transforms = n, this.id = t, this.done = e, this._isAbsoluteTransform = i, this._transformActive = !0, this._retired = !0;
  }
};
L([Lt, ui], { mergeWith(n) {
  return new ui(this._isAbsoluteTransform ? this.transforms : n.transforms.lmultiply(this.transforms), n.id, !0, n._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const ar = (n, t) => n.lmultiplyO(t), cr = (n) => n.transforms, th = (n) => n._transformActive;
function lr(n) {
  const t = n.filter(th);
  let e = 0;
  for (let i = 0; i < t.length; ++i) t[i]._isAbsoluteTransform && (e = i);
  return t.slice(e);
}
function eh() {
  const n = lr(this._transformationRunners.runners).map(cr).reduce(ar, new I());
  this.transform(n), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var nh = class {
  constructor() {
    this.runners = [];
  }
  add(n) {
    var t;
    if (!(0, Jt.default)(t = this.runners).call(t, n))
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
G({ Element: {
  animate(n, t, e) {
    const i = Lt.sanitise(n, t, e), s = this.timeline();
    return new Lt(i.duration).loop(i).element(this).timeline(s.play()).schedule(i.delay, i.when);
  },
  delay(n, t) {
    return this.animate(0, n, t);
  },
  _currentTransform(n) {
    const t = this._transformationRunners.runners, e = t.indexOf(n);
    return lr(t.slice(0, e + 1)).map(cr).reduce(ar, new I());
  },
  _addRunner(n) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new I(this)), this._transformationRunners.add(n), q.cancelImmediate(this._frameId), this._frameId = q.immediate(eh.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new nh().add(new ui(new I(this))));
  }
} });
const ih = (n, t) => n.filter((e) => !(0, Jt.default)(t).call(t, e));
L(Lt, {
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
    let o = new Bt(this._stepper).to(i), r = Object.keys(i);
    return this.queue(function() {
      o = o.from(this.element()[n](r));
    }, function(a) {
      return this.element()[n](o.at(a).valueOf()), o.done();
    }, function(a) {
      const c = ih(Object.keys(a), r);
      if (c.length && o.from() != null) {
        const h = this.element()[n](c), d = new ze(o.from()).valueOf();
        Object.assign(d, h), o.from(d);
      }
      const l = new ze(o.to()).valueOf();
      Object.assign(l, a), o.to(l), r = Object.keys(l);
    }), this._rememberMorpher(n, o), this;
  },
  zoom(n, t) {
    if (this._tryRetarget("zoom", n, t)) return this;
    let e = new Bt(this._stepper).to(new W(n));
    return this.queue(function() {
      e = e.from(this.element().zoom());
    }, function(i) {
      return this.element().zoom(e.at(i), t), e.done();
    }, function(i, s) {
      t = s, e.to(i);
    }), this._rememberMorpher("zoom", e), this;
  },
  /**
  ** absolute transformations
  **/
  transform(n, t, e) {
    if (t = n.relative || t, this._hasTransform = !0, this._isAbsoluteTransform = this._isAbsoluteTransform || !t, this._isDeclarative && !t && this._tryRetarget("transform", n)) return this;
    const i = I.isMatrixLike(n);
    e = n.affine != null ? n.affine : e ?? !i;
    const s = new Bt(this._stepper).type(e ? Ee : I), o = e ? new Bt(this._stepper).type(I) : s;
    let r, a, c, l, h;
    function d() {
      a = a || this.element(), r = r || ei(n, a), h = new I(t ? void 0 : a), a._addRunner(this);
    }
    function u(p) {
      t || this.clearTransform();
      const { x: m, y: g } = new J(r).transform(a._currentTransform(this)), y = {
        ...n,
        origin: [m, g]
      };
      y.relative === !0 && delete y.relative;
      let b = new I(y), w = this._isDeclarative && c ? c : h, v = s;
      if (e) {
        const _ = b.decompose(m, g), A = w.decompose(m, g);
        if (!new Ee(_).toArray().concat(new Ee(A).toArray()).every(Number.isFinite)) v = o;
        else {
          b = _, w = A;
          const C = b.rotate, M = w.rotate, S = [
            C - 360,
            C,
            C + 360
          ], E = S.map((O) => Math.abs(O - M)), N = Math.min(...E), P = E.indexOf(N);
          b.rotate = S[P];
        }
      }
      t && v === s && (i || (b.rotate = n.rotate || 0), this._isDeclarative && l && (w.rotate = l)), v.from(w), v.to(b);
      const x = v.at(p);
      return l = x.rotate, c = new I(x), this.addTransform(c), a._addRunner(this), v.done();
    }
    function f(p) {
      r = ei(p, a), n = { ...p };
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
    if (t = new W(t), this._tryRetarget(n, t)) return this;
    const e = new Bt(this._stepper).to(t);
    let i = null;
    return this.queue(function() {
      i = this.element()[n](), e.from(i), e.to(i + t);
    }, function(s) {
      return this.element()[n](e.at(s)), e.done();
    }, function(s) {
      e.to(i + new W(s));
    }), this._rememberMorpher(n, e), this;
  },
  _queueObject(n, t) {
    if (this._tryRetarget(n, t)) return this;
    const e = new Bt(this._stepper).to(t);
    return this.queue(function() {
      e.from(this.element()[n]());
    }, function(i) {
      return this.element()[n](e.at(i)), e.done();
    }), this._rememberMorpher(n, e), this;
  },
  _queueNumber(n, t) {
    return this._queueObject(n, new W(t));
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
    const e = ne(this._element, n, t);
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
    const s = new Bt(this._stepper).type(this._element.MorphArray).to(n);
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
    return this._queueObject("viewbox", new st(n, t, e, i));
  },
  update(n) {
    return typeof n != "object" ? this.update({
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }) : (n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", n.offset), this);
  }
});
L(Lt, {
  rx: Fi,
  ry: $i,
  from: er,
  to: nr
});
X(Lt, "Runner");
var Mn = class extends Ct {
  constructor(n, t = n) {
    super(V("svg", n), t), this.namespace();
  }
  defs() {
    return this.isRoot() ? ut(this.node.querySelector("defs")) || this.put(new Hi()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof Y.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: Oi,
      version: "1.1"
    }).attr("xmlns:xlink", Xe, In) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, In).attr("xmlns:svgjs", null, In);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
G({ Container: { nested: Z(function() {
  return this.put(new Mn());
}) } });
X(Mn, "Svg", !0);
var Wi = class extends Ct {
  constructor(n, t = n) {
    super(V("symbol", n), t);
  }
};
G({ Container: { symbol: Z(function() {
  return this.put(new Wi());
}) } });
X(Wi, "Symbol");
var hr = /* @__PURE__ */ be({
  amove: () => ph,
  ax: () => uh,
  ay: () => fh,
  build: () => mh,
  center: () => dh,
  cx: () => lh,
  cy: () => hh,
  length: () => oh,
  move: () => ch,
  plain: () => sh,
  x: () => rh,
  y: () => ah
});
function sh(n) {
  return this._build === !1 && this.clear(), this.node.appendChild(Y.document.createTextNode(n)), this;
}
function oh() {
  return this.node.getComputedTextLength();
}
function rh(n, t = this.bbox()) {
  return n == null ? t.x : this.attr("x", this.attr("x") + n - t.x);
}
function ah(n, t = this.bbox()) {
  return n == null ? t.y : this.attr("y", this.attr("y") + n - t.y);
}
function ch(n, t, e = this.bbox()) {
  return this.x(n, e).y(t, e);
}
function lh(n, t = this.bbox()) {
  return n == null ? t.cx : this.attr("x", this.attr("x") + n - t.cx);
}
function hh(n, t = this.bbox()) {
  return n == null ? t.cy : this.attr("y", this.attr("y") + n - t.cy);
}
function dh(n, t, e = this.bbox()) {
  return this.cx(n, e).cy(t, e);
}
function uh(n) {
  return this.attr("x", n);
}
function fh(n) {
  return this.attr("y", n);
}
function ph(n, t) {
  return this.ax(n).ay(t);
}
function mh(n) {
  return this._build = !!n, this;
}
var At = class extends vt {
  constructor(n, t = n) {
    super(V("text", n), t), this.dom.leading = this.dom.leading ?? new W(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(n) {
    return n == null ? this.dom.leading : (this.dom.leading = new W(n), this.rebuild());
  }
  rebuild(n) {
    if (typeof n == "boolean" && (this._rebuild = n), this._rebuild) {
      const t = this;
      let e = 0;
      const i = this.dom.leading;
      this.each(function(s) {
        if (ni(this.node)) return;
        const o = Y.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = i * new W(o);
        this.dom.newLined && (this.attr("x", t.attr("x")), this.text() === `
` ? e += r : (this.attr("dy", s ? r + e : 0), e = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(n) {
    return this.dom = n, this.dom.leading = new W(n.leading || 1.3), this;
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
        if (t[i].nodeName === "textPath" || ni(t[i])) {
          i === 0 && (e = i + 1);
          continue;
        }
        i !== e && t[i].nodeType !== 3 && ut(t[i]).dom.newLined === !0 && (n += `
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
L(At, hr);
G({ Container: {
  text: Z(function(n = "") {
    return this.put(new At()).text(n);
  }),
  plain: Z(function(n = "") {
    return this.put(new At()).plain(n);
  })
} });
X(At, "Text");
var En = class extends vt {
  constructor(n, t = n) {
    super(V("tspan", n), t), this._build = !1;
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
    if (!(n instanceof At)) return this;
    const t = n.index(this), e = Y.window.getComputedStyle(this.node).getPropertyValue("font-size"), i = n.dom.leading * new W(e);
    return this.dy(t ? i : 0).attr("x", n.x());
  }
  text(n) {
    return n == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof n == "function" ? (this.clear().build(!0), n.call(this, this), this.build(!1)) : this.plain(n), this);
  }
};
L(En, hr);
G({
  Tspan: { tspan: Z(function(n = "") {
    const t = new En();
    return this._build || this.clear(), this.put(t).text(n);
  }) },
  Text: { newLine: function(n = "") {
    return this.tspan(n).newLine();
  } }
});
X(En, "Tspan");
var Tn = class extends vt {
  constructor(n, t = n) {
    super(V("circle", n), t);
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
    return this.radius(new W(n).divide(2));
  }
};
L(Tn, {
  x: jo,
  y: Zo,
  cx: Vo,
  cy: Ko,
  width: Qo,
  height: Jo
});
G({ Container: { circle: Z(function(n = 0) {
  return this.put(new Tn()).size(n).move(0, 0);
}) } });
X(Tn, "Circle");
var fi = class extends Ct {
  constructor(n, t = n) {
    super(V("clipPath", n), t);
  }
  remove() {
    return this.targets().forEach(function(n) {
      n.unclip();
    }), super.remove();
  }
  targets() {
    return We(this.node, "clip-path");
  }
};
G({
  Container: { clip: Z(function() {
    return this.defs().put(new fi());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(n) {
      const t = n instanceof fi ? n : this.parent().clip().add(n);
      return this.attr("clip-path", "url(#" + t.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
X(fi, "ClipPath");
var dr = class extends gt {
  constructor(n, t = n) {
    super(V("foreignObject", n), t);
  }
};
G({ Container: { foreignObject: Z(function(n, t) {
  return this.put(new dr()).size(n, t);
}) } });
X(dr, "ForeignObject");
var ur = /* @__PURE__ */ be({
  dmove: () => gh,
  dx: () => yh,
  dy: () => bh,
  height: () => wh,
  move: () => vh,
  size: () => xh,
  width: () => _h,
  x: () => Ch,
  y: () => Sh
});
function gh(n, t) {
  return this.children().forEach((e) => {
    let i;
    try {
      i = e.node instanceof Di().SVGSVGElement ? new st(e.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : e.bbox();
    } catch {
      return;
    }
    const s = new I(e), o = s.translate(n, t).transform(s.inverse()), r = new J(i.x, i.y).transform(o);
    e.dmove(r.x - i.x, r.y - i.y);
  }), this;
}
function yh(n) {
  return this.dmove(n, 0);
}
function bh(n) {
  return this.dmove(0, n);
}
function wh(n, t = this.bbox()) {
  return n == null ? t.height : this.size(t.width, n, t);
}
function vh(n = 0, t = 0, e = this.bbox()) {
  const i = n - e.x, s = t - e.y;
  return this.dmove(i, s);
}
function xh(n, t, e = this.bbox()) {
  const i = ne(this, n, t, e), s = i.width / e.width, o = i.height / e.height;
  return this.children().forEach((r) => {
    const a = new J(e).transform(new I(r).inverse());
    r.scale(s, o, a.x, a.y);
  }), this;
}
function _h(n, t = this.bbox()) {
  return n == null ? t.width : this.size(n, t.height, t);
}
function Ch(n, t = this.bbox()) {
  return n == null ? t.x : this.move(n, t.y, t);
}
function Sh(n, t = this.bbox()) {
  return n == null ? t.y : this.move(t.x, n, t);
}
var _e = class extends Ct {
  constructor(n, t = n) {
    super(V("g", n), t);
  }
};
L(_e, ur);
G({ Container: { group: Z(function() {
  return this.put(new _e());
}) } });
X(_e, "G");
var mn = class extends Ct {
  constructor(n, t = n) {
    super(V("a", n), t);
  }
  target(n) {
    return this.attr("target", n);
  }
  to(n) {
    return this.attr("href", n, Xe);
  }
};
L(mn, ur);
G({
  Container: { link: Z(function(n) {
    return this.put(new mn()).to(n);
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
      return t || (t = new mn(), this.wrap(t)), typeof n == "function" ? n.call(t, t) : t.to(n), this;
    },
    linker() {
      const n = this.parent();
      return n && n.node.nodeName.toLowerCase() === "a" ? n : null;
    }
  }
});
X(mn, "A");
var pi = class extends Ct {
  constructor(n, t = n) {
    super(V("mask", n), t);
  }
  remove() {
    return this.targets().forEach(function(n) {
      n.unmask();
    }), super.remove();
  }
  targets() {
    return We(this.node, "mask");
  }
};
G({
  Container: { mask: Z(function() {
    return this.defs().put(new pi());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(n) {
      const t = n instanceof pi ? n : this.parent().mask().add(n);
      return this.attr("mask", "url(#" + t.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
X(pi, "Mask");
var fr = class extends gt {
  constructor(n, t = n) {
    super(V("stop", n), t);
  }
  update(n) {
    return (typeof n == "number" || n instanceof W) && (n = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", new W(n.offset)), this;
  }
};
G({ Gradient: { stop: function(n, t, e) {
  return this.put(new fr()).update(n, t, e);
} } });
X(fr, "Stop");
function Ah(n, t) {
  if (!n) return "";
  if (!t) return n;
  let e = n + "{";
  for (const i in t) e += Lo(i) + ":" + t[i] + ";";
  return e += "}", e;
}
var mi = class extends gt {
  constructor(n, t = n) {
    super(V("style", n), t);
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
    return this.addText(Ah(n, t));
  }
};
G("Dom", {
  style(n, t) {
    return this.put(new mi()).rule(n, t);
  },
  fontface(n, t, e) {
    return this.put(new mi()).font(n, t, e);
  }
});
X(mi, "Style");
var qi = class extends At {
  constructor(n, t = n) {
    super(V("textPath", n), t);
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
G({
  Container: { textPath: Z(function(n, t) {
    return n instanceof At || (n = this.text(n)), n.path(t);
  }) },
  Text: {
    path: Z(function(n, t = !0) {
      const e = new qi();
      n instanceof we || (n = this.defs().path(n)), e.attr("href", "#" + n, Xe);
      let i;
      if (t) for (; i = this.node.firstChild; ) e.node.appendChild(i);
      return this.put(e);
    }),
    textPath() {
      return this.findOne("textPath");
    }
  },
  Path: {
    text: Z(function(n) {
      return n instanceof At || (n = new At().addTo(this.parent()).text(n)), n.path(this);
    }),
    targets() {
      return We(this.node, "href", "textPath");
    }
  }
});
qi.prototype.MorphArray = Wt;
X(qi, "TextPath");
var pr = class extends vt {
  constructor(n, t = n) {
    super(V("use", n), t);
  }
  use(n, t) {
    return this.attr("href", (t || "") + "#" + n, Xe);
  }
};
G({ Container: { use: Z(function(n, t) {
  return this.put(new pr()).use(n, t);
}) } });
X(pr, "Use");
const ji = dt;
L([
  Mn,
  Wi,
  An,
  Le,
  fn
], mt("viewbox"));
L([
  me,
  xe,
  ve,
  we
], mt("marker"));
L(At, mt("Text"));
L(we, mt("Path"));
L(Hi, mt("Defs"));
L([At, En], mt("Tspan"));
L([
  Ve,
  je,
  Ze,
  Lt
], mt("radius"));
L(qe, mt("EventTarget"));
L(pe, mt("Dom"));
L(gt, mt("Element"));
L(vt, mt("Shape"));
L([Ct, tr], mt("Container"));
L(Ze, mt("Gradient"));
L(Lt, mt("Runner"));
It.extend(Ta());
Xl([
  W,
  Nt,
  st,
  I,
  fe,
  Xt,
  Wt,
  J
]);
Wl();
var xs = (n) => (n.changedTouches && (n = n.changedTouches[0]), {
  x: n.clientX,
  y: n.clientY
}), Mh = class {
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
    n.preventDefault(), n.stopPropagation(), this.init(!1), this.box = this.el.bbox(), this.lastClick = this.el.point(xs(n));
    const e = (t ? "mousemove" : "touchmove") + ".drag", i = (t ? "mouseup" : "touchend") + ".drag";
    bt(window, e, this.drag, this, { passive: !1 }), bt(window, i, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
      event: n,
      handler: this,
      box: this.box
    });
  }
  drag(n) {
    const { box: t, lastClick: e } = this, i = this.el.point(xs(n)), s = i.x - e.x, o = i.y - e.y;
    if (!s && !o) return t;
    const r = t.x + s, a = t.y + o;
    this.box = new st(r, a, t.w, t.h), this.lastClick = i, !this.el.dispatch("dragmove", {
      event: n,
      handler: this,
      box: this.box,
      dx: s,
      dy: o
    }).defaultPrevented && this.move(r, a);
  }
  move(n, t) {
    this.el.type === "svg" ? _e.prototype.move.call(this.el, n, t) : this.el.move(n, t);
  }
  endDrag(n) {
    this.drag(n), this.el.fire("dragend", {
      event: n,
      handler: this,
      box: this.box
    }), et(window, "mousemove.drag"), et(window, "touchmove.drag"), et(window, "mouseup.drag"), et(window, "touchend.drag"), this.init(!0);
  }
};
L(gt, { draggable(n = !0) {
  return (this.remember("_draggable") || new Mh(this)).init(n), this;
} });
var Se = (n) => n.touches || [{
  clientX: n.clientX,
  clientY: n.clientY
}];
L(Mn, { panZoom(n) {
  if (this.off(".panZoom"), n === !1) return this;
  n = n ?? {};
  const t = n.zoomFactor ?? 2, e = n.zoomMin ?? Number.MIN_VALUE, i = n.zoomMax ?? Number.MAX_VALUE, s = n.wheelZoom ?? !0, o = n.pinchZoom ?? !0, r = n.panning ?? !0, a = n.panButton ?? 0, c = n.oneFingerPan ?? !1, l = n.margins ?? !1, h = n.wheelZoomDeltaModeLinePixels ?? 17, d = n.wheelZoomDeltaModeScreenPixels ?? 53;
  let u, f, p = !1;
  const m = this.viewbox(), g = (C) => {
    if (!l) return C;
    const { top: M, left: S, bottom: E, right: N } = l, { width: P, height: O } = this.attr(["width", "height"]), R = this.node.preserveAspectRatio.baseVal;
    let $ = 0, K = 0, T = 0, B = 0;
    if (R.align !== R.SVG_PRESERVEASPECTRATIO_NONE) {
      const z = P / O, Q = m.width / m.height;
      if (Q !== z) {
        const ct = R.meetOrSlice !== R.SVG_MEETORSLICE_SLICE, ot = z > Q ? "width" : "height", Mt = ot === "width", Gt = ct && Mt || !ct && !Mt, On = Gt ? z / Q : Q / z, Et = C[ot] - C[ot] * On;
        Gt ? R.align === R.SVG_PRESERVEASPECTRATIO_XMIDYMIN || R.align === R.SVG_PRESERVEASPECTRATIO_XMIDYMID || R.align === R.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? ($ = Et / 2, K = -Et / 2) : R.align === R.SVG_PRESERVEASPECTRATIO_XMINYMIN || R.align === R.SVG_PRESERVEASPECTRATIO_XMINYMID || R.align === R.SVG_PRESERVEASPECTRATIO_XMINYMAX ? K = -Et : (R.align === R.SVG_PRESERVEASPECTRATIO_XMAXYMIN || R.align === R.SVG_PRESERVEASPECTRATIO_XMAXYMID || R.align === R.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && ($ = Et) : R.align === R.SVG_PRESERVEASPECTRATIO_XMINYMID || R.align === R.SVG_PRESERVEASPECTRATIO_XMIDYMID || R.align === R.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (T = Et / 2, B = -Et / 2) : R.align === R.SVG_PRESERVEASPECTRATIO_XMINYMIN || R.align === R.SVG_PRESERVEASPECTRATIO_XMIDYMIN || R.align === R.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? B = -Et : (R.align === R.SVG_PRESERVEASPECTRATIO_XMINYMAX || R.align === R.SVG_PRESERVEASPECTRATIO_XMIDYMAX || R.align === R.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (T = Et);
      }
    }
    const H = m.width + m.x - S - $, F = m.x + N - C.width - K, U = m.height + m.y - M - T, D = m.y + E - C.height - B;
    return C.x = Math.min(H, Math.max(F, C.x)), C.y = Math.min(U, Math.max(D, C.y)), C;
  }, y = function(C) {
    C.preventDefault();
    let M;
    switch (C.deltaMode) {
      case 1:
        M = C.deltaY * h;
        break;
      case 2:
        M = C.deltaY * d;
        break;
      default:
        M = C.deltaY;
    }
    let S = Math.pow(1 + t, -1 * M / 100) * this.zoom();
    const E = this.point(C.clientX, C.clientY);
    if (S > i && (S = i), S < e && (S = e), this.dispatch("zoom", {
      level: S,
      focus: E
    }).defaultPrevented) return this;
    if (this.zoom(S, E), l) {
      const N = g(this.viewbox());
      this.viewbox(N);
    }
    this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: E
    });
  }, b = function(C) {
    if (f = Se(C), f.length < 2) {
      r && c && x.call(this, C);
      return;
    }
    r && c && _.call(this, C), C.preventDefault(), !this.dispatch("pinchZoomStart", { event: C }).defaultPrevented && (this.off("touchstart.panZoom", b), p = !0, bt(document, "touchmove.panZoom", v, this, { passive: !1 }), bt(document, "touchend.panZoom", w, this, { passive: !1 }));
  }, w = function(C) {
    C.preventDefault();
    const M = Se(C);
    M.length > 1 || (p = !1, this.dispatch("pinchZoomEnd", { event: C }), et(document, "touchmove.panZoom", v), et(document, "touchend.panZoom", w), this.on("touchstart.panZoom", b), M.length && r && c && x.call(this, C));
  }, v = function(C) {
    C.preventDefault();
    const M = Se(C), S = this.zoom();
    let E = Math.sqrt(Math.pow(f[0].clientX - f[1].clientX, 2) + Math.pow(f[0].clientY - f[1].clientY, 2)) / Math.sqrt(Math.pow(M[0].clientX - M[1].clientX, 2) + Math.pow(M[0].clientY - M[1].clientY, 2));
    (S < e && E > 1 || S > i && E < 1) && (E = 1);
    const N = {
      x: M[0].clientX + 0.5 * (M[1].clientX - M[0].clientX),
      y: M[0].clientY + 0.5 * (M[1].clientY - M[0].clientY)
    }, P = {
      x: f[0].clientX + 0.5 * (f[1].clientX - f[0].clientX),
      y: f[0].clientY + 0.5 * (f[1].clientY - f[0].clientY)
    }, O = this.point(N.x, N.y), R = this.point(2 * N.x - P.x, 2 * N.y - P.y), $ = new st(this.viewbox()).transform(new I().translate(-R.x, -R.y).scale(E, 0, 0).translate(O.x, O.y));
    g($), this.viewbox($), f = M, this.dispatch("zoom", {
      box: $,
      focus: R
    }), this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: R
    });
  }, x = function(C) {
    C.type.indexOf("mouse") > -1 && C.button !== a && C.which !== a + 1 || (f = Se(C), !p && (this.dispatch("panStart", { event: C }).defaultPrevented || (C.preventDefault(), this.off("mousedown.panZoom", x), u = {
      x: f[0].clientX,
      y: f[0].clientY
    }, bt(document, "touchmove.panZoom mousemove.panZoom", A, this, { passive: !1 }), bt(document, "touchend.panZoom mouseup.panZoom", _, this, { passive: !1 }))));
  }, _ = function(C) {
    C.preventDefault(), et(document, "touchmove.panZoom mousemove.panZoom", A), et(document, "touchend.panZoom mouseup.panZoom", _), this.on("mousedown.panZoom", x), this.dispatch("panEnd", { event: C });
  }, A = function(C) {
    C.preventDefault();
    const M = Se(C), S = {
      x: M[0].clientX,
      y: M[0].clientY
    }, E = this.point(S.x, S.y), N = this.point(u.x, u.y), P = [N.x - E.x, N.y - E.y];
    if (!P[0] && !P[1]) return;
    const O = new st(this.viewbox()).transform(new I().translate(P[0], P[1]));
    u = S, g(O), !this.dispatch("panning", {
      box: O,
      event: C
    }).defaultPrevented && this.viewbox(O);
  };
  return s && this.on("wheel.panZoom", y, this, { passive: !1 }), o && this.on("touchstart.panZoom", b, this, { passive: !1 }), r && this.on("mousedown.panZoom", x, this, { passive: !1 }), this;
} });
function he(n, t, e, i = null) {
  return function(s) {
    s.preventDefault(), s.stopPropagation();
    var o = s.pageX || s.touches[0].pageX, r = s.pageY || s.touches[0].pageY;
    t.fire(n, {
      x: o,
      y: r,
      event: s,
      index: i,
      points: e
    });
  };
}
function gi([n, t], { a: e, b: i, c: s, d: o, e: r, f: a }) {
  return [n * e + t * s + r, n * i + t * o + a];
}
var mr = class {
  constructor(n) {
    this.el = n, n.remember("_selectHandler", this), this.selection = new _e(), this.order = [
      "lt",
      "t",
      "rt",
      "r",
      "rb",
      "b",
      "lb",
      "l",
      "rot"
    ], this.mutationHandler = this.mutationHandler.bind(this);
    const t = Di();
    this.observer = new t.MutationObserver(this.mutationHandler);
  }
  init(n = {}) {
    this.createHandle = n.createHandle || this.createHandleFn, this.createRot = n.createRot || this.createRotFn, this.updateHandle = n.updateHandle || this.updateHandleFn, this.updateRot = n.updateRot || this.updateRotFn, this.handles = n.handles ? [...n.handles] : [...this.order], this.el.root().put(this.selection), this.updatePoints(), this.createSelection(), this.createResizeHandles(), this.updateResizeHandles(), this.createRotationHandle(), this.updateRotationHandle(), this.observer.observe(this.el.node, { attributes: !0 });
  }
  active(n, t) {
    if (!n) {
      this.selection.clear().remove(), this.observer.disconnect();
      return;
    }
    this.init(t);
  }
  createSelection() {
    this.selection.polygon(this.handlePoints).addClass("svg_select_shape");
  }
  updateSelection() {
    this.selection.get(0).plot(this.handlePoints);
  }
  createResizeHandles() {
    this.handlePoints.forEach((n, t, e) => {
      const i = this.order[t];
      this.handles.includes(i) && (this.createHandle.call(this, this.selection, n, t, e, i), this.selection.last().addClass("svg_select_handle svg_select_handle_" + i).on("mousedown.selection", he(i, this.el, this.handlePoints, t)).on("touchstart.selection", he(i, this.el, this.handlePoints, t), void 0, { passive: !1 }));
    });
  }
  createHandleFn(n) {
    n.polyline();
  }
  updateHandleFn(n, t, e, i) {
    const s = i.at(e - 1), o = i[(e + 1) % i.length], r = t, a = [r[0] - s[0], r[1] - s[1]], c = [r[0] - o[0], r[1] - o[1]], l = Math.sqrt(a[0] * a[0] + a[1] * a[1]), h = Math.sqrt(c[0] * c[0] + c[1] * c[1]), d = [a[0] / l, a[1] / l], u = [c[0] / h, c[1] / h], f = [r[0] - d[0] * 10, r[1] - d[1] * 10], p = [r[0] - u[0] * 10, r[1] - u[1] * 10];
    n.plot([
      f,
      r,
      p
    ]);
  }
  updateResizeHandles() {
    this.handlePoints.forEach((n, t, e) => {
      const i = this.order[t];
      if (!this.handles.includes(i)) return;
      const s = this.selection.findOne(".svg_select_handle_" + i);
      s && this.updateHandle.call(this, s, n, t, e, i);
    });
  }
  createRotFn(n) {
    n.line(), n.circle(5);
  }
  getPoint(n) {
    return this.handlePoints[this.order.indexOf(n)];
  }
  getPointHandle(n) {
    return this.selection.findOne(".svg_select_handle_" + n);
  }
  updateRotFn(n, t) {
    const e = this.getPoint("t");
    n.get(0).plot(e[0], e[1], t[0], t[1]), n.get(1).center(t[0], t[1]);
  }
  createRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const n = this.selection.group().addClass("svg_select_handle_rot").on("mousedown.selection", he("rot", this.el, this.handlePoints)).on("touchstart.selection", he("rot", this.el, this.handlePoints), void 0, { passive: !1 });
    this.createRot.call(this, n);
  }
  updateRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const n = this.selection.findOne("g.svg_select_handle_rot");
    n && this.updateRot(n, this.rotationPoint, this.handlePoints);
  }
  updatePoints() {
    const n = this.el.bbox(), t = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.handlePoints = this.getHandlePoints(n).map((e) => gi(e, t)), this.rotationPoint = gi(this.getRotationPoint(n), t);
  }
  getHandlePoints({ x: n, x2: t, y: e, y2: i, cx: s, cy: o } = this.el.bbox()) {
    return [
      [n, e],
      [s, e],
      [t, e],
      [t, o],
      [t, i],
      [s, i],
      [n, i],
      [n, o]
    ];
  }
  getRotationPoint({ y: n, cx: t } = this.el.bbox()) {
    return [t, n - 20];
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updateResizeHandles(), this.updateRotationHandle();
  }
}, Eh = class {
  constructor(n) {
    this.el = n, n.remember("_pointSelectHandler", this), this.selection = new _e(), this.order = [
      "lt",
      "t",
      "rt",
      "r",
      "rb",
      "b",
      "lb",
      "l",
      "rot"
    ], this.mutationHandler = this.mutationHandler.bind(this);
    const t = Di();
    this.observer = new t.MutationObserver(this.mutationHandler);
  }
  init(n) {
    this.createHandle = n.createHandle || this.createHandleFn, this.updateHandle = n.updateHandle || this.updateHandleFn, this.el.root().put(this.selection), this.updatePoints(), this.createSelection(), this.createPointHandles(), this.updatePointHandles(), this.observer.observe(this.el.node, { attributes: !0 });
  }
  active(n, t) {
    if (!n) {
      this.selection.clear().remove(), this.observer.disconnect();
      return;
    }
    this.init(t);
  }
  createSelection() {
    this.selection.polygon(this.points).addClass("svg_select_shape_pointSelect");
  }
  updateSelection() {
    this.selection.get(0).plot(this.points);
  }
  createPointHandles() {
    this.points.forEach((n, t, e) => {
      this.createHandle.call(this, this.selection, n, t, e), this.selection.get(t + 1).addClass("svg_select_handle_point").on("mousedown.selection", he("point", this.el, this.points, t)).on("touchstart.selection", he("point", this.el, this.points, t), void 0, { passive: !1 });
    });
  }
  createHandleFn(n) {
    n.circle(5);
  }
  updateHandleFn(n, t) {
    n.center(t[0], t[1]);
  }
  updatePointHandles() {
    this.points.forEach((n, t, e) => {
      this.updateHandle.call(this, this.selection.get(t + 1), n, t, e);
    });
  }
  updatePoints() {
    const n = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.points = this.el.array().map((t) => gi(t, n));
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updatePointHandles();
  }
}, gr = (n) => function(t = !0, e = {}) {
  typeof t == "object" && (e = t, t = !0);
  let i = this.remember("_" + n.name);
  return i || (t.prototype instanceof mr ? (i = new t(this), t = !0) : i = new n(this), this.remember("_" + n.name, i)), i.active(t, e), this;
};
L(gt, { select: gr(mr) });
L([
  ve,
  xe,
  me
], { pointSelect: gr(Eh) });
var Qe = (n) => (n.changedTouches && (n = n.changedTouches[0]), {
  x: n.clientX,
  y: n.clientY
}), yr = (n) => {
  let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
  for (let o = 0; o < n.length; o++) {
    const r = n[o];
    t = Math.min(t, r[0]), e = Math.min(e, r[1]), i = Math.max(i, r[0]), s = Math.max(s, r[1]);
  }
  return new st(t, e, i - t, s - e);
};
function Th(n, t, e) {
  const i = [
    [n.x, n.y],
    [n.x + n.width, n.y],
    [n.x + n.width, n.y + n.height],
    [n.x, n.y + n.height]
  ].map(([s, o]) => {
    const r = s - t[0], a = o - t[1], c = r * e, l = a * e;
    return [c + t[0], l + t[1]];
  });
  return yr(i);
}
var _s = class {
  constructor(n) {
    this.el = n, n.remember("_ResizeHandler", this), this.lastCoordinates = null, this.eventType = "", this.lastEvent = null, this.handleResize = this.handleResize.bind(this), this.resize = this.resize.bind(this), this.endResize = this.endResize.bind(this), this.rotate = this.rotate.bind(this), this.movePoint = this.movePoint.bind(this);
  }
  active(n, t) {
    this.preserveAspectRatio = t.preserveAspectRatio ?? !1, this.aroundCenter = t.aroundCenter ?? !1, this.grid = t.grid ?? 0, this.degree = t.degree ?? 0, this.el.off(".resize"), n && (this.el.on([
      "lt.resize",
      "rt.resize",
      "rb.resize",
      "lb.resize",
      "t.resize",
      "r.resize",
      "b.resize",
      "l.resize",
      "rot.resize",
      "point.resize"
    ], this.handleResize), this.lastEvent && (this.eventType === "rot" ? this.rotate(this.lastEvent) : this.eventType === "point" ? this.movePoint(this.lastEvent) : this.resize(this.lastEvent)));
  }
  handleResize(n) {
    this.eventType = n.type;
    const { event: t, index: e, points: i } = n.detail, s = !t.type.indexOf("mouse");
    if (s && (t.which || t.buttons) !== 1 || this.el.dispatch("beforeresize", {
      event: n,
      handler: this
    }).defaultPrevented) return;
    this.box = this.el.bbox(), this.startPoint = this.el.point(Qe(t)), this.index = e, this.points = i.slice();
    const o = (s ? "mousemove" : "touchmove") + ".resize", r = (s ? "mouseup" : "touchcancel.resize touchend") + ".resize";
    n.type === "point" ? bt(window, o, this.movePoint) : n.type === "rot" ? bt(window, o, this.rotate) : bt(window, o, this.resize), bt(window, r, this.endResize);
  }
  resize(n) {
    this.lastEvent = n;
    const t = this.snapToGrid(this.el.point(Qe(n)));
    let e = t.x - this.startPoint.x, i = t.y - this.startPoint.y;
    this.preserveAspectRatio && this.aroundCenter && (e *= 2, i *= 2);
    const s = this.box.x + e, o = this.box.y + i, r = this.box.x2 + e, a = this.box.y2 + i;
    let c = new st(this.box);
    if (this.eventType.includes("l") && (c.x = Math.min(s, this.box.x2), c.x2 = Math.max(s, this.box.x2)), this.eventType.includes("r") && (c.x = Math.min(r, this.box.x), c.x2 = Math.max(r, this.box.x)), this.eventType.includes("t") && (c.y = Math.min(o, this.box.y2), c.y2 = Math.max(o, this.box.y2)), this.eventType.includes("b") && (c.y = Math.min(a, this.box.y), c.y2 = Math.max(a, this.box.y)), c.width = c.x2 - c.x, c.height = c.y2 - c.y, this.preserveAspectRatio) {
      const l = this.box.width ? c.width / this.box.width : 1, h = this.box.height ? c.height / this.box.height : 1, d = [
        "lt",
        "t",
        "rt",
        "r",
        "rb",
        "b",
        "lb",
        "l"
      ], u = (d.indexOf(this.eventType) + 4) % d.length, f = this.aroundCenter ? [this.box.cx, this.box.cy] : this.points[u];
      let p = this.eventType.includes("t") || this.eventType.includes("b") ? h : l;
      p = this.eventType.length === 2 ? Math.max(l, h) : p, Number.isFinite(p) || (p = 1), c = Th(this.box, f, p);
    }
    this.el.dispatch("resize", {
      box: new st(c),
      angle: 0,
      eventType: this.eventType,
      event: n,
      handler: this
    }).defaultPrevented || this.el.size(c.width, c.height).move(c.x, c.y);
  }
  movePoint(n) {
    this.lastEvent = n;
    const { x: t, y: e } = this.snapToGrid(this.el.point(Qe(n))), i = this.el.array().slice();
    i[this.index] = [t, e], !this.el.dispatch("resize", {
      box: yr(i),
      angle: 0,
      eventType: this.eventType,
      event: n,
      handler: this
    }).defaultPrevented && this.el.plot(i);
  }
  rotate(n) {
    this.lastEvent = n;
    const t = this.startPoint, e = this.el.point(Qe(n)), { cx: i, cy: s } = this.box, o = t.x - i, r = t.y - s, a = e.x - i, c = e.y - s, l = Math.sqrt(o * o + r * r) * Math.sqrt(a * a + c * c);
    if (l === 0) return;
    let h = Math.acos((o * a + r * c) / l) / Math.PI * 180;
    if (!h) return;
    e.x < t.x && (h = -h);
    const d = new I(this.el), { x: u, y: f } = new J(i, s).transformO(d), { rotate: p } = d.decompose(), m = this.snapToAngle(p + h) - p;
    this.el.dispatch("resize", {
      box: this.box,
      angle: m,
      eventType: this.eventType,
      event: n,
      handler: this
    }).defaultPrevented || this.el.transform(d.rotateO(m, u, f));
  }
  endResize(n) {
    this.eventType !== "rot" && this.eventType !== "point" && this.resize(n), this.lastEvent = null, this.eventType = "", et(window, "mousemove.resize touchmove.resize"), et(window, "mouseup.resize touchend.resize");
  }
  snapToGrid(n) {
    return this.grid && (n.x = Math.round(n.x / this.grid) * this.grid, n.y = Math.round(n.y / this.grid) * this.grid), n;
  }
  snapToAngle(n) {
    return this.degree && (n = Math.round(n / this.degree) * this.degree), n;
  }
};
L(gt, { resize: function(n = !0, t = {}) {
  typeof n == "object" && (t = n, n = !0);
  let e = this.remember("_ResizeHandler");
  return e || (n.prototype instanceof _s ? (e = new n(this), n = !0) : e = new _s(this), this.remember("_resizeHandler", e)), e.active(n, t), this;
} });
const kt = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function br(n, t, e, i, s = 20) {
  const o = t[0] - n[0], r = t[1] - n[1], a = n[0] < e[0], c = n[1] < e[1], l = t[0] < i[0], h = t[1] < i[1];
  if (Math.abs(o) <= kt.snap && Math.abs(r) > kt.snap) {
    const u = (n[0] + t[0]) / 2;
    return [[u, n[1]], [u, t[1]]];
  }
  if (Math.abs(r) <= kt.snap && Math.abs(o) > kt.snap) {
    const u = (n[1] + t[1]) / 2;
    return [[n[0], u], [t[0], u]];
  }
  if (Math.abs(o) > Math.abs(r)) {
    if (a === l) {
      const f = Math.max(s, Math.abs(r) / 2), p = n[1] + (r > 0 ? -f : f);
      return [[n[0], n[1]], [n[0], p], [t[0], p], [t[0], t[1]]];
    }
    const u = n[0] + o / 2;
    return [[n[0], n[1]], [u, n[1]], [u, t[1]], [t[0], t[1]]];
  }
  if (c === h) {
    const u = Math.max(s, Math.abs(o) / 2), f = n[0] + (o > 0 ? -u : u);
    return [[n[0], n[1]], [f, n[1]], [f, t[1]], [t[0], t[1]]];
  }
  const d = n[1] + r / 2;
  return [[n[0], n[1]], [n[0], d], [t[0], d], [t[0], t[1]]];
}
const yi = (n, t) => ({ x: n.x - t, y: n.y - t, width: n.width + 2 * t, height: n.height + 2 * t }), Cs = (n, t) => n.x < t.x + t.width && t.x < n.x + n.width && n.y < t.y + t.height && t.y < n.y + n.height, kh = (n, t) => n !== t && !(n.group && n.group === t.group && !t.linked) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height, Je = (n, t, e) => t > n.x + 1e-6 && t < n.x + n.width - 1e-6 && e > n.y + 1e-6 && e < n.y + n.height - 1e-6;
function wr(n, t, e, i) {
  const s = yi(e, -i);
  if (s.width <= 0 || s.height <= 0) return !1;
  const o = t[0] - n[0], r = t[1] - n[1];
  let a = 0, c = 1;
  const l = [[-o, n[0] - s.x], [o, s.x + s.width - n[0]], [-r, n[1] - s.y], [r, s.y + s.height - n[1]]];
  for (const [h, d] of l)
    if (h === 0) {
      if (d <= 0) return !1;
    } else {
      const u = d / h;
      if (h < 0 ? a = Math.max(a, u) : c = Math.min(c, u), a >= c) return !1;
    }
  return c - a > 1e-6;
}
function bi(n, t, e = 2) {
  for (let i = 0; i + 1 < n.length; i++) if (wr(n[i], n[i + 1], t, e)) return !0;
  return !1;
}
function Rh(n, t, e) {
  const i = [...n, t, e];
  return (s) => !!s && s.width > 0 && s.height > 0 && !Cs(s, t) && !Cs(s, e) && !i.some((o) => kh(s, o));
}
const Te = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, Ss = (n) => n[0] > 0 ? 0 : n[0] < 0 ? 1 : n[1] > 0 ? 2 : 3, Hn = (n) => n ^ 1;
function Ge(n, t) {
  const e = { left: Math.abs(t[0] - n.x), right: Math.abs(n.x + n.width - t[0]), top: Math.abs(t[1] - n.y), bottom: Math.abs(n.y + n.height - t[1]) };
  return Object.keys(e).reduce((i, s) => e[s] < e[i] ? s : i);
}
function wi(n, t) {
  const e = Ge(n, t), i = e === "left" || e === "right" ? [t[1] - n.y, n.y + n.height - t[1]] : [t[0] - n.x, n.x + n.width - t[0]], s = e === "left" || e === "right" ? n.height : n.width;
  return Math.min(...i) < Math.min(12, s / 4);
}
const As = (n, t) => t === "left" ? [n.x, n.y + n.height / 2] : t === "right" ? [n.x + n.width, n.y + n.height / 2] : t === "top" ? [n.x + n.width / 2, n.y] : [n.x + n.width / 2, n.y + n.height];
function Nh(n, t, e, i) {
  return t === "left" ? [n.x - i, e[1]] : t === "right" ? [n.x + n.width + i, e[1]] : t === "top" ? [e[0], n.y - i] : [e[0], n.y + n.height + i];
}
function vi(n) {
  const t = [];
  for (const e of n) {
    const i = t[t.length - 1];
    if (!(i && Math.abs(i[0] - e[0]) < 1e-6 && Math.abs(i[1] - e[1]) < 1e-6)) {
      if (t.length >= 2) {
        const s = t[t.length - 2], o = i;
        (Math.abs(s[0] - o[0]) < 1e-6 && Math.abs(o[0] - e[0]) < 1e-6 || Math.abs(s[1] - o[1]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6) && t.pop();
      }
      t.push(e);
    }
  }
  return t;
}
function Ph() {
  const n = [];
  return {
    get size() {
      return n.length;
    },
    push(t, e) {
      n.push([t, e]);
      let i = n.length - 1;
      for (; i > 0; ) {
        const s = i - 1 >> 1;
        if (n[s][0] < n[i][0] || n[s][0] === n[i][0] && n[s][1] <= n[i][1]) break;
        [n[s], n[i]] = [n[i], n[s]], i = s;
      }
    },
    pop() {
      const t = n[0], e = n.pop();
      if (n.length) {
        n[0] = e;
        let i = 0;
        for (; ; ) {
          const s = 2 * i + 1, o = s + 1;
          let r = i;
          const a = (c, l) => n[c][0] < n[l][0] || n[c][0] === n[l][0] && n[c][1] < n[l][1];
          if (s < n.length && a(s, r) && (r = s), o < n.length && a(o, r) && (r = o), r === i) break;
          [n[r], n[i]] = [n[i], n[r]], i = r;
        }
      }
      return t;
    }
  };
}
const Ms = (n) => [...new Set(n)].sort((t, e) => t - e), Es = (n) => {
  const t = [];
  for (let e = 0; e < n.length; e++)
    t.push(n[e]), e + 1 < n.length && t.push((n[e] + n[e + 1]) / 2);
  return t;
}, oe = (n, t) => {
  let e = 0, i = n.length;
  for (; e < i; ) {
    const s = e + i >> 1;
    n[s] < t ? e = s + 1 : i = s;
  }
  return e;
};
function Oh({ source: n, target: t, start: e, end: i, obstacles: s, startPinned: o = !1, endPinned: r = !1, margin: a = kt.margin, bend: c = kt.bend }) {
  let l = s || [];
  if (l.length > kt.maxObstacles) {
    const T = (e[0] + i[0]) / 2, B = (e[1] + i[1]) / 2, H = (F) => Math.hypot(F.x + F.width / 2 - T, F.y + F.height / 2 - B);
    l = [...l].sort((F, U) => H(F) - H(U)).slice(0, kt.maxObstacles);
  }
  const h = [...l, n, t].map((T) => yi(T, a)), d = (T) => !h.some((B) => Je(B, T[0], T[1])), u = (T, B, H) => {
    const F = Ge(T, B), U = H || !wi(T, B) ? [{ side: F, point: B, moved: !1 }] : [{ side: F, point: As(T, F), moved: !0 }];
    if (!H) for (const D of Object.keys(Te)) D !== F && U.push({ side: D, point: As(T, D), moved: !0 });
    return U.map((D) => ({ ...D, stub: Nh(T, D.side, D.point, a) })).filter((D) => d(D.stub) && !l.some((z) => wr(D.point, D.stub, yi(z, a), 0.5)));
  }, f = u(n, e, o), p = u(t, i, r);
  if (!f.length || !p.length) return null;
  const m = Es(Ms([...h.flatMap((T) => [T.x, T.x + T.width]), ...f.map((T) => T.stub[0]), ...p.map((T) => T.stub[0])])), g = Es(Ms([...h.flatMap((T) => [T.y, T.y + T.height]), ...f.map((T) => T.stub[1]), ...p.map((T) => T.stub[1])])), y = m.length, b = g.length, w = (T, B) => B * y + T, v = new Uint8Array(y * b), x = new Uint8Array(y * b), _ = new Uint8Array(y * b);
  for (const T of h) {
    const B = oe(m, T.x), H = oe(m, T.x + T.width), F = oe(g, T.y), U = oe(g, T.y + T.height);
    for (let D = F; D <= U && D < b; D++)
      for (let z = B; z <= H && z < y; z++)
        Je(T, m[z], g[D]) && (v[w(z, D)] = 1), z + 1 < y && Je(T, (m[z] + m[z + 1]) / 2, g[D]) && (x[w(z, D)] = 1), D + 1 < b && Je(T, m[z], (g[D] + g[D + 1]) / 2) && (_[w(z, D)] = 1);
  }
  const A = (T) => {
    const B = oe(m, T[0]), H = oe(g, T[1]);
    return B < y && H < b && m[B] === T[0] && g[H] === T[1] ? w(B, H) : -1;
  }, C = y * b * 4, M = new Float64Array(C).fill(1 / 0), S = new Int32Array(C).fill(-1), E = new Int32Array(C).fill(-1), N = Ph();
  f.forEach((T, B) => {
    const H = A(T.stub);
    if (H < 0) return;
    const F = H * 4 + Ss(Te[T.side]), U = Math.hypot(T.stub[0] - T.point[0], T.stub[1] - T.point[1]) + (T.moved ? 1 : 0);
    U < M[F] && (M[F] = U, E[F] = B, N.push(U, F));
  });
  const P = /* @__PURE__ */ new Map();
  p.forEach((T, B) => {
    const H = A(T.stub);
    H >= 0 && !P.has(H) && P.set(H, []), H >= 0 && P.get(H).push(B);
  });
  let O = null;
  for (; N.size; ) {
    const [T, B] = N.pop();
    if (T > M[B]) continue;
    if (O && T >= O.cost) break;
    const H = B >> 2, F = B & 3;
    if (P.has(H))
      for (const z of P.get(H)) {
        const Q = p[z], ct = Hn(Ss(Te[Q.side]));
        if (F === Hn(ct)) continue;
        const ot = T + (F === ct ? 0 : c) + Math.hypot(Q.stub[0] - Q.point[0], Q.stub[1] - Q.point[1]) + (Q.moved ? 1 : 0);
        (!O || ot < O.cost) && (O = { cost: ot, state: B, end: z });
      }
    const U = H % y, D = (H - U) / y;
    for (let z = 0; z < 4; z++) {
      if (z === Hn(F)) continue;
      let Q = U, ct = D;
      if (z === 0) {
        if (U + 1 >= y || x[w(U, D)]) continue;
        Q = U + 1;
      } else if (z === 1) {
        if (U === 0 || x[w(U - 1, D)]) continue;
        Q = U - 1;
      } else if (z === 2) {
        if (D + 1 >= b || _[w(U, D)]) continue;
        ct = D + 1;
      } else {
        if (D === 0 || _[w(U, D - 1)]) continue;
        ct = D - 1;
      }
      const ot = w(Q, ct);
      if (v[ot]) continue;
      const Mt = ot * 4 + z, Gt = T + Math.abs(m[Q] - m[U]) + Math.abs(g[ct] - g[D]) + (z === F ? 0 : c);
      Gt < M[Mt] && (M[Mt] = Gt, S[Mt] = B, E[Mt] = E[B], N.push(Gt, Mt));
    }
  }
  if (!O) return null;
  const R = [];
  for (let T = O.state; T >= 0; T = S[T]) R.push([m[(T >> 2) % y], g[Math.floor((T >> 2) / y)]]);
  R.reverse();
  const $ = f[E[O.state]], K = p[O.end];
  return {
    points: vi([$.point, ...R, K.point]),
    startSide: $.side,
    endSide: K.side,
    startMoved: $.moved,
    endMoved: K.moved
  };
}
function Ts(n, t, e, i = !1, s = !1) {
  if (n.length < 2) return !0;
  const o = (l, h, d) => {
    const u = Ge(l, h), f = Math.abs(h[1] - d[1]) < 1e-6;
    return u === "left" || u === "right" ? f : !f || Math.abs(h[0] - d[0]) < 1e-6;
  }, r = n[0], a = n[n.length - 1];
  if (!i && (!o(t, r, n[1]) || wi(t, r)) || !s && (!o(e, a, n[n.length - 2]) || wi(e, a))) return !1;
  const c = n.slice(1, -1);
  return !(c.length >= 2 && (bi(c, t) || bi(c, e)));
}
function Dh(n, t, e, i, s = kt.margin) {
  const o = Te[e], r = Te[i], a = (p, m, g) => (g[0] - p[0]) * m[0] + (g[1] - p[1]) * m[1] > 1e-6, c = o[0] === 0;
  if (c !== (r[0] === 0)) {
    const p = c ? [n[0], t[1]] : [t[0], n[1]];
    return a(n, o, p) && a(t, r, p) ? vi([n, p, t]) : null;
  }
  const l = c ? 1 : 0, h = o[l], d = h !== r[l] ? (n[l] + t[l]) / 2 : h < 0 ? Math.min(n[l], t[l]) - s : Math.max(n[l], t[l]) + s, u = c ? [n[0], d] : [d, n[1]], f = c ? [t[0], d] : [d, t[1]];
  return !a(n, o, u) || !a(t, r, f) ? null : vi([n, u, f, t]);
}
function Ih({ source: n, target: t, start: e, end: i, c1: s, c2: o, curveRadius: r = 20, boxes: a = [], startPinned: c = !1, endPinned: l = !1 }) {
  const h = br(e, i, s, o, r), d = Rh(a, n, t), u = (w) => !a.some((v) => v && bi(w, v) && d(v));
  if (u(h) && Ts(h, n, t, c, l)) return { points: h, routed: null };
  const f = Dh(e, i, Ge(n, e), Ge(t, i));
  if (f && u(f) && Ts(f, n, t, c, l)) return { points: f, routed: null };
  const p = (e[0] + i[0]) / 2, m = (e[1] + i[1]) / 2, g = (w) => Math.hypot(w.x + w.width / 2 - p, w.y + w.height / 2 - m), y = [];
  for (const w of a.filter(Boolean).sort((v, x) => g(v) - g(x)))
    if (d(w) && (y.push(w), y.length >= kt.maxObstacles))
      break;
  const b = Oh({ source: n, target: t, start: e, end: i, obstacles: y, startPinned: c, endPinned: l });
  return b ? { points: b.points, routed: b } : { points: h, routed: null };
}
function _t(n, t, e) {
  try {
    const i = n.node.ownerSVGElement || n.node, s = n.node.getScreenCTM(), o = i.getScreenCTM();
    if (!s || !o)
      return [t, e];
    const r = s.a * t + s.c * e + s.e, a = s.b * t + s.d * e + s.f, c = o.a * o.d - o.b * o.c;
    if (Math.abs(c) < 1e-10)
      return [t, e];
    const l = o.d / c, h = -o.b / c, d = -o.c / c, u = o.a / c, f = (o.c * o.f - o.d * o.e) / c, p = (o.b * o.e - o.a * o.f) / c, m = l * r + d * a + f, g = h * r + u * a + p;
    return [m, g];
  } catch {
    return [t, e];
  }
}
function kn(n, t, e) {
  try {
    const i = n.node.ownerSVGElement || n.node, s = n.node.getScreenCTM(), o = i.getScreenCTM();
    if (!s || !o)
      return [t, e];
    const r = o.a * t + o.c * e + o.e, a = o.b * t + o.d * e + o.f, c = s.a * s.d - s.b * s.c;
    if (Math.abs(c) < 1e-10)
      return [t, e];
    const l = s.d / c, h = -s.b / c, d = -s.c / c, u = s.a / c, f = (s.c * s.f - s.d * s.e) / c, p = (s.b * s.e - s.a * s.f) / c, m = l * r + d * a + f, g = h * r + u * a + p;
    return [m, g];
  } catch {
    return [t, e];
  }
}
function Be(n) {
  const t = n.bbox();
  return _t(n, t.cx, t.cy);
}
function Lh(n) {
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
function zh(n, t) {
  try {
    const e = n && n.node;
    let i = e && e.querySelector && e.querySelector("path[data-shape-path]");
    if (!i && e && e.querySelectorAll) {
      let _ = 0;
      e.querySelectorAll("svg path:not([data-node-background-path])").forEach((A) => {
        if (typeof A.getTotalLength == "function")
          try {
            const C = A.getBBox(), M = C.width * C.height;
            M > _ && (_ = M, i = A);
          } catch {
          }
      });
    }
    if (!i || typeof i.getTotalLength != "function") return null;
    const s = i.getTotalLength();
    if (!s || !isFinite(s)) return null;
    let o = i.ownerSVGElement;
    for (; o && o.ownerSVGElement; ) o = o.ownerSVGElement;
    const r = Lh(i), a = o && o.getScreenCTM && o.getScreenCTM();
    if (!o || !r || !a) return null;
    const c = a.inverse(), l = o.createSVGPoint(), h = (_, A) => {
      l.x = _, l.y = A;
      const C = l.matrixTransform(r).matrixTransform(c);
      return [C.x, C.y];
    }, [d, u] = Be(n), f = t[0] - d, p = t[1] - u, m = Math.sqrt(f * f + p * p) || 1, g = f / m, y = p / m;
    let b = null, w = -1 / 0;
    const v = 96;
    let x = i.__outlineSamples;
    if (!x || i.__outlineLen !== s) {
      x = new Array(v);
      for (let _ = 0; _ < v; _++) {
        const A = i.getPointAtLength(_ / v * s);
        x[_] = [A.x, A.y];
      }
      i.__outlineSamples = x, i.__outlineLen = s;
    }
    for (let _ = 0; _ < x.length; _++) {
      const [A, C] = h(x[_][0], x[_][1]);
      if (!isFinite(A) || !isFinite(C)) continue;
      const M = A - d, S = C - u, E = M * g + S * y, N = Math.abs(M * y - S * g), P = E - N * 1.5;
      P > w && (w = P, b = [A, C]);
    }
    return b;
  } catch {
    return null;
  }
}
function ke(n, t) {
  const e = zh(n, t);
  if (e && isFinite(e[0]) && isFinite(e[1])) {
    const g = n.bbox(), [y, b] = _t(n, g.cx, g.cy), w = Math.max(g.width, g.height, 1) * 3;
    if (Math.hypot(e[0] - y, e[1] - b) <= w)
      return e;
  }
  const i = n.bbox(), [s, o] = kn(n, t[0], t[1]), r = i.cx, a = i.cy, c = s - r, l = o - a, h = Math.sqrt(c * c + l * l);
  if (h === 0)
    return _t(n, r, a);
  const d = c / h, u = l / h;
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
      const x = (g - r) / d, _ = a + x * u;
      _ >= b && _ <= w && x > 0 && v.push([g, _, x]);
    }
    if (d !== 0) {
      const x = (y - r) / d, _ = a + x * u;
      _ >= b && _ <= w && x > 0 && v.push([y, _, x]);
    }
    if (u !== 0) {
      const x = (b - a) / u, _ = r + x * d;
      _ >= g && _ <= y && x > 0 && v.push([_, b, x]);
    }
    if (u !== 0) {
      const x = (w - a) / u, _ = r + x * d;
      _ >= g && _ <= y && x > 0 && v.push([_, w, x]);
    }
    v.length > 0 ? (v.sort(function(x, _) {
      return x[2] - _[2];
    }), f = [v[0][0], v[0][1]]) : f = [r, a];
  }
  const [p, m] = _t(n, f[0], f[1]);
  return isNaN(p) || isNaN(m) || !isFinite(p) || !isFinite(m) ? _t(n, r, a) : [p, m];
}
function ks(n, t) {
  const e = n.bbox(), i = e.x + (t.x != null ? t.x : 0.5) * e.width, s = e.y + (t.y != null ? t.y : 0.5) * e.height, [o, r] = _t(n, i, s);
  return isNaN(o) || isNaN(r) || !isFinite(o) || !isFinite(r) ? Be(n) : [o, r];
}
function Rs(n, t) {
  try {
    const e = n.bbox();
    if (!e || !e.width || !e.height) return null;
    const [i, s] = kn(n, t[0], t[1]), o = (i - e.x) / e.width, r = (s - e.y) / e.height, a = o, c = 1 - o, l = r, h = 1 - r, d = Math.min(a, c, l, h);
    let u = 0, f = 0;
    d === a ? u = -1 : d === c ? u = 1 : d === l ? f = -1 : f = 1;
    const p = _t(n, e.cx, e.cy), m = _t(n, e.cx + u, e.cy + f), g = m[0] - p[0], y = m[1] - p[1], b = Math.hypot(g, y);
    return b > 1e-4 ? [g / b, y / b] : null;
  } catch {
    return null;
  }
}
function Ns(n) {
  try {
    const t = n.bbox();
    if (!t || !(t.width > 0) || !(t.height > 0)) return null;
    const e = [
      _t(n, t.x, t.y),
      _t(n, t.x + t.width, t.y),
      _t(n, t.x, t.y + t.height),
      _t(n, t.x + t.width, t.y + t.height)
    ], i = e.map((a) => a[0]), s = e.map((a) => a[1]), o = Math.min(...i), r = Math.min(...s);
    return [o, r].every(isFinite) ? { x: o, y: r, width: Math.max(...i) - o, height: Math.max(...s) - r } : null;
  } catch {
    return null;
  }
}
function Zi(n) {
  const t = {};
  if (!n.source || !n.target)
    return [
      ["M", 0, 0],
      ["L", 50, 50]
    ];
  const e = Be(n.source), i = Be(n.target);
  n.sourceAnchor ? t.point1 = ks(n.source, n.sourceAnchor) : n.sourceAttach === "center" ? t.point1 = e : t.point1 = ke(n.source, i), n.targetAnchor ? t.point2 = ks(n.target, n.targetAnchor) : n.targetAttach === "center" ? t.point2 = i : t.point2 = ke(n.target, e);
  const s = t.point1, o = t.point2;
  let r;
  if (n.type === "curved") {
    const l = o[0] - s[0], h = o[1] - s[1], d = Math.sqrt(l * l + h * h);
    if (d < 1)
      return [["M", s[0], s[1]], ["L", o[0], o[1]]];
    const u = (w, v, x, _) => {
      const A = Math.sqrt(w * w + v * v);
      if (A > 1e-4) return [w / A, v / A];
      const C = Math.sqrt(x * x + _ * _) || 1;
      return [x / C, _ / C];
    }, f = n.sourceAnchor && Rs(n.source, s) || u(s[0] - e[0], s[1] - e[1], l, h), p = n.targetAnchor && Rs(n.target, o) || u(o[0] - i[0], o[1] - i[1], -l, -h), m = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, g = Math.max(20, d * (0.12 + m * 0.55)), y = [s[0] + f[0] * g, s[1] + f[1] * g], b = [o[0] + p[0] * g, o[1] + p[1] * g];
    if (n.lineCurveType === "quadratic") {
      const w = [(y[0] + b[0]) / 2, (y[1] + b[1]) / 2];
      r = [
        ["M", s[0], s[1]],
        ["Q", w[0], w[1], o[0], o[1]]
      ];
    } else
      r = [
        ["M", s[0], s[1]],
        ["C", y[0], y[1], b[0], b[1], o[0], o[1]]
      ];
  } else if (n.type === "orthogonal") {
    let l = null;
    if (typeof n.obstacles == "function")
      try {
        l = n.obstacles() || [];
      } catch {
        l = [];
      }
    let h = { points: br(s, o, e, i, n.curveRadius), routed: null };
    if (l) {
      const u = Ns(n.source), f = Ns(n.target);
      u && f && (h = Ih({
        source: u,
        target: f,
        start: s,
        end: o,
        c1: e,
        c2: i,
        curveRadius: n.curveRadius,
        boxes: l,
        startPinned: !!n.sourceAnchor || n.sourceAttach === "center",
        endPinned: !!n.targetAnchor || n.targetAttach === "center"
      }));
    }
    const d = h.points.map((u) => [u[0], u[1]]);
    if (h.routed) {
      const u = (p, m) => p === "left" ? [m[0] - 1e5, m[1]] : p === "right" ? [m[0] + 1e5, m[1]] : p === "top" ? [m[0], m[1] - 1e5] : [m[0], m[1] + 1e5], f = (p, m, g, y, b) => {
        const w = ke(g, u(y, b));
        if (!w || !isFinite(w[0]) || !isFinite(w[1])) return;
        const v = y === "left" || y === "right";
        d[p] = v ? [w[0], d[m][1]] : [d[m][0], w[1]];
      };
      h.routed.startMoved && d.length > 1 && f(0, 1, n.source, h.routed.startSide, e), h.routed.endMoved && d.length > 1 && f(d.length - 1, d.length - 2, n.target, h.routed.endSide, i);
    }
    r = d.map((u, f) => [f === 0 ? "M" : "L", u[0], u[1]]);
  } else
    r = [
      ["M", s[0], s[1]],
      ["L", o[0], o[1]]
    ];
  const a = n.markerSource && n.markerSource.size;
  if (a && r && r.length >= 2 && Math.hypot(o[0] - s[0], o[1] - s[1]) > a * 1.5) {
    const h = r[0], d = r[1], u = h[h.length - 2], f = h[h.length - 1];
    let p = d[1] - u, m = d[2] - f;
    const g = Math.hypot(p, m);
    g > 1e-3 && (p /= g, m /= g, h[h.length - 2] = u + p * a, h[h.length - 1] = f + m * a, (d[0] === "C" || d[0] === "Q") && (d[1] += p * a, d[2] += m * a));
  }
  const c = n.markerTarget && n.markerTarget.size;
  if (c && r && r.length >= 2 && Math.hypot(o[0] - s[0], o[1] - s[1]) > c * 1.5) {
    const h = r[r.length - 1], d = h[h.length - 2], u = h[h.length - 1];
    let f, p;
    if (h[0] === "C")
      f = h[3], p = h[4];
    else {
      const b = r[r.length - 2];
      f = b[b.length - 2], p = b[b.length - 1];
    }
    let m = d - f, g = u - p;
    const y = Math.hypot(m, g);
    y > 1e-3 && (m /= y, g /= y, h[h.length - 2] = d - m * c, h[h.length - 1] = u - g * c, h[0] === "C" && (h[3] -= m * c, h[4] -= g * c));
  }
  return r;
}
function Ps(n, t, e, i, s, o) {
  if (!n || n === "null") return null;
  const a = Math.max(12, i * 3 + 6), c = a, l = a * 0.8, h = (e ? "source-" : "target-") + "triangle-" + Math.random().toString(16).substr(2, 8), d = s.defs().marker(c, l);
  d.attr({
    id: h,
    viewBox: "0 0 " + c + " " + l,
    // Both ends are BASE-anchored. Geometry trims the drawn line by one marker
    // length, leaving the head to fill the gap to the node edge. The thin stroke
    // therefore never runs through the triangle or blunts its point.
    refX: e ? String(c) : "0",
    refY: l / 2,
    // Center vertically
    // userSpaceOnUse (was "strokeWidth"): with strokeWidth units the rendered
    // marker is markerWidth × strokeWidth, but markerSize ALREADY scales with
    // strokeWidth (strokeWidth*3+6) — so the arrowhead was double-scaled and grew
    // ~10× the line width (a huge triangle). In user space the arrowhead is a
    // sensible absolute size that still grows with thicker lines via markerSize,
    // matching Miro's slim proportional heads.
    markerUnits: "userSpaceOnUse",
    markerWidth: c,
    // absolute px (viewBox already 0..arrowWidth)
    markerHeight: l,
    orient: "auto"
  });
  const u = d.path(), f = l / 2;
  return e ? u.attr({
    d: "M 0 " + f + " L " + c + " 0 L " + c + " " + l + " z"
  }) : u.attr({
    d: "M 0 0 L 0 " + l + " L " + c + " " + f + " z"
  }), u.fill(o), {
    element: d,
    id: h,
    size: a
  };
}
function gn(n, t, e, i) {
  return i && (n.markers = i), n.markerSourceType = t || "null", n.markerTargetType = e || "null", n.markerSource && (n.markerSource.element.remove(), n.connector.attr("marker-start", null)), n.markerTarget && (n.markerTarget.element.remove(), n.connector.attr("marker-end", null)), t && t !== "null" ? (n.markerSource = Ps(
    t,
    0,
    !0,
    n.strokeWidth,
    n.markers || i,
    n.color
  ), n.connector.attr("marker-start", "url(#" + n.markerSource.id + ")")) : n.markerSource = null, e && e !== "null" ? (n.markerTarget = Ps(
    e,
    0,
    !1,
    n.strokeWidth,
    n.markers || i,
    n.color
  ), n.connector.attr("marker-end", "url(#" + n.markerTarget.id + ")")) : n.markerTarget = null, n;
}
function Gh(n, t, e) {
  return n.markerSourceType = t || "null", n.markerTargetType = e || "null", gn(n, n.markerSourceType, n.markerTargetType), n;
}
function Bh(n, t) {
  return n.strokeWidth = t || 2, n.connector.attr("stroke-width", n.strokeWidth), gn(n, n.markerSourceType, n.markerTargetType), n;
}
function Os(n, t) {
  n.color = t, n.connector.stroke(t).attr("stroke-width", n.strokeWidth), n.markerSource && n.markerSource.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  }), n.markerTarget && n.markerTarget.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  });
}
const Hh = 0.25, xi = 0.05, Ut = (n) => Math.round(n * 1e4) / 1e4, ge = (n) => Math.max(0, Math.min(1, n));
function Vi(n, t) {
  if (!Number.isFinite(n) || !Number.isFinite(t)) return null;
  const e = ge(n), i = ge(t);
  return !(n < 0 || n > 1 || t < 0 || t > 1) && Math.min(e, 1 - e, i, 1 - i) >= Hh ? null : He({ x: e, y: i });
}
function He(n) {
  const t = ge(n.x), e = ge(n.y), i = [t, 1 - t, e, 1 - e], s = Math.min(...i);
  return s === i[0] ? { x: 0, y: Ut(e) } : s === i[1] ? { x: 1, y: Ut(e) } : s === i[2] ? { x: Ut(t), y: 0 } : { x: Ut(t), y: 1 };
}
function Fh(n, t, e = xi) {
  const i = {
    ArrowLeft: [-e, 0],
    ArrowRight: [e, 0],
    ArrowUp: [0, -e],
    ArrowDown: [0, e]
  }, [s, o] = i[t] || [0, 0], r = He(n), a = { x: ge(Ut(r.x + s)), y: ge(Ut(r.y + o)) };
  return a.x === 0 || a.x === 1 || a.y === 0 || a.y === 1 ? a : r;
}
function vr(n, t, e) {
  if (!e) return { ...n };
  const i = e * Math.PI / 180, s = n.x - t.x, o = n.y - t.y;
  return { x: t.x + s * Math.cos(i) - o * Math.sin(i), y: t.y + s * Math.sin(i) + o * Math.cos(i) };
}
function yn(n, t) {
  const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = vr(t, e, -(n.rotation || 0));
  return { x: (i.x - n.x) / (n.width || 1), y: (i.y - n.y) / (n.height || 1) };
}
function Qp(n, t) {
  const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, i = vr({ x: n.x + t.x * n.width, y: n.y + t.y * n.height }, e, n.rotation || 0);
  return { x: Ut(i.x), y: Ut(i.y) };
}
function Jp(n, t) {
  const e = yn(n, t), i = (e.x - 0.5) * n.width, s = (e.y - 0.5) * n.height;
  if (Math.abs(i) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const o = i !== 0 ? n.width / 2 / Math.abs(i) : 1 / 0, r = s !== 0 ? n.height / 2 / Math.abs(s) : 1 / 0, a = Math.min(o, r);
  return He({ x: 0.5 + i * a / n.width, y: 0.5 + s * a / n.height });
}
function $h(n) {
  const t = { ...n };
  return t.showParentArrow = n.showChildArrow !== !1, t.showChildArrow = !!n.showParentArrow, t.sourceAnchor = n.targetAnchor ?? null, t.targetAnchor = null, t;
}
function xr(n, t) {
  try {
    const [e, i] = kn(n, t[0], t[1]), s = n.bbox();
    return !s || !s.width || !s.height ? null : Vi((e - s.x) / s.width, (i - s.y) / s.height);
  } catch {
    return null;
  }
}
function bn(n, t) {
  const e = t ? n.source : n.target;
  return e && e._isPhantomRect ? "free" : (t ? n.sourceAnchor : n.targetAnchor) ? "pinned" : "follow";
}
function Fe(n, t, e) {
  const i = t && t.glyph;
  if (!i) return;
  if (t.glyphState !== e) {
    i.clear();
    const r = n.handleStroke, a = (c, l) => {
      c().fill("none").stroke({ color: "#ffffff", width: l + 3, linejoin: "round" }), c().fill("none").stroke({ color: r, width: l, linejoin: "round" });
    };
    e === "pinned" ? i.rect(10, 10).center(0, 0).fill(r).stroke({ color: "#ffffff", width: 1.5 }) : a(e === "free" ? () => i.polygon("0,-8 8,0 0,8 -8,0") : () => i.circle(13).center(0, 0), 2.5), t.glyphState = e, i.attr("data-state", e);
  }
  const [s, o] = t.position || [0, 0];
  i.attr("transform", `translate(${s},${o})`);
}
function Uh(n, t) {
  return n && typeof n[t] == "function";
}
function Ds(n, t, e) {
  if (!n.showHandles) return null;
  const i = n.handleContainer || n.container, s = t ? "source" : "target", o = i.group().addClass("connector-handle-glyph").attr({ "data-end": s, "pointer-events": "none", "aria-hidden": "true" }), r = i.circle(n.handleHitRadius * 2).attr({
    cx: e[0],
    cy: e[1],
    fill: "#ffffff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }).addClass("connector-handle").addClass(t ? "connector-handle-source" : "connector-handle-target");
  try {
    r.node.style.cursor = "grab", r.node.style.touchAction = "none";
  } catch {
    r.node.setAttribute("style", "cursor: grab; touch-action: none");
  }
  const a = {
    element: r,
    glyph: o,
    glyphState: null,
    isSource: t,
    position: e,
    isDetached: !1,
    originalTarget: t ? n.source : n.target
  };
  return Fe(n, a, bn(n, t)), Yh(n, a), a;
}
function Is(n) {
  if (n) {
    try {
      n.element && n.element.remove();
    } catch {
    }
    try {
      n.glyph && n.glyph.remove();
    } catch {
    }
  }
}
function Yh(n, t) {
  let e = null, i = !1;
  if (!Uh(t.element, "draggable")) {
    console.warn(
      "svg.draggable.js plugin not available for connector handles. Install @svgdotjs/svg.draggable.js for proper drag functionality."
    );
    return;
  }
  t.element.draggable(), t.element.on("beforedrag", function(s) {
    t.element.cx(), t.element.cy();
    try {
      t.element.node.style.cursor = "grabbing";
    } catch {
      t.element.node.setAttribute("style", "cursor: grabbing");
    }
    t.element.front(), i = !1;
  }).on("dragmove", function(s) {
    i || (i = !0, Xh(n, t));
    const o = [t.element.cx(), t.element.cy()];
    t.position = o;
    const r = s.detail.event;
    e = Zh(n, r, t), Vh(e), Wh(n, t, o, e);
    let a = "free";
    e && (a = xr(e, o) ? "pinned" : "follow"), Fe(n, t, a);
  }).on("dragend", function(s) {
    try {
      t.element.node.style.cursor = "grab";
    } catch {
      t.element.node.setAttribute("style", "cursor: grab");
    }
    if (n.debugMode && _r(n.container), !i) {
      e = null, typeof n.onLineClick == "function" && n.onLineClick();
      return;
    }
    if (i = !1, e)
      zs(n, t, e), Cr();
    else {
      const o = [t.element.cx(), t.element.cy()], r = Kh(n, o);
      t.isSource ? n._sourcePhantomRect = r : n._targetPhantomRect = r, zs(n, t, r);
    }
    e = null;
  });
}
function Xh(n, t) {
  t.isDetached = !0, t.originalTarget || (t.originalTarget = t.isSource ? n.source : n.target), t.originalType || (t.originalType = n.type);
  const e = t.isSource ? n.source : n.target;
  e && e._isPhantomRect && (e.remove(), t.isSource ? n._sourcePhantomRect = null : n._targetPhantomRect = null), t.isSource ? n.source = null : n.target = null;
}
function Wh(n, t, e, i) {
  const s = t.originalType || n.type;
  let o = null, r = null;
  i && typeof i.bbox == "function" && !i._isPhantomRect && !(i.hasClass && i.hasClass("connector-handle")) && (r = xr(i, e), o = i);
  const a = {
    bbox: function() {
      return {
        x: e[0] - 5,
        y: e[1] - 5,
        width: 10,
        height: 10,
        cx: e[0],
        cy: e[1]
      };
    },
    node: {
      getCTM: function() {
        return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
      }
    }
  }, c = n.source, l = n.target, h = n.type, d = n.sourceAnchor, u = n.targetAnchor;
  try {
    n.type = s, t.isSource ? (o ? (n.source = o, n.sourceAnchor = r) : (n.source = a, n.sourceAnchor = null), n.target || (n.target = {
      bbox: function() {
        return {
          x: e[0] + 45,
          y: e[1] - 5,
          width: 10,
          height: 10,
          cx: e[0] + 50,
          cy: e[1]
        };
      },
      node: {
        getCTM: function() {
          return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        }
      }
    })) : (o ? (n.target = o, n.targetAnchor = r) : (n.target = a, n.targetAnchor = null), n.source || (n.source = {
      bbox: function() {
        return {
          x: e[0] - 55,
          y: e[1] - 5,
          width: 10,
          height: 10,
          cx: e[0] - 50,
          cy: e[1]
        };
      },
      node: {
        getCTM: function() {
          return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        }
      }
    }));
    const f = Zi(n);
    n.connector.plot(f), n.hitArea.plot(f);
  } finally {
    n.source = c, n.target = l, n.type = h, n.sourceAnchor = d, n.targetAnchor = u;
  }
}
const qh = 10;
function Ls(n, t, e = !1, i = 0) {
  try {
    const s = n.node.getCTM(), o = n.bbox();
    e && n.type;
    const r = s.a * s.d - s.b * s.c;
    if (Math.abs(r) < 1e-10)
      return t[0] >= o.x && t[0] <= o.x + o.width && t[1] >= o.y && t[1] <= o.y + o.height;
    const a = s.d / r, c = -s.b / r, l = -s.c / r, h = s.a / r, d = (s.c * s.f - s.d * s.e) / r, u = (s.b * s.e - s.a * s.f) / r, f = a * t[0] + l * t[1] + d, p = c * t[0] + h * t[1] + u, m = i ? i / Math.sqrt(Math.abs(r) || 1) : 0;
    let g = !1;
    if (n.type === "circle") {
      const y = parseFloat(n.attr("cx")) || o.cx, b = parseFloat(n.attr("cy")) || o.cy, w = parseFloat(n.attr("r")) || 0, v = f - y, x = p - b;
      g = v * v + x * x <= (w + m) * (w + m), e && Math.sqrt(v * v + x * x);
    } else if (n.type === "ellipse") {
      const y = parseFloat(n.attr("cx")) || o.cx, b = parseFloat(n.attr("cy")) || o.cy, w = parseFloat(n.attr("rx")) || 0, v = parseFloat(n.attr("ry")) || 0, x = f - y, _ = p - b;
      g = x * x / ((w + m) * (w + m)) + _ * _ / ((v + m) * (v + m)) <= 1;
    } else
      g = f >= o.x - m && f <= o.x + o.width + m && p >= o.y - m && p <= o.y + o.height + m, e && (o.x, o.y, o.width, o.height);
    return g;
  } catch (s) {
    const o = n.bbox();
    return t[0] >= o.x && t[0] <= o.x + o.width && t[1] >= o.y && t[1] <= o.y + o.height;
  }
}
function jh(n, t) {
  try {
    const e = n.bbox(), i = n.node.getCTM(), s = t.group().addClass("debug-hit-zone"), o = s.rect(e.width, e.height).attr({
      x: e.x,
      y: e.y,
      fill: "none",
      stroke: "#ffcccc",
      "stroke-width": 1,
      "stroke-dasharray": "2,2"
    });
    if (i) {
      const h = [
        [e.x, e.y],
        [e.x + e.width, e.y],
        [e.x + e.width, e.y + e.height],
        [e.x, e.y + e.height]
      ].map((d) => [
        i.a * d[0] + i.c * d[1] + i.e,
        i.b * d[0] + i.d * d[1] + i.f
      ]).map(
        (d, u) => (u === 0 ? "M" : "L") + d[0] + "," + d[1]
      ).join(" ") + " Z";
      s.path(h).attr({
        fill: "rgba(255, 0, 0, 0.1)",
        stroke: "#ff0000",
        "stroke-width": 2,
        "stroke-dasharray": "5,3"
      });
    }
    let r, a;
    try {
      r = i.a * e.cx + i.c * e.cy + i.e, a = i.b * e.cx + i.d * e.cy + i.f;
    } catch {
      r = e.cx, a = e.cy;
    }
    return s.circle(4).attr({
      cx: r,
      cy: a,
      fill: "#ff0000"
    }), s;
  } catch (e) {
    return console.warn("Error creating hit zone visualization:", e), null;
  }
}
function _r(n) {
  try {
    n.find(".debug-hit-zone").forEach((e) => e.remove());
  } catch (t) {
    console.warn("Error clearing hit zone visualizations:", t);
  }
}
function Zh(n, t, e) {
  const i = n.debugMode || !1;
  i && _r(n.container);
  function s(p) {
    const m = [];
    function g(y) {
      o(y) && m.push(y), y.children && typeof y.children == "function" && y.children().forEach(g);
    }
    return g(p), m;
  }
  function o(p) {
    if (!["circle", "rect", "ellipse", "polygon", "path"].includes(p.type) || p.attr("connectortype") || p.hasClass && p.hasClass("connector-handle") || p._isPhantomRect || p.hasClass && p.hasClass("debug-hit-zone"))
      return !1;
    if (p.hasClass) {
      const _ = p.node.classList;
      if (_ && (_.contains("svg_select_boundingRect") || _.contains("svg_select_points") || _.contains("svg_select_selector") || _.contains("svg_resize_rotationPoint") || _.contains("svg_resize_handle") || _.contains("svg_resize_point") || _.contains("svg_draggable_handle") || _.contains("plugin-ui") || _.contains("ui-element")))
        return !1;
    }
    const g = p.bbox();
    if (g.width < 10 || g.height < 10)
      return !1;
    try {
      const A = window.getComputedStyle(p.node).cursor;
      if (A === "nw-resize" || A === "ne-resize" || A === "sw-resize" || A === "se-resize" || A === "ew-resize" || A === "ns-resize" || A === "crosshair")
        return !1;
    } catch {
    }
    const y = p.node.dataset;
    if (y && (y.svgjs || y.plugin || y.handle || y.ui))
      return !1;
    let b = p.parent();
    for (; b && b.type !== "svg"; ) {
      if (b.hasClass) {
        const A = b.node.classList;
        if (A && (A.contains("svg_select_group") || A.contains("svg_resize_group") || A.contains("plugin-ui-group")))
          return !1;
      }
      const _ = b.attr("id");
      if (_ && (_.includes("_select_") || _.includes("_resize_") || _.includes("plugin")))
        return !1;
      b = b.parent();
    }
    const w = p.attr("id");
    if (w && (w.includes("_select_") || w.includes("_resize_") || w.includes("_handle_") || w.includes("_rotation_") || w.includes("plugin") || w.startsWith("svg_")))
      return !1;
    const v = p.attr("fill"), x = p.attr("stroke");
    return !(!v && !x || (v === "transparent" || v === "none") && (!x || x === "none" || x === "transparent"));
  }
  const r = n.container.root(), a = r.node.getBoundingClientRect(), l = t && t.changedTouches && t.changedTouches[0] || t && t.touches && t.touches[0] || t;
  if (!l || !Number.isFinite(l.clientX) || !Number.isFinite(l.clientY)) return null;
  const h = l.clientX - a.left, d = l.clientY - a.top, u = s(r);
  i && (u.length, u.forEach((p, m) => {
    `${m}`, p.type, p.attr("id"), p.node.classList && Array.from(p.node.classList), p.attr("fill"), p.attr("stroke"), p.bbox(), tn(n, p, e);
  }), u.forEach((p) => {
    tn(n, p, e) && jh(p, n.container);
  }));
  const f = [];
  return u.forEach(function(p) {
    if (tn(n, p, e))
      try {
        if (Ls(p, [h, d], i)) {
          let g, y;
          try {
            const w = p.bbox(), v = p.node.getCTM();
            g = v.a * w.cx + v.c * w.cy + v.e, y = v.b * w.cx + v.d * w.cy + v.f;
          } catch {
            const v = p.bbox();
            g = v.cx, y = v.cy;
          }
          const b = Math.sqrt(
            Math.pow(h - g, 2) + Math.pow(d - y, 2)
          );
          i && p.type, f.push({ element: p, distance: b });
        }
      } catch (m) {
        console.warn("Error checking element for drop target:", m);
      }
  }), f.length === 0 && u.forEach(function(p) {
    if (tn(n, p, e))
      try {
        if (!Ls(p, [h, d], !1, qh)) return;
        const m = p.bbox(), g = p.node.getCTM(), y = g.a * m.cx + g.c * m.cy + g.e, b = g.b * m.cx + g.d * m.cy + g.f;
        f.push({ element: p, distance: Math.hypot(h - y, d - b) });
      } catch {
      }
  }), f.length > 0 ? (f.sort(function(p, m) {
    return p.distance - m.distance;
  }), i && f[0], f[0].element) : null;
}
function tn(n, t, e) {
  try {
    let s = t.node;
    for (; s && s.getAttribute && !s.getAttribute("data-node-id"); )
      s = s.parentNode;
    if (!(s && s.getAttribute && s.getAttribute("data-node-id")) || s.getAttribute("data-no-connect")) return !1;
  } catch {
    return !1;
  }
  if (t.attr("connectortype") || t.hasClass && t.hasClass("connector-handle") || t._isPhantomRect) return !1;
  const i = e.isSource ? n.target : n.source;
  return t !== i;
}
function zs(n, t, e) {
  let i = null;
  try {
    i = { x: t.element.cx(), y: t.element.cy() };
  } catch {
  }
  const s = t.isSource ? n.source : n.target;
  if (s && s._isPhantomRect && (s.remove(), t.isSource ? n._sourcePhantomRect = null : n._targetPhantomRect = null), t.isSource ? n.source = e : n.target = e, t.isDetached = !1, !s || s !== e) {
    let o;
    t.isSource ? o = function(c) {
      n.update();
    } : o = function(c) {
      n.update();
    };
    const r = t.isSource ? "_sourceUpdateFunction" : "_targetUpdateFunction", a = n[r];
    if (a && s && (s.off("dragmove", a), s.off("beforedrag", a), s.off("dragstart", a), s.off("dragend", a), s.off("resize", a), s.off("rotate", a), s.off("transform", a)), t.isSource) {
      if (s && s.cons) {
        const c = s.cons.indexOf(n);
        c > -1 && s.cons.splice(c, 1);
      }
      e.cons = e.cons || [], e.cons.indexOf(n) === -1 && e.cons.push(n);
    } else {
      if (s && s.targetCons) {
        const c = s.targetCons.indexOf(n);
        c > -1 && s.targetCons.splice(c, 1);
      }
      e.targetCons = e.targetCons || [], e.targetCons.indexOf(n) === -1 && e.targetCons.push(n);
    }
    n[r] = o, e.on("dragmove", o), e.on("beforedrag", o), e.on("dragstart", o), e.on("dragend", o), e.on("resize", o), e.on("rotate", o), e.on("transform", o);
  }
  if (n.update(), n.source && n.target) {
    const o = Zi(n);
    if (o && o.length >= 2) {
      let r;
      if (t.isSource)
        r = [o[0][1], o[0][2]];
      else {
        const a = o[o.length - 1];
        r = [
          a[a.length - 2],
          a[a.length - 1]
        ];
      }
      t.position = r, t.element.center(r[0], r[1]);
    }
  }
  if (Fe(n, t, bn(n, t.isSource)), typeof n.onEndpointChange == "function") {
    const o = !!e._isPhantomRect;
    let r = null;
    if (!o)
      try {
        let c = e.node || null;
        for (; c && c.getAttribute && !c.getAttribute("data-node-id"); )
          c = c.parentNode;
        r = c && c.getAttribute && c.getAttribute("data-node-id") || null;
      } catch {
      }
    let a = i;
    if (!a)
      try {
        a = { x: e.cx(), y: e.cy() };
      } catch {
      }
    n.onEndpointChange({
      which: t.isSource ? "source" : "target",
      targetNodeId: r,
      isPhantom: o,
      point: a
    });
  }
}
let ht = null;
function Vh(n) {
  if (n !== ht)
    if (Cr(), n) {
      ht = n, n._originalStroke = n.attr("stroke"), n._originalStrokeWidth = n.attr("stroke-width"), n._originalStrokeDasharray = n.attr("stroke-dasharray"), n._originalStrokeOpacity = n.attr("stroke-opacity"), n.attr({
        stroke: "#007cff",
        // Professional blue
        "stroke-width": 3,
        // Clean consistent width
        "stroke-dasharray": "8,4",
        // Longer dashes for cleaner look
        "stroke-opacity": 0.8
        // Slightly transparent
      });
      try {
        const t = n.node.style;
        if (t.strokeDashoffset = "0", t.animation = "connector-dash-flow 1.5s linear infinite", !document.getElementById("connector-highlight-styles")) {
          const e = document.createElement("style");
          e.id = "connector-highlight-styles", e.textContent = `
          @keyframes connector-dash-flow {
            0% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 24; }
          }
        `, document.head.appendChild(e);
        }
      } catch (t) {
        console.warn("Could not apply highlight animation:", t);
      }
    } else
      ht = null;
}
function Cr() {
  if (ht && ht._originalStroke !== void 0) {
    ht.attr({
      stroke: ht._originalStroke,
      "stroke-width": ht._originalStrokeWidth,
      "stroke-dasharray": ht._originalStrokeDasharray,
      "stroke-opacity": ht._originalStrokeOpacity
    });
    try {
      const n = ht.node.style;
      n.animation = "", n.strokeDashoffset = "";
    } catch {
    }
    delete ht._originalStroke, delete ht._originalStrokeWidth, delete ht._originalStrokeDasharray, delete ht._originalStrokeOpacity;
  }
  ht = null;
}
function Gs(n, t) {
  if (!n.showHandles || !t || t.length < 2) {
    n.sourceHandle && (Is(n.sourceHandle), n.sourceHandle = null), n.targetHandle && (Is(n.targetHandle), n.targetHandle = null);
    return;
  }
  const e = [t[0][1], t[0][2]], i = t[t.length - 1], s = [i[i.length - 2], i[i.length - 1]];
  n.sourceHandle ? (n.sourceHandle.element.attr({
    cx: e[0],
    cy: e[1]
  }), n.sourceHandle.position = e) : n.sourceHandle = Ds(n, !0, e), Fe(n, n.sourceHandle, bn(n, !0)), n.targetHandle ? (n.targetHandle.element.attr({
    cx: s[0],
    cy: s[1]
  }), n.targetHandle.position = s) : n.targetHandle = Ds(n, !1, s), Fe(n, n.targetHandle, bn(n, !1));
}
function Kh(n, t) {
  const e = n.container.rect(20, 20).attr({
    x: t[0] - 10,
    y: t[1] - 10,
    fill: "transparent",
    stroke: "none",
    "pointer-events": "none"
  }).addClass("connector-phantom-rect");
  return e._isPhantomRect = !0, e;
}
function xt(n, t) {
  return n && typeof n[t] == "function";
}
function Sr(n, t) {
  t.current && t.current !== n && Ki(t.current), t.current = n, n.isSelected = !0, n.showHandles = !0, n.update();
}
function Ki(n) {
  n.isSelected = !1, n.showHandles = !1, n.update();
}
function Qh(n, t) {
  n.isSelected ? (Ki(n), t.current === n && (t.current = null)) : Sr(n, t);
}
function Jh(n, t) {
  let e = null;
  const i = 5;
  function s(r) {
    e = { x: r.clientX, y: r.clientY };
  }
  function o(r) {
    if (!e) return;
    const a = r.clientX - e.x, c = r.clientY - e.y;
    Math.sqrt(a * a + c * c) < i && typeof n.onLineClick == "function" && n.onLineClick(r), e = null;
  }
  n.hitArea.on("mousedown", s), n.hitArea.on("mouseup", o), n.connector.on("mousedown", s), n.connector.on("mouseup", o);
}
function td(n, t, e) {
  n[t + "Attach"] = e, n.update();
}
function ed(n, t) {
  return n.showHandles = t, n.update(), n;
}
function nd(n) {
  return {
    sourceHandle: n.sourceHandle,
    targetHandle: n.targetHandle
  };
}
function id(n, t) {
  return n.clickAreaWidth = Math.max(6, t || 12), n.hitArea.attr("stroke-width", n.clickAreaWidth), n;
}
function sd(n, t) {
  t && (n.connector.remove(), t == "default" ? (n.connector = n.container.path().attr("connectortype", "default").fill("none").stroke("#000000").attr("stroke-width", 2), n.connector.stroke(n.color).attr("stroke-width", n.strokeWidth)) : n.connector = t, n.update());
}
function od(n, t) {
  ["straight", "curved", "orthogonal"].indexOf(t) != -1 && n.type != t && (n.type = t, n.update());
}
function Ar(n, t) {
  return n.debugMode = t, n.hitArea.attr({
    stroke: n.debugMode ? "#ff0000" : "#000000",
    "stroke-opacity": n.debugMode ? 0.5 : 0.01
  }), n;
}
function rd(n) {
  return Ar(n, !n.debugMode);
}
function Mr(n, t) {
  return t = t || {}, xt(n.source, "select") ? n.source.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), xt(n.target, "select") ? n.target.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), n;
}
function Er(n, t) {
  return xt(n.source, "draggable") ? n.source.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), xt(n.target, "draggable") ? n.target.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), n;
}
function Tr(n, t) {
  return t = t || {}, xt(n.source, "resize") ? n.source.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), xt(n.target, "resize") ? n.target.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), n;
}
function ad(n, t, e, i, s) {
  return t = t || {}, i = i || {}, xt(n.source, "draggable") && xt(n.target, "draggable"), xt(n.source, "select") && xt(n.target, "select"), xt(n.source, "resize") && xt(n.target, "resize"), Er(n), Mr(n, t), Tr(n, i), n;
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
let Zt = null, Fn = null;
const en = { current: null };
function cd(n, t) {
  const e = {};
  t === void 0 && (t = n, n = {}), Zt = n.container || this.parent() || Zt;
  const i = this;
  if (Fn = n.markers || this.parent() || Fn, e.container = Zt, e.source = i, e.target = t, e.type = n.type || "straight", e.strokeWidth = n.strokeWidth || 2, e.color = n.color || "#000000", e.clickAreaWidth = n.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = n.debugMode || !1, n.connector) {
    const a = ji.find(
      "#" + n.connector.node.getAttribute("href").slice(1)
    )[0];
    if (a && a.type == "path") {
      e.connector = n.connector;
      const c = a.array();
      if (!(c[1] && c[1][0] == "M") || !(c[2] && c[2][0] == "M")) {
        const l = a.bbox();
        c.splice(
          0,
          0,
          ["M", l.x + l.width / 2, l.y],
          ["M", l.x + l.width / 2, l.y + l.height]
        ), a.plot(c);
      }
      e.connector.target = a;
    }
  }
  e.connector || (e.connector = Zt.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth)), e.hitArea = Zt.path().attr({
    connectortype: "hitarea",
    fill: "none",
    stroke: e.debugMode ? "#ff0000" : "#000000",
    "stroke-width": e.clickAreaWidth,
    "stroke-opacity": e.debugMode ? 0.5 : 0.01,
    // Visible in debug mode, nearly invisible otherwise
    "pointer-events": "stroke"
  });
  try {
    e.connector.node.style.cursor = "pointer", e.hitArea.node.style.cursor = "pointer";
  } catch {
    e.connector.node.setAttribute("style", "cursor: pointer"), e.hitArea.node.setAttribute("style", "cursor: pointer");
  }
  e.hitArea.back(), e.sourceAttach = n.sourceAttach || "perifery", e.targetAttach = n.targetAttach || "perifery", e.sourceAnchor = n.sourceAnchor || null, e.targetAnchor = n.targetAnchor || null, e.curveRadius = n.curveRadius || 20, e.obstacles = typeof n.obstacles == "function" ? n.obstacles : null, e.lineCurviness = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, e.lineCurveType = n.lineCurveType || "cubic", e.markerSourceType = n.markerSource || "null", e.markerTargetType = n.markerTarget || n.marker || "default", e.showHandles = n.showHandles || !1, e.handleRadius = n.handleRadius || 6, e.handleHitRadius = n.handleHitRadius || 14, e.handleContainer = n.handleContainer || n.markers || null, e.handleStrokeWidth = n.handleStrokeWidth || 2, e.handleStroke = n.handleStroke || "#1f6feb", e.handleFill = n.handleFill || "none", e.isSelected = !1, e.computeConnectorCoordinates = function(a) {
    return Zi(a || e);
  }, i.cons = i.cons || [], i.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e), e.update = function() {
    if (e.connector.attr("connectortype") == "default") {
      const a = e.computeConnectorCoordinates(e);
      let c = !0;
      for (let l = 0; l < a.length; l++)
        for (let h = 1; h < a[l].length; h++)
          (isNaN(a[l][h]) || !isFinite(a[l][h])) && (console.error(
            "Invalid coordinate in path data:",
            a[l][h],
            "at",
            [l, h]
          ), c = !1);
      c ? (e.connector.plot(a), e.hitArea.plot(a), Gs(e, a), e.positionLabel && e.positionLabel()) : console.error("Skipping plot due to invalid path data");
    }
  }, gn(e, e.markerSourceType, e.markerTargetType, Fn), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(a, c, l) {
    return gn(e, a, c, l);
  }, e.setMarkerSettings = function(a, c) {
    return Gh(e, a, c);
  }, e.positionLabel = function() {
    if (!(!e.label || !e.connector || !e.connector.node))
      try {
        const a = e.connector.node.getTotalLength();
        if (!a || !isFinite(a)) return;
        const c = typeof e.labelAt == "number" && isFinite(e.labelAt) ? Math.min(0.95, Math.max(0.05, e.labelAt)) : 0.5, l = e.connector.node.getPointAtLength(a * c);
        if (e.label.center(l.x, l.y), e.labelBg) {
          const h = e.label.bbox();
          e.labelBg.size(h.width + 10, h.height + 4).center(l.x, l.y);
        }
      } catch {
      }
  }, e.setLabel = function(a) {
    if (e.labelText = a == null ? "" : String(a), !e.labelText) {
      e.label && (e.label.remove(), e.label = null), e.labelBg && (e.labelBg.remove(), e.labelBg = null);
      return;
    }
    e.label ? e.label.text(e.labelText) : (e.labelBg = Zt.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = Zt.text(e.labelText).attr({
      "font-size": 13,
      "font-family": "Arial, sans-serif",
      fill: "#333333",
      "text-anchor": "middle",
      "pointer-events": "none"
    })), e.positionLabel();
  }, e.setStrokeWidth = function(a) {
    return Bh(e, a);
  }, e.setConnectorColor = function(a) {
    return Os(e, a), e;
  }, e.remove = function() {
    const a = (c) => {
      try {
        c && c.remove && c.remove();
      } catch {
      }
    };
    return a(e.connector), a(e.hitArea), a(e.sourceHandle && e.sourceHandle.element), a(e.sourceHandle && e.sourceHandle.glyph), a(e.targetHandle && e.targetHandle.element), a(e.targetHandle && e.targetHandle.glyph), a(e.markerSource && e.markerSource.element), a(e.markerTarget && e.markerTarget.element), e.markerSource = null, e.markerTarget = null, a(e._sourcePhantomRect), a(e._targetPhantomRect), a(e.label), a(e.labelBg), e;
  }, e.getCurrentAnchor = function(a) {
    const c = a === "source" ? e.source : e.target, l = a === "source" ? e.target : e.source;
    if (!c || !c.bbox || !l) return { x: 0.5, y: 0.5 };
    try {
      const h = Be(l), d = ke(c, h), u = kn(c, d[0], d[1]), f = c.bbox();
      return !f.width || !f.height ? { x: 0.5, y: 0.5 } : {
        x: (u[0] - f.x) / f.width,
        y: (u[1] - f.y) / f.height
      };
    } catch {
      return { x: 0.5, y: 0.5 };
    }
  }, e.setAttachmentAnchor = function(a, c) {
    return a === "source" ? e.sourceAnchor = c || null : a === "target" && (e.targetAnchor = c || null), e.update(), e;
  }, e.updateHandles = function(a) {
    Gs(e, a);
  }, e.selectConnector = function() {
    Sr(e, en);
  }, e.deselectConnector = function() {
    Ki(e), en.current === e && (en.current = null);
  }, e.toggleSelection = function() {
    Qh(e, en);
  }, e.setConnectorAttachment = function(a, c) {
    td(e, a, c);
  }, e.setHandleVisibility = function(a) {
    return ed(e, a);
  }, e.getHandles = function() {
    return nd(e);
  }, e.setClickAreaWidth = function(a) {
    return id(e, a);
  }, e.setConnector = function(a) {
    sd(e, a);
  }, e.setType = function(a) {
    od(e, a);
  }, e.setDebugMode = function(a) {
    return Ar(e, a);
  }, e.toggleDebugMode = function() {
    return rd(e);
  }, e.makeSelectable = function(a) {
    return Mr(e, a);
  }, e.makeDraggable = function(a) {
    return Er(e);
  }, e.makeResizable = function(a) {
    return Tr(e, a);
  }, e.makeInteractive = function(a, c, l) {
    return ad(e, a, c, l);
  }, Jh(e), e.update();
  function s(a) {
    e.update();
  }
  function o(a) {
    e.update();
  }
  function r(a) {
    e.update();
  }
  return e._sourceUpdateFunction = o, e._targetUpdateFunction = r, i.on("dragmove", o), t.on("dragmove", r), i.on("beforedrag", o), i.on("dragstart", o), i.on("dragend", o), t.on("beforedrag", r), t.on("dragstart", r), t.on("dragend", r), i.on("resize", o), t.on("resize", r), i.on("rotate", o), t.on("rotate", r), i.on("transform", o), t.on("transform", r), e.updateConnector = s, Os(e, e.color), e;
}
L(gt, {
  connectable: cd,
  /**
   * makeConnectableAndInteractive
   * Creates a connection to target and makes both elements interactive
   *
   * @param {Object} connectOptions Options for the connectable plugin
   * @param {SVGElement} target The target element to connect to
   * @param {Object} selectOptions Options for the select plugin
   * @param {Object} dragOptions Options for the draggable plugin
   * @return {Connectable} The connectable instance.
   */
  makeConnectableAndInteractive: function(n, t, e, i) {
    const s = this.connectable(n, t);
    return s.makeInteractive(e, i), s;
  }
});
const Qi = 28, wn = 44, Rn = 20, Re = 15, ld = 4, hd = 24, dd = 48, ud = 20, fd = 32, pd = 15, _i = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5", $n = "#2d6cdf", Bs = "#1f56b8", Hs = "#c7ccd4", md = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${_i}" stroke="#fff" stroke-width="5"/><path d="${_i}" stroke="#1b1f1d" stroke-width="2"/></svg>`, Ji = `url("data:image/svg+xml,${encodeURIComponent(md)}") 12 12, grab`;
function de(n) {
  let t = n % 360;
  return t <= -180 && (t += 360), t > 180 && (t -= 360), t === 0 ? 0 : t;
}
function gd(n, t, e, i, s = {}) {
  const o = Math.atan2(e.y - t.y, e.x - t.x), r = Math.atan2(i.y - t.y, i.x - t.x);
  return ts(n + (r - o) * 180 / Math.PI, s);
}
function ts(n, t = {}) {
  let e = n;
  if (t.shift)
    e = Math.round(e / Re) * Re;
  else {
    const i = Math.round(e / 90) * 90;
    e = t.coarse && Math.abs(e - i) <= ld ? i : Math.round(e);
  }
  return de(e);
}
function kr(n, t, e = Rn, i = "right") {
  const s = n?.[0], o = n?.[2], r = n?.[4];
  if (!s || !o || !r) return null;
  const a = t > 0 && Number.isFinite(t) ? t : 1, c = (f, p) => {
    const m = f[0] - p[0], g = f[1] - p[1], y = Math.hypot(m, g);
    return y > 1e-9 ? [m / y, g / y] : [0, 0];
  };
  let l = c(o, s), h = c(o, r);
  !l[0] && !l[1] && (l = [1, 0]), !h[0] && !h[1] && (h = [-l[1], l[0]]);
  const d = e / a, u = i === "left" ? [s[0] + (h[0] - l[0]) * d, s[1] + (h[1] - l[1]) * d] : [o[0] + (l[0] + h[0]) * d, o[1] + (l[1] + h[1]) * d];
  return Number.isFinite(u[0]) && Number.isFinite(u[1]) ? u : null;
}
function yd(n, t) {
  const e = n("right");
  return e >= t ? "right" : n("left") > e ? "left" : "right";
}
function bd(n, t) {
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
function wd(n, t = !1) {
  const e = Number.isFinite(n) ? n : 1 / 0;
  return e < hd ? { visible: !1, size: 0, hit: 0, offset: 0 } : e < dd && !t ? { visible: !0, size: ud, hit: fd, offset: pd } : { visible: !0, size: Qi, hit: wn, offset: Rn };
}
function vd(n, t) {
  const e = n?.[0], i = n?.[2], s = n?.[4];
  if (!e || !i || !s) return 1 / 0;
  const o = t > 0 && Number.isFinite(t) ? t : 1;
  return Math.min(Math.hypot(i[0] - e[0], i[1] - e[1]), Math.hypot(s[0] - i[0], s[1] - i[1])) * o;
}
function xd() {
  try {
    return typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches;
  } catch {
    return !1;
  }
}
function _d(n) {
  try {
    const t = n?.el?.root?.()?.screenCTM?.(), e = t ? Math.hypot(t.a, t.b) : 1;
    return e > 0 && Number.isFinite(e) ? e : 1;
  } catch {
    return 1;
  }
}
function Rr(n) {
  n.rect(wn, wn).addClass("svg_select_handle_rot_hit").attr({
    fill: "#fff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }), n.circle(Qi).addClass("svg_select_handle_rot_knob").attr({
    fill: "#fff",
    stroke: Hs,
    "stroke-width": 1,
    "pointer-events": "all"
  }), n.path(_i).addClass("svg_select_handle_rot_icon").attr({
    fill: "none",
    stroke: $n,
    "stroke-width": 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "pointer-events": "none"
  });
  const t = n.node;
  t.style.cursor = Ji, t.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))", t.setAttribute("data-rotate-knob", ""), t.setAttribute("aria-label", "Rotate");
  const e = () => {
    const i = t.getAttribute("data-state"), s = t.querySelector("circle"), o = t.querySelector("path");
    s?.setAttribute("fill", i === "active" ? Bs : i === "hover" ? $n : "#fff"), s?.setAttribute("stroke", i ? Bs : Hs), o?.setAttribute("stroke", i ? "#fff" : $n);
  };
  t.__paintKnob = e, t.addEventListener("pointerenter", () => {
    t.getAttribute("data-state") !== "active" && t.setAttribute("data-state", "hover"), e(), n.__relayout?.();
  }), t.addEventListener("pointerleave", () => {
    t.getAttribute("data-state") !== "active" && t.removeAttribute("data-state"), e(), n.__relayout?.();
  });
}
function Nr(n, t, e) {
  Pr(n, e, _d(this));
  const i = () => Nr.call(this, n, t, e);
  n.__relayout = i, n.node.__relayout = i;
}
function Cd(n) {
  n?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
    try {
      t.__relayout?.();
    } catch {
    }
  });
}
function Pr(n, t, e) {
  const i = n.node, s = wd(vd(t, e), xd());
  if (!s.visible) {
    i.setAttribute("display", "none"), i.setAttribute("data-knob-size", "0");
    return;
  }
  i.removeAttribute("display"), i.setAttribute("data-knob-size", String(s.size));
  const o = i.getAttribute("data-state") === "active", r = o && i.getAttribute("data-knob-side") === "left" ? "left" : o ? "right" : Sd(i, t, e, s);
  i.setAttribute("data-knob-side", r);
  const a = kr(t, e, s.offset, r);
  if (!a) return;
  const [c, l] = a, h = i.getAttribute("data-state") ? 1.1 : 1, d = n.findOne?.("rect"), u = n.findOne?.("circle"), f = n.findOne?.("path"), p = s.hit / e;
  d?.attr({ x: c - p / 2, y: l - p / 2, width: p, height: p, rx: p / 2, ry: p / 2 }), u?.attr({ cx: c, cy: l, r: s.size * h / 2 / e, "stroke-width": 1 / e });
  const m = s.size * 4 / 7 * h / 24 / e;
  f?.attr({ transform: `translate(${c - 12 * m} ${l - 12 * m}) scale(${m})` });
}
function Sd(n, t, e, i) {
  try {
    const s = n.getScreenCTM?.();
    let o = n.ownerSVGElement;
    for (; o?.ownerSVGElement; ) o = o.ownerSVGElement;
    if (!s || !o) return "right";
    const r = i.size / 2, a = (c) => {
      const l = kr(t, e, i.offset, c);
      if (!l) return [];
      const h = s.a * l[0] + s.c * l[1] + s.e, d = s.b * l[0] + s.d * l[1] + s.f;
      return [{ x: h, y: d }, { x: h - r, y: d }, { x: h + r, y: d }, { x: h, y: d - r }, { x: h, y: d + r }];
    };
    return yd((c) => bd(a(c), o), 5);
  } catch {
    return "right";
  }
}
class Or {
  constructor() {
    this.el = null;
  }
  /**
   * @param coarse - a finger: the pill goes above the touch point, where the hand
   *                 does not cover it (a mouse: below and to the right)
   */
  show(t, e, i, s = !1) {
    if (typeof document > "u") return;
    if (!this.el) {
      const d = document.createElement("div");
      d.className = "slatebox-rotate-readout", d.setAttribute("aria-hidden", "true"), d.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:3px 8px;border-radius:999px;background:#1b1f1d;color:#fff;font:600 12px/16px system-ui,-apple-system,'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 6px rgba(0,0,0,.3);white-space:nowrap", document.body.appendChild(d), this.el = d;
    }
    this.el.textContent = `${Math.round(t)}°`;
    const o = this.el.offsetWidth || 40, r = this.el.offsetHeight || 22, a = window.innerWidth || 0, c = window.innerHeight || 0, l = Math.max(4, Math.min(s ? e - o / 2 : e + 24, a - o - 4)), h = Math.max(4, Math.min(s ? i - 56 - r : i + 24, c - r - 4));
    this.el.style.transform = `translate(${Math.round(l)}px, ${Math.round(h)}px)`;
  }
  hide() {
    this.el?.remove(), this.el = null;
  }
}
function Ci(n) {
  const e = n?.touches?.[0] ?? n?.changedTouches?.[0] ?? n, i = e?.clientX, s = e?.clientY;
  return Number.isFinite(i) && Number.isFinite(s) ? { x: i, y: s } : null;
}
function Ad(n, t, e) {
  const i = n, s = [i[0] - t[0], i[1] - t[1]], o = [i[0] - e[0], i[1] - e[1]], r = Math.sqrt(s[0] * s[0] + s[1] * s[1]) || 1, a = Math.sqrt(o[0] * o[0] + o[1] * o[1]) || 1, c = [s[0] / r, s[1] / r], l = [o[0] / a, o[1] / a], h = [i[0] - 10 * c[0], i[1] - 10 * c[1]], d = [i[0] - 10 * l[0], i[1] - 10 * l[1]], u = [h, i, d];
  return u.every(
    (p) => Number.isFinite(p[0]) && Number.isFinite(p[1])
  ) ? u : null;
}
class Md {
  /**
   * Creates resize/rotate handle management for a node.
   *
   * @param node    - The parent Node instance
   * @param options - Resize/rotate configuration
   */
  constructor(t, e = {}) {
    this.isActive = !1, this._interacting = !1, this._didRotate = !1, this._didResize = !1, this._readout = new Or(), this._cancelled = !1, this._keyPending = !1, this.onGestureKey = (i) => {
      if (i.key !== "Escape" || !this._interacting || !this._rot) return;
      i.preventDefault(), i.stopImmediatePropagation();
      const s = this.node, o = this._rot.angle;
      this._cancelled = !0, this._didRotate = this._didResize = !1, s && (s.options.rotate?.rotationAngle ?? 0) !== o && (s.applyInteractionRotation(o), s.finalizeInteraction(), s.slate?.notifyNodeChanged(s)), this.finish(), s?.slate?.announce?.("Rotate cancelled");
    }, this.scheduleFinish = () => {
      this._cancelled && setTimeout(() => this._cancelled = !1, 0), this._interacting && (clearTimeout(this._endTimer), this._endTimer = setTimeout(() => this.finish(), 0));
    }, this.node = t, this.target = t.resizeTarget ?? t.backgroundRect, this.options = {
      resizeEnabled: !0,
      rotateEnabled: !0,
      preserveAspectRatio: !1,
      aroundCenter: !1,
      grid: 0,
      degree: 0,
      ...e
    };
  }
  /** Enable resize and rotate handles on the node. */
  enable() {
    if (this.isActive) return;
    if (this.target = this.node.resizeTarget ?? this.node.backgroundRect, !this.target) {
      console.warn(
        "RESIZE_ROTATE_DEBUG: Cannot enable — target (backgroundRect) not available on",
        this.node?.id
      );
      return;
    }
    const t = this.node.slate, e = t?.governanceOf?.(this.node) ? t.capabilitiesOf(this.node) : null, i = !!this.options.resizeEnabled && e?.canResize !== !1, s = !!this.options.rotateEnabled && e?.canRotate !== !1;
    try {
      const o = this.target;
      typeof o.select == "function" && (o.select({
        rotationPoint: e ? s : this.options.rotateEnabled,
        // svg.select.js' default updateHandle divides by the distance between
        // adjacent handle points; when a transient/degenerate bbox makes points
        // coincide (or the screenCTM collapses), that divide-by-zero plots
        // "NaN" polyline points and floods the console (notably on multi-select
        // via the keyboard). This replicates the default L-bracket exactly but
        // guards the division and never plots non-finite points.
        updateHandle: (r, a, c, l) => {
          const h = l[(c - 1 + l.length) % l.length], d = l[(c + 1) % l.length], u = Ad(a, h, d);
          u && r.plot(u);
        },
        // A screen-sized knob with a rotate icon outside the top-right corner,
        // in place of the plugin's 5-unit dot above top-centre.
        createRot: Rr,
        updateRot: Nr
      }), (e ? s : this.options.rotateEnabled) && this.wireKnobKeyboard()), (e ? i || s : this.options.resizeEnabled) && typeof o.resize == "function" && o.resize({
        preserveAspectRatio: this.options.preserveAspectRatio,
        aroundCenter: this.options.aroundCenter,
        grid: this.options.grid ?? 1,
        degree: this.options.degree ?? 0.1
      }), this.styleSelectionUi(), e && this.hideHandles(!i, !s), this.addEventListeners(), this.isActive = !0;
    } catch (o) {
      console.warn("Failed to enable resize/rotate:", o);
    }
  }
  /**
   * Keep svg.select.js' generated control layer non-obscuring and make the
   * L-shaped polyline handles easier to grab. These inline attributes are
   * intentional because consumers can use the built JS without loading CSS.
   */
  styleSelectionUi() {
    try {
      const t = this.target.node, e = t.ownerSVGElement || t;
      e.querySelectorAll(
        ".svg_select_shape, .svg_select_shape_pointSelect"
      ).forEach((o) => {
        o.classList.contains("svg_select_shape") && (o.setAttribute("stroke", "#4A90E2"), o.setAttribute("stroke-width", "1.5"), o.setAttribute("stroke-dasharray", "5 5"), o.setAttribute("stroke-opacity", "0.55")), o.setAttribute("fill", "none"), o.setAttribute("fill-opacity", "0"), o.setAttribute("pointer-events", "none"), o.style.fill = "none", o.style.fillOpacity = "0", o.style.pointerEvents = "none";
      }), e.querySelectorAll(".svg_select_handle").forEach((o) => {
        o.setAttribute("stroke-width", "6"), o.setAttribute("stroke", "#4A90E2"), o.style.pointerEvents = "all";
      });
    } catch (t) {
      console.warn(
        "RESIZE_ROTATE_DEBUG: Failed to widen handle hit areas:",
        t
      );
    }
  }
  /** The rotate knob's group in the overlay, if drawn. */
  knobElement() {
    try {
      return this.target?.remember?.("_selectHandler")?.selection?.node?.querySelector?.("g.svg_select_handle_rot") ?? null;
    } catch {
      return null;
    }
  }
  /**
   * The knob is a keyboard control too: Tab reaches it, arrows turn the note by 1°
   * (Shift: to the next 15°), Home puts it back to 0°. It handles its own keys so
   * the canvas's arrow-key nudge never sees them.
   */
  wireKnobKeyboard() {
    const t = this.knobElement();
    if (!t) return;
    t.setAttribute("tabindex", "-1"), t.setAttribute("role", "slider"), t.setAttribute("aria-label", "Rotate note"), t.setAttribute("aria-valuemin", "-180"), t.setAttribute("aria-valuemax", "180");
    const e = () => {
      const i = de(this.node?.options.rotate?.rotationAngle ?? 0);
      t.setAttribute("aria-valuenow", String(Math.round(i))), t.setAttribute("aria-valuetext", `${Math.round(i)} degrees`);
    };
    e(), t.addEventListener("focus", () => {
      t.style.outline = "none", t.querySelector("circle")?.setAttribute("stroke", "#1f56b8"), t.querySelector("circle")?.setAttribute("stroke-width", String(2.5 / this.overlayScale()));
    }), t.addEventListener("blur", () => {
      this.commitKeyRotation(), t.__paintKnob?.(), t.querySelector("circle")?.setAttribute("stroke-width", String(1 / this.overlayScale()));
    }), t.addEventListener("keydown", (i) => {
      const s = this.node?.svgGroup?.node;
      if (i.key === "Tab" && !i.shiftKey) {
        s?.focus();
        return;
      }
      if (i.key === "Escape") {
        s?.focus();
        return;
      }
      if (i.key === "Tab") {
        i.preventDefault(), i.stopPropagation();
        const c = this.node?.connectionHandles?.left?.node;
        c?.isConnected && c.getBoundingClientRect().width > 0 ? (c.setAttribute("tabindex", "0"), c.focus()) : s?.focus();
        return;
      }
      const o = this.node?.options.rotate?.rotationAngle ?? 0;
      let r = null;
      const a = i.key === "ArrowRight" || i.key === "ArrowUp" ? 1 : i.key === "ArrowLeft" || i.key === "ArrowDown" ? -1 : 0;
      a ? r = i.shiftKey ? (a > 0 ? Math.floor(o / Re) + 1 : Math.ceil(o / Re) - 1) * Re : Math.round(o) + a : i.key === "Home" && (r = 0), r !== null && (i.preventDefault(), i.stopPropagation(), this.previewKeyRotation(r), e());
    }), t.addEventListener("keyup", (i) => {
      /^Arrow|^Home$/.test(i.key) && this.commitKeyRotation();
    });
  }
  /** Move keyboard focus to the rotate knob, if it is drawn and usable. */
  focusKnob() {
    const t = this.isActive ? this.knobElement() : null;
    return !t || t.style.display === "none" || !(t.getBoundingClientRect().width > 0) ? !1 : (t.focus(), document.activeElement === t);
  }
  /** Turn the note from the keyboard now; save it when the key is released or after a pause. */
  previewKeyRotation(t) {
    const e = this.node;
    e && (e.applyInteractionRotation(de(t)), e.finalizeInteraction(), e.slate?.notifyNodeChanged(e), this._keyPending = !0, clearTimeout(this._keyCommitTimer), this._keyCommitTimer = setTimeout(() => this.commitKeyRotation(), 700));
  }
  /** Save the keyboard's pending turn as one step (broadcast + announce), if there is one. */
  commitKeyRotation() {
    if (clearTimeout(this._keyCommitTimer), !this._keyPending) return;
    this._keyPending = !1;
    const t = this.node;
    t && this.rotateTo(t.options.rotate?.rotationAngle ?? 0);
  }
  /** Turn the note to an absolute angle as one finished step (keyboard). */
  rotateTo(t) {
    const e = this.node;
    if (!e) return;
    const i = de(t);
    e.applyInteractionRotation(i), e.finalizeInteraction();
    const { id: s, options: o, slate: r } = e;
    r?.broadcast?.("onNodeRotated", {
      id: s,
      rotate: o.rotate,
      width: o.width,
      height: o.height,
      x: o.x,
      y: o.y
    }), r?.notifyNodeChanged(e), r?.announce?.(`Rotated to ${Math.round(i)} degrees`);
  }
  overlayScale() {
    try {
      const t = this.target.root().screenCTM(), e = Math.hypot(t.a, t.b);
      return e > 0 && Number.isFinite(e) ? e : 1;
    } catch {
      return 1;
    }
  }
  /** A client point in the canvas's world coordinates (the note's options space). */
  toWorld(t) {
    try {
      const e = this.node.slate?.canvas?.node?.getScreenCTM?.();
      if (!e) return null;
      const i = new DOMPoint(t.x, t.y).matrixTransform(e.inverse());
      return Number.isFinite(i.x) && Number.isFinite(i.y) ? { x: i.x, y: i.y } : null;
    } catch {
      return null;
    }
  }
  /** Keep the selection outline but remove the handles a governed note may not use. */
  hideHandles(t, e) {
    const i = [
      t ? ".svg_select_handle:not(.svg_select_handle_rot)" : "",
      e ? ".svg_select_handle_rot" : ""
    ].filter(Boolean);
    if (i.length)
      try {
        const s = this.target.node;
        (s.ownerSVGElement || s).querySelectorAll(i.join(", ")).forEach((r) => {
          r.style.display = "none", r.style.pointerEvents = "none";
        });
      } catch {
      }
  }
  /** Disable resize and rotate handles on the node. */
  disable() {
    if (this.isActive) {
      this.commitKeyRotation();
      try {
        const t = this.target;
        typeof t.select == "function" && t.select(!1), typeof t.resize == "function" && t.resize(!1), this.removeEventListeners(), this.isActive = !1;
      } catch (t) {
        console.warn("Failed to disable resize/rotate:", t);
      }
    }
  }
  addEventListeners() {
    this.target.on("beforeresize.resizerotate", (t) => {
      this.finish(), this._cancelled = !1;
      const e = t.detail.handler, i = t.detail.event.detail.event;
      e.preserveAspectRatio = !!(this.options.preserveAspectRatio || i.shiftKey);
      const s = this.node.options, o = this.target.bbox();
      if (this._start = {
        x: s.x ?? 0,
        y: s.y ?? 0,
        width: s.width ?? 0,
        height: s.height ?? 0,
        angle: s.rotate?.rotationAngle ?? 0,
        localX: o.x,
        localY: o.y
      }, this._rot = void 0, t.detail.event?.type === "rot") {
        const a = Ci(i), c = a && this.toWorld(a);
        c && (this._rot = {
          angle: s.rotate?.rotationAngle ?? 0,
          centre: { x: (s.x ?? 0) + (s.width ?? 0) / 2, y: (s.y ?? 0) + (s.height ?? 0) / 2 },
          grab: c
        }), document.documentElement.style.cursor = Ji, window.addEventListener("keydown", this.onGestureKey, !0), this.knobElement()?.setAttribute("data-state", "active"), this.knobElement()?.__paintKnob?.();
      }
      this._interacting = !0, this._didRotate = this._didResize = !1, this.node.disableConnectionHandles();
      const r = this.target.remember("_selectHandler")?.getHandlePoints(o);
      r && queueMicrotask(() => {
        e.points = r;
      });
    }), this.target.on("resize.resizerotate", (t) => {
      const { box: e, angle: i, eventType: s } = t.detail ?? {};
      if (this._cancelled) {
        t.preventDefault();
        return;
      }
      const o = this._start;
      if (!(!o || !e)) {
        if (t.preventDefault(), this.node.slate?.frameGestureStart?.("resize"), s === "rot") {
          const r = t.detail?.event, a = Ci(r), c = a && this.toWorld(a);
          let l = null;
          if (this._rot && c ? l = gd(this._rot.angle, this._rot.centre, this._rot.grab, c, {
            shift: !!r?.shiftKey,
            coarse: typeof r?.type == "string" && r.type.startsWith("touch")
          }) : Number.isFinite(i) && i && (l = ts((this.node.options.rotate?.rotationAngle ?? 0) + i)), l === null) return;
          this._didRotate = !0, l !== (this.node.options.rotate?.rotationAngle ?? 0) && this.node.applyInteractionRotation(l), a && this._readout.show(l, a.x, a.y, typeof r?.type == "string" && r.type.startsWith("touch")), this.options.onRotate?.(t);
        } else {
          this._didResize = !0, this.node.backgroundRect.move(e.x, e.y), this.node.resizeTarget?.move(e.x, e.y), this.node.setSize(e.width, e.height);
          const r = this.node.options.width ?? e.width, a = this.node.options.height ?? e.height, c = e.x - o.localX + (r - o.width) / 2, l = e.y - o.localY + (a - o.height) / 2, h = o.angle * Math.PI / 180;
          this.node.options.x = o.x + (o.width - r) / 2 + Math.cos(h) * c - Math.sin(h) * l, this.node.options.y = o.y + (o.height - a) / 2 + Math.sin(h) * c + Math.cos(h) * l, this.node.svgGroup.fire("transform");
        }
        this.syncOverlay(), this.options.onResize?.(t), this.node.slate?.notifyNodeChanged(this.node);
      }
    }), window.addEventListener("mouseup", this.scheduleFinish), window.addEventListener("touchend", this.scheduleFinish), window.addEventListener("touchcancel", this.scheduleFinish);
  }
  finish() {
    if (clearTimeout(this._endTimer), !this._interacting) return;
    this._interacting = !1, window.removeEventListener("keydown", this.onGestureKey, !0), this._start = void 0, this._rot = void 0, this._readout.hide(), typeof document < "u" && (document.documentElement.style.cursor = "");
    const t = this.knobElement();
    t?.getAttribute("data-state") === "active" && (t.removeAttribute("data-state"), t.__paintKnob?.());
    const { id: e, options: i, slate: s } = this.node;
    (this._didRotate || this._didResize) && (this.node.finalizeInteraction(), this._didRotate && s?.announce?.(`Rotated to ${Math.round(de(i.rotate?.rotationAngle ?? 0))} degrees`), s?.broadcast?.(this._didRotate ? "onNodeRotated" : "onNodeResized", {
      id: e,
      rotate: i.rotate,
      width: i.width,
      height: i.height,
      x: i.x,
      y: i.y,
      ...!this._didRotate && { vectorPath: i.vectorPath }
    })), s?.getSelectedNodes().includes(this.node) && this.node.enableConnectionHandles(), this._didRotate = this._didResize = !1, s?.frameGestureEnd?.("resize");
  }
  removeEventListeners() {
    this.target.off(".resizerotate"), window.removeEventListener("mouseup", this.scheduleFinish), window.removeEventListener("touchend", this.scheduleFinish), window.removeEventListener("touchcancel", this.scheduleFinish), this.finish();
  }
  syncOverlay() {
    this.isActive && this.target.remember("_selectHandler")?.mutationHandler();
  }
  isEnabled() {
    return this.isActive;
  }
  /** Destroy the resize/rotate instance, disabling all plugins and clearing references */
  destroy() {
    this.disable(), this.node = null, this.target = null;
  }
  updateOptions(t) {
    this.options = { ...this.options, ...t }, this.isActive && (this.disable(), this.enable());
  }
  refresh() {
    this.isActive && (this.disable(), this.enable());
  }
}
typeof window < "u" && (window.SVG = ji);
function Ed(n, t) {
  const e = Math.max(1, Number(t) || 1);
  return n === "dashed" ? `${e * 4} ${e * 3}` : n === "dotted" ? `0.1 ${e * 2.5}` : null;
}
class Td {
  /**
   * Creates a connector for a node. Manages connection lines to other nodes.
   *
   * @param node    - The parent Node instance
   * @param options - Connector configuration (line color, width, type, etc.)
   */
  constructor(t, e = {}) {
    this.connections = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.options = {
      enabled: !1,
      padEllipse: !0,
      defaultLineColor: "#666666",
      defaultLineWidth: 2,
      // svg.connectable.js defaults as specified by user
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
  /** Enable the connector, making connection handles available. */
  enable() {
    if (!this.isActive)
      try {
        this.node.id, this.node.svgGroup.connectable || (console.warn(
          "CONNECTOR_DEBUG: svg.connectable.js not available - may need SVG.js 3+ compatibility update"
        ), console.warn(
          "CONNECTOR_DEBUG: Connector functionality will be limited until svg.connectable.js is updated"
        )), this.ensureContainers(), this.isActive = !0, this.node.id;
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to enable connector:", t);
      }
  }
  /** Disable the connector and remove all connections. */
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
      }, r = s.lineType ? o[s.lineType] || "curved" : this.options.type, a = s.showParentArrow != null ? s.showParentArrow ? this.options.markerSource || "arrow" : "null" : this.options.markerSource, c = s.showChildArrow != null ? s.showChildArrow ? this.options.markerTarget || "arrow" : "null" : this.options.markerTarget, l = this.node.svgGroup.connectable(
        {
          container: this.options.lineContainer,
          markers: this.options.markerContainer,
          type: r,
          color: s.lineColor || this.options.color,
          strokeWidth: s.lineWidth || this.options.strokeWidth,
          sourceAttach: this.options.sourceAttach,
          targetAttach: this.options.targetAttach,
          markerSource: a,
          markerTarget: c,
          showHandles: this.options.showHandles,
          curveRadius: this.options.curveRadius,
          lineCurviness: s.lineCurviness,
          lineCurveType: s.lineCurveType,
          // Edge-pin mode (optional): normalized local anchors {x,y} 0..1
          sourceAnchor: e.sourceAnchor,
          targetAnchor: e.targetAnchor,
          // An orthogonal line goes around the other notes in its way (vendor utils/orthoRoute.js).
          obstacles: () => this.otherNoteBoxes(t)
        },
        t.svgGroup
      );
      if (!l)
        return console.error("CONNECTOR_DEBUG: Failed to create connectable object"), null;
      l.connector?.attr?.({
        rel: `association-${this.node.id}-${t.id}`,
        "data-connection-id": i,
        "data-source-node-id": this.node.id,
        "data-target-node-id": t.id
      });
      const h = (u) => this.slate.governanceOf?.(u)?.capabilities?.canConnect === !1;
      h(this.node) && h(t) && (l.connector?.attr?.({ "pointer-events": "none", "data-governed": "line" }), l.hitArea?.attr?.({ "pointer-events": "none" }), l.hitArea?.node?.style && (l.hitArea.node.style.cursor = ""), l.setHandleVisibility?.(!1));
      const d = {
        id: i,
        source: this.node,
        target: t,
        connectable: l,
        lineColor: e.lineColor || this.options.defaultLineColor,
        lineWidth: e.lineWidth || this.options.defaultLineWidth,
        ...e
      };
      d.lineColor && l.setLineColor && l.setLineColor(d.lineColor), this.applyLineAppearance(l, d), l.labelAt = d.labelPosition, d.label && l.setLabel && l.setLabel(d.label), this.connections.set(i, d), this.slate.keepLinesUnderNotes?.();
      try {
        this.slate.markersContainer?.front?.();
      } catch {
      }
      if (l.onEndpointChange = (u) => this.handleEndpointChange(d, u), t.connector) {
        const u = `${t.id}<-${i}`;
        t.connector.connections.set(u, d);
      }
      return l.onLineClick = () => {
        this.node.slate?.isReadOnly?.() || this.showLineCog(d, l, t.id);
      }, this.wireHandleReveal(l), this.options.onConnect?.(d), d;
    } catch (i) {
      return console.error("CONNECTOR_DEBUG: Failed to create connection:", i), console.error(
        "CONNECTOR_DEBUG: This might be due to SVG.js 3+ compatibility issues with svg.connectable.js"
      ), null;
    }
  }
  /**
   * Connect this node to a bare WORLD point (free-floating endpoint, L1b).
   * Backed by an invisible 1px "phantom" rect at the point so the existing
   * svg.connectable geometry (edge-solve on the target's bbox) works unchanged.
   * The synthetic id keys the connection like a normal one.
   */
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
  /**
   * The boxes of the notes other than this line's two ends (canvas units, which are the canvas's SVG
   * user units), for an orthogonal line to go around (vendor utils/orthoRoute.js decides which of them
   * block it: not the ends' own parts, not the frames around notes). A note's group and whether a line
   * reaches it tell its decorations (an icon on it) from the notes it frames (a grouped lane's linked
   * cards), as core/lineLayer.ts reads them. Comments and hidden notes are left out.
   */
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
      const a = Number(r.width), c = Number(r.height);
      !(a > 0) || !(c > 0) || s.push({ x: Number(r.x) || 0, y: Number(r.y) || 0, width: a, height: c, ...r.groupId && { group: String(r.groupId) }, ...r.groupId && i.has(r.id) && { linked: !0 } });
    }
    return s;
  }
  /** Apply v1 line opacity/effect fields to the visible connector path. */
  applyLineAppearance(t, e) {
    const i = t?.connector;
    if (i?.attr && (i.attr(
      "stroke-dasharray",
      Ed(e.lineDash, e.lineWidth || this.options.strokeWidth || 3)
    ), i.attr("stroke-linecap", e.lineDash === "dotted" ? "round" : null), e.lineOpacity != null && i.attr("stroke-opacity", e.lineOpacity), e.lineEffect !== void 0)) {
      const s = {
        dropShadow: "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))",
        postItNote: "drop-shadow(0 4px 2px rgba(0,0,0,0.5))",
        blur: "blur(2px)",
        pencil: "url(#sb-pencil-filter)"
      };
      i.attr("filter", s[e.lineEffect] || null);
    }
  }
  /**
   * Edge-pin mode: pin (or unpin with null) a connection's endpoint to a
   * normalized local anchor {x,y} in 0..1 on the source or target node.
   * A pinned endpoint stays on that point and rotates with the node; null
   * restores auto-flow (nearest-edge). Re-solves immediately.
   */
  setConnectionAnchor(t, e, i) {
    const s = this.getConnection(t);
    return s ? (e === "source" ? s.sourceAnchor = i : s.targetAnchor = i, s.connectable?.setAttachmentAnchor?.(e, i), !0) : !1;
  }
  // ─── A line's ends (see LineEnds.ts) ─────────────────────────────
  /** Whether an end of one of this note's lines follows its note, is pinned to a spot on its edge, or is free. */
  endState(t, e) {
    const i = this.connections.get(t), s = i?.connectable;
    return s ? (e === "source" ? s.source : s.target)?._isPhantomRect || e === "target" && i._phantom ? "free" : (e === "source" ? s.sourceAnchor : s.targetAnchor) ? "pinned" : "follow" : null;
  }
  /**
   * Where an end is on its note now, as an anchor: read from the line as drawn,
   * so pinning an end that follows keeps it exactly where it is. Null for a free end.
   */
  currentAnchor(t, e) {
    const i = this.connections.get(t);
    if (!i || this.endState(t, e) === "free") return null;
    const o = (e === "source" ? i.source : i.target)?.options || {}, r = e === "source" ? i.connectable?.sourceAnchor : i.connectable?.targetAnchor;
    if (r) return { x: r.x, y: r.y };
    try {
      const a = i.connectable?.connector?.node, c = a.getTotalLength(), l = a.getPointAtLength(e === "source" ? 0 : c), h = yn(
        { x: o.x || 0, y: o.y || 0, width: o.width || 1, height: o.height || 1, rotation: o.rotate?.rotationAngle || 0 },
        { x: l.x, y: l.y }
      );
      return He(h);
    } catch {
      return i.connectable?.getCurrentAnchor?.(e) ?? null;
    }
  }
  /**
   * Pin an end where it is now ("pinned"), at a given spot ({x, y}), or let it
   * follow its note ("follow"). Saved on the line, shared and undoable, like
   * every line property. False for a free end or a line this note does not hold.
   */
  setEnd(t, e, i) {
    const s = this.connections.get(t), o = s?.source;
    if (!s || o !== this.node || this.endState(t, e) === "free") return !1;
    const r = i === "follow" ? null : i === "pinned" ? this.currentAnchor(t, e) : He(i), a = e === "source" ? "sourceAnchor" : "targetAnchor";
    return o.relationships?.applyLineProperty(s.id, a, r), this.slate.broadcast?.("onLinePropertiesChanged", { id: o.id, associationId: s.id, prop: a, val: r }), this.describeHandles(s), this.slate.scheduleSelectionFrame?.(), !0;
  }
  /**
   * An end was dropped (the vendored lib has already moved the VIEW). The model
   * follows: on another note the end moves there, pinned to the spot when dropped
   * near the note's edge and following the note when dropped on its middle; on
   * empty canvas the end stays where it was let go, free. A line whose starting
   * end is let go belongs to the note at its far end from then on (drawn the same
   * way). The line keeps its id. Deferred a tick so the lib's dragend finishes
   * before the connection is drawn again.
   */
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
    const o = this.slate, r = t.source, a = r?.relationships, c = a?.getAssociations?.().find((w) => w.id === t.id);
    if (!a || !c) return;
    const l = c.id, h = i ? o.nodes?.one?.(i) : null, d = () => {
      a.redraw?.(l), this.reselect(r.id, l);
    }, u = (w) => {
      if (!s) return null;
      const v = w.options || {}, x = yn(
        { x: v.x || 0, y: v.y || 0, width: v.width || 1, height: v.height || 1, rotation: v.rotate?.rotationAngle || 0 },
        s
      );
      return Vi(x.x, x.y);
    };
    if (h && (o.capabilitiesOf?.(h)?.canConnect === !1 || !h.relationships)) return d();
    const f = !!c.targetPoint, { parent: p, child: m, ...g } = c;
    if (e === "target") {
      if (!h)
        return s ? (a.removeAssociation(l), a.addFloatingAssociation(
          { x: Math.round(s.x * 100) / 100, y: Math.round(s.y * 100) / 100 },
          { ...g, childId: f ? c.childId : void 0, targetAnchor: null }
        ), this.reselect(r.id, l)) : d();
      if (h.id === r.id) return d();
      const w = u(h);
      if (!f && h.id === c.childId)
        return a.applyLineProperty(l, "targetAnchor", w), o.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: l, prop: "targetAnchor", val: w }), d();
      const { targetPoint: v, ...x } = g;
      return a.removeAssociation(l), a.addAssociation(h, { ...x, childId: h.id, targetAnchor: w }), this.reselect(r.id, l);
    }
    if (!h) {
      if (!s || f) return d();
      const w = o.nodes?.one?.(c.childId);
      return w?.relationships ? (a.removeAssociation(l), w.relationships.addFloatingAssociation(
        { x: Math.round(s.x * 100) / 100, y: Math.round(s.y * 100) / 100 },
        { ...$h(g), parentId: w.id, childId: void 0 }
      ), this.reselect(w.id, l)) : d();
    }
    if (!f && h.id === c.childId) return d();
    const y = u(h);
    if (h.id === r.id)
      return a.applyLineProperty(l, "sourceAnchor", y), o.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: l, prop: "sourceAnchor", val: y }), d();
    a.removeAssociation(l);
    const b = { ...g, parentId: h.id, sourceAnchor: y };
    if (f) h.relationships.addFloatingAssociation(c.targetPoint, b);
    else {
      const w = o.nodes?.one?.(c.childId);
      if (!w) return;
      h.relationships.addAssociation(w, b);
    }
    this.reselect(h.id, l);
  }
  /** Select a line again once it has been drawn anew (after its end moved). */
  reselect(t, e) {
    setTimeout(() => this.slate.selectLine?.(t, e), 0);
  }
  /** Select one of this note's lines, as clicking it does. */
  selectConnection(t) {
    const e = this.connections.get(t);
    return !e || e.source !== this.node ? !1 : (this.showLineCog(e, e.connectable, e.target?.id), !0);
  }
  /**
   * Name each end handle of a selected line for what it is and does (a button
   * in the tab order, with a tooltip), and handle its keys: Enter or Space pins
   * an end where it is or lets it follow again; the arrow keys slide a pinned
   * end round its note's edge; Delete removes the line; Escape leaves it.
   */
  describeHandles(t, e = !0) {
    const i = t.connectable, s = (o) => {
      const r = String(o?.options?.text ?? "").replace(/\s+/g, " ").trim();
      return r ? `“${r.length > 40 ? r.slice(0, 39) + "…" : r}”` : "its note";
    };
    for (const o of ["source", "target"]) {
      const a = (o === "source" ? i?.sourceHandle : i?.targetHandle)?.element?.node;
      if (!a) continue;
      const c = this.endState(t.id, o), l = o === "source" ? "Start of the line" : "End of the line", h = s(o === "source" ? t.source : t.target), d = c === "free" ? `${l}: free, on no note` : c === "pinned" ? `${l}: pinned to a spot on ${h}` : `${l}: follows ${h}`, u = c === "free" ? "Drag it onto a note to attach it there." : c === "pinned" ? "Arrow keys move it along the edge; Enter lets it follow the note again. Drag it onto a note's middle to follow, onto empty canvas to leave it free." : "Enter pins it where it is; the arrow keys pin it and move it along the edge. Drag it onto a note's edge to pin it there, or onto empty canvas to leave it free.";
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
          this.setEnd(g.id, m, Fh(w, y, p.shiftKey ? xi / 5 : xi));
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
  /**
   * Miro-style hover reveal for a connection's endpoint handles. Handles are
   * hidden by default (CSS) and shown while the pointer is over the line, its
   * hit area, or a handle — then hidden again on leave, UNLESS the connection is
   * selected (`_handlesPinned`, set by showLineCog / cleared by clearLineCog).
   * Handles are created lazily by the vendored lib, so we resolve them at event
   * time rather than capturing them now.
   */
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
    const c = s.markersContainer || s.canvas;
    if (!c) return;
    if (s.hostDrawsToolbar?.()) {
      this.selectLineConnectable(e), s.setSelectedLine?.(this.node, t.id, i, e), this.describeHandles(t);
      return;
    }
    const l = 15, h = 6, d = "#5b6472", u = [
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
    const f = u.length, p = l * 2 + h, m = f * (l * 2) + (f - 1) * h, g = r - m / 2 + l, y = c.group().addClass("line-cog").addClass("line-toolbar");
    y.rect(m + 14, l * 2 + 10).radius((l * 2 + 10) / 2).center(r, a).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 });
    const b = this.node.constructor;
    u.forEach((w, v) => {
      const x = g + v * p, _ = y.group().addClass(`line-tool-${w.key}`);
      _.circle(l * 2).center(x, a).fill("#ffffff").attr("fill-opacity", 1e-3), b.drawToolIcon?.(_, w.key, x, a, w.color), _.attr("pointer-events", "all");
      try {
        _.node.style.cursor = "pointer";
      } catch {
      }
      _.on("mousedown", (A) => A.stopPropagation?.()), _.on("click", (A) => {
        A.stopPropagation?.(), w.onClick();
      });
    }), y.attr("pointer-events", "all"), s._activeLineCog = y, this.selectLineConnectable(e), s.setSelectedLine?.(this.node, t.id, i, e), this.describeHandles(t);
  }
  /**
   * Select the connector so its endpoint handles show — this is what makes the
   * endpoints draggable (L1 snap-anywhere). Tracked on the slate so
   * clearLineCog() (canvas click / node select) deselects it — no stuck state.
   */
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
        for (const [c, l] of Object.entries(a))
          this.node.relationships.applyLineProperty(
            r.id,
            c,
            l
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
function Fs(n, t, e) {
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
class kd {
  constructor(t, e = {}) {
    this.assocMap = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.isActive = e.enabled ?? !0;
  }
  /**
   * v1 contract: `.associations` is a plain ARRAY whose entries carry live
   * `parent`/`child` node references (host apps read `a.parent.options.id`
   * and PropType it as an array). The Map stays internal.
   */
  get associations() {
    const t = this.node?.slate;
    return Array.from(this.assocMap.values()).map((e) => ({
      ...e,
      parent: t?.nodes?.one?.(e.parentId) ?? (e.parentId === this.node.id ? this.node : void 0),
      child: t?.nodes?.one?.(e.childId) ?? (e.childId === this.node.id ? this.node : void 0)
    }));
  }
  // ─── Association management ──────────────────────────────────────
  /**
   * Add an association from this node (parent) to a child node.
   * Creates the visual connection via the Connector system.
   */
  addAssociation(t, e) {
    const i = Fs(this.node.id, t.id, e), s = this.node.slate;
    return s?.capabilitiesOf?.(this.node).canConnect === !1 || s?.capabilitiesOf?.(t).canConnect === !1 || (e?.id || (i.id = this.unusedId(i.id)), this.assocMap.set(i.id, i), this.renderAssociation(i, t), this.node.slate?.broadcast?.("addRelationship", { ...i }), i.id, this.node.id, t.id), i;
  }
  /**
   * Remove a specific association by child node ID.
   */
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
  /**
   * Remove all associations from this node.
   */
  removeAll() {
    const t = Array.from(this.assocMap.keys());
    for (const e of t)
      this.removeAssociation(e);
  }
  /**
   * Apply a single line property (from the line-properties pane) to one
   * association: update the stored record (so it serializes/persists) AND
   * re-render the connector. Used by the onLinePropertiesChanged apply path
   * (local invoke + remote collab), which is why line edits now sync + persist.
   */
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
      this.node.connector?.getConnections?.().find((c) => c.id === o)?.connectable?.setAttachmentAnchor?.(r, i);
    } else
      this.node.connector?.updateConnection(o, { [e]: i });
    return !0;
  }
  /**
   * Update all associations with new options (e.g., line color change).
   */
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
  /**
   * Refresh all visual connections (e.g., after drag/move).
   * Called during node drag to update connector positions.
   */
  refresh() {
    this.node.id;
  }
  /**
   * Refresh only this node's own relationships (as parent).
   * Used by Invoker when line color changes.
   */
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
  // ─── Query methods ───────────────────────────────────────────────
  /** Get all associations where this node is the parent */
  getAssociations() {
    return Array.from(this.assocMap.values());
  }
  /** Get a specific association by child ID (the canonical edge to that child) */
  getAssociation(t) {
    return this.assocMap.get(`${this.node.id}->${t}`);
  }
  /** True if an association with this exact id exists (parallel-edge aware). */
  hasAssociationId(t) {
    return this.assocMap.has(t);
  }
  /** Check if this node has any associations */
  hasAssociations() {
    return this.assocMap.size > 0;
  }
  /** Get count of associations */
  count() {
    return this.assocMap.size;
  }
  // ─── Serialization ───────────────────────────────────────────────
  /** Serialize all associations to JSON-compatible format */
  serialize() {
    return {
      associations: Array.from(this.assocMap.values())
    };
  }
  // ─── Lifecycle ───────────────────────────────────────────────────
  enable() {
    this.isActive = !0;
  }
  disable() {
    this.isActive = !1;
  }
  isEnabled() {
    return this.isActive;
  }
  /** Destroy the relationships, removing all associations and clearing references */
  destroy() {
    this.removeAll(), this.disable(), this.assocMap.clear(), this.node = null, this.slate = null;
  }
  // ─── Private helpers ─────────────────────────────────────────────
  /**
   * `id`, or `id~N` when a line on the slate already has it. Ids are unique across
   * the slate, not only on this note: a line keeps its id when its starting end moves
   * to another note, so `A->B` may be held by B while A connects to B again.
   */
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
      // Drive the connection identity from the association id so parallel edges
      // (`parent->child~N`) render as separate connections instead of colliding
      // on the pair-based key.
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
  /**
   * Draw one of this note's lines again from its record (no change to the
   * model, nothing sent): puts back a line whose end was dropped somewhere it
   * cannot go, and redraws one whose end was re-pinned on its own note.
   */
  redraw(t) {
    const e = this.assocMap.get(t);
    return !e || !this.node.connector ? !1 : (this.node.connector.disconnectById(e.id), this.renderAssociation(e, e.targetPoint ? null : this.slate.nodes.one(e.childId)), !0);
  }
  /**
   * Add a free-floating association whose target is a bare world point rather
   * than a node (L1b). Backed by a phantom endpoint; broadcasts + persists like
   * a normal association (targetPoint travels in the record).
   */
  addFloatingAssociation(t, e) {
    const i = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, s = Fs(this.node.id, i, {
      ...e,
      parentId: this.node.id,
      childId: i,
      targetPoint: t,
      // A free end is on no note, so it is not pinned to one.
      targetAnchor: null
    });
    return e?.id || (s.id = this.unusedId(s.id)), this.assocMap.set(s.id, s), this.renderAssociation(s, null), this.node.slate?.broadcast?.("addRelationship", { ...s }), s;
  }
}
class Rd {
  constructor(t) {
    this.patternElement = null, this.imageUrl = "", this.origWidth = 0, this.origHeight = 0, this.preserveAspectRatio = !0, this.node = t;
  }
  /**
   * Set an image fill on the node's background.
   *
   * Uses SVG pattern fills for proper scaling within the shape.
   */
  set(t, e, i, s = !0) {
    this.imageUrl = t, this.origWidth = e || this.node.options.width || 100, this.origHeight = i || this.node.options.height || 60, this.preserveAspectRatio = this.node.options.imageFit === "cover" ? !1 : s, this.node.options.image = t, this.node.options.imageOrigWidth = this.origWidth, this.node.options.imageOrigHeight = this.origHeight, this.render();
  }
  /**
   * Clear the image fill and restore the background color.
   */
  clear() {
    this.patternElement && (this.patternElement.remove(), this.patternElement = null), this.imageUrl = "", this.node.options.image = void 0;
    const t = this.node.contentPath ?? this.node.backgroundRect;
    t && t.fill(this.node.options.backgroundColor || "#f0f0f0");
  }
  /** Destroy the images instance, clearing all image data */
  destroy() {
    this.clear(), this.node = null;
  }
  /**
   * Update the image (e.g., after resize).
   */
  update() {
    this.imageUrl && this.render();
  }
  /** Check if an image is set */
  hasImage() {
    return !!this.imageUrl;
  }
  // ─── Private ─────────────────────────────────────────────────────
  render() {
    const t = this.node.contentPath ?? this.node.backgroundRect;
    if (!(!this.imageUrl || !t))
      try {
        this.patternElement && this.patternElement.remove();
        const e = this.origWidth || this.node.options.width || 100, i = this.origHeight || this.node.options.height || 60, s = this.node.svgGroup.root();
        if (!s) return;
        let o = s.defs();
        this.patternElement = o.pattern(e, i, (r) => {
          r.image(this.imageUrl).size(e, i).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        }).attr("patternUnits", "objectBoundingBox").attr("viewBox", `0 0 ${e} ${i}`).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice").attr("width", "100%").attr("height", "100%"), t.fill(this.patternElement), this.node.id, this.imageUrl;
      } catch (e) {
        console.error("IMAGES_DEBUG: Failed to set image:", e);
      }
  }
}
const j = {}, Nd = () => j.lineTool ?? null, Pd = async () => j.lineTool ?? (j.lineTool = await import("./canvas-LineTool-SiuJ_P-l.mjs")), Od = () => j.birdsEye ?? null, Dd = async () => j.birdsEye ?? (j.birdsEye = await import("./canvas-BirdsEye-DbkXCUVQ.mjs")), Id = () => j.undoRedo ?? null, Ld = async () => j.undoRedo ?? (j.undoRedo = await import("./canvas-UndoRedo-Bi6nL1sG.mjs")), zd = () => j.mediaInput ?? null, Gd = async () => j.mediaInput ?? (j.mediaInput = await import("./canvas-MediaInput-DK8AJPHu.mjs")), Bd = () => j.contextMenu ?? null, Hd = async () => j.contextMenu ?? (j.contextMenu = await import("./canvas-ContextMenu-CBDvSQax.mjs")), Fd = () => j.keyboard ?? null, $d = async () => j.keyboard ?? (j.keyboard = await import("./canvas-Keyboard-jeMN1WZ-.mjs")), Ud = () => j.presentation ?? null, Yd = async () => j.presentation ?? (j.presentation = await import("./canvas-Presentation-ydUBNUZh.mjs")), Xd = () => j.mediaNote ?? null, Wd = async () => j.mediaNote ?? (j.mediaNote = await import("./canvas-MediaNote-afRCQoQe.mjs")), qd = () => j.artworkDraw ?? null, jd = async () => j.artworkDraw ?? (j.artworkDraw = await import("./canvas-ArtworkDraw-C9UIKBaB.mjs")), Zd = () => j.exportModes ?? null, Vd = async () => j.exportModes ?? (j.exportModes = await import("./canvas-exportModes-DKHp7GDZ.mjs")), nn = /* @__PURE__ */ new Set(), re = /* @__PURE__ */ new Map(), Kd = /* @__PURE__ */ new Set([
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
function Qd(n) {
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
function Dr(n) {
  const t = n.trim(), e = t.toLowerCase();
  if (Kd.has(e) || nn.has(e))
    return Promise.resolve();
  if (re.has(e))
    return re.get(e);
  const i = new Promise((s, o) => {
    if (typeof document > "u") {
      s();
      return;
    }
    const r = t.split(",")[0].trim().replace(/['"]/g, "");
    try {
      if (document.fonts?.check?.(`12px "${r}"`)) {
        nn.add(e), s();
        return;
      }
    } catch {
    }
    if (Qd(r)) {
      Promise.resolve(document.fonts.load(`12px "${r}"`)).catch(() => {
      }).then(() => {
        nn.add(e), re.delete(e), s();
      });
      return;
    }
    const a = document.createElement("link");
    a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      r
    )}:wght@300;400;500;600;700&display=swap`, a.onload = () => {
      nn.add(e), re.delete(e), s();
    }, a.onerror = () => {
      re.delete(e), console.warn("FONT_DEBUG: Failed to load font:", r), s();
    }, document.head.appendChild(a);
  });
  return re.set(e, i), i;
}
async function Jd(n) {
  const t = /* @__PURE__ */ new Set(), e = n.nodes?.allNodes || [];
  for (const s of e)
    s.options?.fontFamily && t.add(s.options.fontFamily);
  const i = Array.from(t).map((s) => Dr(s));
  await Promise.all(i), Array.from(t);
}
function tu(n) {
  const t = n.textXAlign === "left" ? "left" : n.textXAlign === "right" ? "right" : "center", e = n.textYAlign === "top" ? "flex-start" : n.textYAlign === "bottom" ? "flex-end" : "center";
  return [
    "display:flex",
    `justify-content:${t === "left" ? "flex-start" : t === "right" ? "flex-end" : "center"}`,
    `align-items:${e}`,
    `text-align:${t}`
  ];
}
class eu {
  constructor(t) {
    this._inlineEditing = !1, this._inlineFO = null, this._inlineDiv = null, this._returnFocus = !1, this.node = t;
  }
  /** Destroy the editor, clearing all references */
  destroy() {
    this._inlineEditing && this.cancelInline(), this.node = null;
  }
  /** Whether an inline (on-canvas) edit is currently active. */
  isInlineEditing() {
    return this._inlineEditing;
  }
  /**
   * The edit in progress, or null. A load that replaces the slate's notes (an
   * undo or redo by someone else on the slate) destroys this note and its open
   * editor; the slate takes the draft first and opens it again on the note's new
   * copy (Slate.takeInlineDraft), so what the person was typing is not lost.
   */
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
  /**
   * Start inline (on-canvas) text editing — Miro-style. Overlays a
   * contenteditable box exactly on the node (inside its group so it tracks
   * pan/zoom/position), pre-filled + all-selected. Enter commits, Shift+Enter
   * inserts a newline, Escape cancels, blur commits.
   *
   * Commit routes through collab.invoke + collab.send (the same persist/sync path
   * the drawer uses via onNodeTextChanged), so the edit survives reload and syncs
   * to collaborators. SVG-content nodes (no textElement) are skipped.
   *
   * Opening the editor is local only: nothing is broadcast until a commit changes
   * the text. Returns true when an editor was opened by this call.
   */
  startInline(t = {}) {
    const e = this.node;
    if (this._inlineEditing || !e || e.nestedSvg || e.options.ink || e.slate?.capabilitiesOf?.(e).canEditText === !1) return !1;
    const i = e.svgGroup?.node;
    if (!i) return !1;
    const s = t.returnFocus ?? document.activeElement === i, o = e.options.width || 100, r = e.options.height || 60, c = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "foreignObject"
    );
    c.setAttribute("x", "0"), c.setAttribute("y", "0"), c.setAttribute("width", String(o)), c.setAttribute("height", String(r)), c.style.overflow = "visible";
    const l = document.createElement("div");
    l.setAttribute("contenteditable", "true"), l.className = "sb-inline-editor", l.textContent = t.text ?? (e.options.text || "") + (t.insert ?? ""), l.style.cssText = [
      `width:${o}px`,
      `height:${r}px`,
      "box-sizing:border-box",
      // The box sits where the note draws its text, so typing never jumps to the centre.
      ...tu(e.options),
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
    ].join(";"), c.appendChild(l), i.appendChild(c), this._inlineFO = c, this._inlineDiv = l, this._returnFocus = s, this._inlineEditing = !0, e.textElement?.hide?.();
    const h = (f, p = !1) => {
      if (!this._inlineEditing) return;
      this._inlineEditing = !1;
      const m = (l.innerText || "").replace(/\n+$/, ""), g = p && s && document.activeElement === l;
      try {
        c.remove();
      } catch {
      }
      if (this._inlineFO = null, this._inlineDiv = null, e.textElement?.show?.(), g)
        try {
          i.focus({ preventScroll: !0 });
        } catch {
        }
      const y = e.slate?.governanceOf?.(e);
      if (y) {
        const b = e.options.text || "";
        if (!f || m === b) return;
        let w;
        try {
          w = y.policy.onTextCommit?.(e, m, b);
        } catch (x) {
          console.warn("DRAG_POLICY: onTextCommit threw; keeping the old text", x), w = !1;
        }
        if (w === !1) return;
        const v = typeof w == "string" ? w : m;
        (e.options.text || "") !== v && e.setText?.(v);
        return;
      }
      if (f && m !== (e.options.text || "")) {
        const b = {
          type: "onNodeTextChanged",
          data: { id: e.id, text: m }
        }, w = e.slate, v = w?.collab;
        v?.invoke ? (v.invoke(b), typeof w.broadcast == "function" ? w.broadcast("onNodeTextChanged", b.data) : v.send?.(b)) : e.setText?.(m), w?.offerFreeTextCommit?.(e);
      }
    }, d = new Set(t.heldKey ? [t.heldKey] : []);
    l.addEventListener("keydown", (f) => {
      if (f.stopPropagation(), f.repeat && !d.has(f.key)) {
        f.preventDefault();
        return;
      }
      d.add(f.key), f.key === "Enter" && !f.shiftKey ? (f.preventDefault(), h(!0, !0)) : f.key === "Escape" && (f.preventDefault(), h(!1, !0));
    }), l.addEventListener("keyup", (f) => d.delete(f.key)), l.addEventListener("blur", () => h(!0));
    for (const f of ["pointerdown", "mousedown", "touchstart"])
      l.addEventListener(f, (p) => p.stopPropagation());
    const u = () => {
      try {
        if (!l.isConnected) return;
        l.focus(t.preventScroll ? { preventScroll: !0 } : void 0);
        const f = document.createRange();
        f.selectNodeContents(l);
        const p = l.firstChild;
        if (t.selection && p && p.nodeType === 3) {
          const g = (p.textContent || "").length;
          f.setStart(p, Math.min(t.selection.start, g)), f.setEnd(p, Math.min(Math.max(t.selection.end, t.selection.start), g));
        } else (t.selection || t.caret === "end") && f.collapse(!1);
        const m = window.getSelection();
        m?.removeAllRanges(), m?.addRange(f);
      } catch {
      }
    };
    return u(), setTimeout(() => {
      this._inlineEditing && this._inlineFO === c && document.activeElement !== l && u();
    }, 0), !0;
  }
  /** Cancel an in-progress inline edit without saving. */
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
  /**
   * Set text content and properties on the node.
   * This is the primary method used by collaboration events
   * and the text editing pane.
   */
  async set(t, e, i, s, o, r, a) {
    t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), s !== void 0 && (this.node.options.fontColor = s), o !== void 0 && (this.node.options.textOpacity = o), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), i !== void 0 && i !== this.node.options.fontFamily && (this.node.options.fontFamily = i, await Dr(i)), this.applyText();
  }
  /**
   * Get current text properties.
   */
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
  /**
   * Calculate auto text offset based on node shape and text size.
   */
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
  // ─── Private ─────────────────────────────────────────────────────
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
          const a = Math.max(o, i), c = Math.max(r, s);
          this.node.setSize(a, c);
        }
      } catch {
      }
  }
}
class nu {
  constructor(t) {
    this.linkData = null, this.node = t, t.options.link?.show && (this.linkData = { ...t.options.link });
  }
  /**
   * Set a link on this node.
   *
   * @param linkOptions - Link configuration
   * @param sendCollab - If true, broadcast via collaboration
   */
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
  /**
   * Remove the link from this node.
   *
   * @param sendCollab - If true, broadcast via collaboration
   */
  unset(t = !0) {
    this.linkData = null, this.node.options.link = void 0, this.node.updateLinkIndicator?.(), this.node.id, t && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
      type: "onNodeLinkRemoved",
      data: { id: this.node.id }
    });
  }
  /** Get current link data */
  get() {
    return this.linkData;
  }
  /** Check if a link is set */
  hasLink() {
    return this.linkData?.show === !0;
  }
  /** Get link type */
  getType() {
    return this.linkData?.type;
  }
  /**
   * Follow the link. The host goes first (`events.onFollowLink`): when it returns true it has
   * followed the link itself (a slate of the same app opened in place, say) and nothing else
   * happens. Otherwise a web address opens in a new tab.
   *
   * @param event - The click, tap or key press that asked for it, when there is one.
   */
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
  /** Destroy the links instance, unsetting any active link */
  destroy() {
    this.linkData && this.unset(!1), this.linkData = null, this.node = null;
  }
}
const Ne = 2 * Math.PI;
function pt(n, t) {
  return { x: n, y: t };
}
function Tt(n, t, e) {
  return pt(n.x + (t.x - n.x) * e, n.y + (t.y - n.y) * e);
}
function Pe(n, t, e, i) {
  return { kind: "cubic", start: n, first: t, second: e, end: i };
}
function Me(n, t) {
  return Pe(n, n, t, t);
}
function iu(n, t, e, i, s, o, r) {
  if (e = Math.abs(e), i = Math.abs(i), !e || !i || n.x === t.x && n.y === t.y) return Me(n, t);
  const a = s * Math.PI / 180, c = Math.cos(a), l = Math.sin(a), h = (n.x - t.x) / 2, d = (n.y - t.y) / 2;
  let u = (c * h + l * d) / e, f = (-l * h + c * d) / i;
  const p = Math.max(1, Math.hypot(u, f));
  e *= p, i *= p, u /= p, f /= p;
  const m = u * u + f * f, g = (o === r ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), y = g * f, b = -g * u, w = pt(e * c, e * l), v = pt(-i * l, i * c), x = pt(
    (n.x + t.x) / 2 + y * w.x + b * v.x,
    (n.y + t.y) / 2 + y * w.y + b * v.y
  ), _ = Math.atan2(f - b, u - y);
  let A = Math.atan2(-f - b, -u - y) - _;
  return r && A < 0 && (A += Ne), !r && A > 0 && (A -= Ne), { kind: "arc", start: n, end: t, center: x, axisX: w, axisY: v, angle: _, sweep: A };
}
function es(n) {
  const t = [];
  let e = pt(0, 0), i = e, s, o;
  for (const r of new Wt(n)) {
    const a = r[0], c = r.slice(1), l = (u) => pt(c[u], c[u + 1]);
    let h, d;
    switch (a) {
      case "M":
        i = l(0), h = { kind: "move", end: i };
        break;
      case "H":
        h = Me(e, pt(c[0], e.y));
        break;
      case "V":
        h = Me(e, pt(e.x, c[0]));
        break;
      case "L":
        h = Me(e, l(0));
        break;
      case "Z":
        h = Me(e, i);
        break;
      case "C":
        h = Pe(e, l(0), l(2), l(4));
        break;
      case "S":
        h = Pe(e, s ? Tt(s, e, 2) : e, l(0), l(2));
        break;
      case "Q":
      case "T": {
        const u = l(a === "Q" ? 2 : 0);
        d = a === "Q" ? l(0) : o ? Tt(o, e, 2) : e, h = Pe(e, Tt(e, d, 2 / 3), Tt(u, d, 2 / 3), u);
        break;
      }
      case "A":
        h = iu(e, l(5), c[0], c[1], c[2], c[3], c[4]);
        break;
      default:
        continue;
    }
    t.push(h), s = a === "C" || a === "S" ? h.second : void 0, o = d, e = h.end;
  }
  return t;
}
function ns(n, t) {
  return pt(
    n.center.x + n.axisX.x * Math.cos(t) + n.axisY.x * Math.sin(t),
    n.center.y + n.axisX.y * Math.cos(t) + n.axisY.y * Math.sin(t)
  );
}
function $s(n, t) {
  return pt(
    -n.axisX.x * Math.sin(t) + n.axisY.x * Math.cos(t),
    -n.axisX.y * Math.sin(t) + n.axisY.y * Math.cos(t)
  );
}
function su(n, t, e, i) {
  const s = -n + 3 * t - 3 * e + i, o = 2 * (n - 2 * t + e), r = t - n;
  if (Math.abs(s) < Number.EPSILON * Math.max(1, Math.abs(o), Math.abs(r))) return o ? [-r / o] : [];
  const a = o * o - 4 * s * r;
  if (a < 0) return [];
  const c = Math.sqrt(a);
  return [(-o - c) / (2 * s), (-o + c) / (2 * s)];
}
function Ir(n, t) {
  const e = Tt(n.start, n.first, t), i = Tt(n.first, n.second, t), s = Tt(n.second, n.end, t);
  return Tt(Tt(e, i, t), Tt(i, s, t), t);
}
function Lr(n) {
  let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
  function o(r) {
    t = Math.min(t, r.x), i = Math.max(i, r.x), e = Math.min(e, r.y), s = Math.max(s, r.y);
  }
  n.length || o(pt(0, 0));
  for (const r of n)
    if (o(r.end), r.kind !== "move") {
      o(r.start);
      for (const a of ["x", "y"])
        if (r.kind === "cubic")
          for (const c of su(r.start[a], r.first[a], r.second[a], r.end[a]))
            c > 0 && c < 1 && o(Ir(r, c));
        else {
          const c = Math.atan2(r.axisY[a], r.axisX[a]);
          for (const l of [c, c + Math.PI])
            (Math.sign(r.sweep) * (l - r.angle) % Ne + Ne) % Ne <= Math.abs(r.sweep) && o(ns(r, l));
        }
    }
  return { x: t, y: e, x2: i, y2: s, width: i - t, height: s - e, cx: (t + i) / 2, cy: (e + s) / 2 };
}
function zr(n) {
  return Lr(es(n));
}
function ou(n, t) {
  const e = new I();
  for (const [, i, s] of n.matchAll(/([trsm])([^trsm]*)/gi)) {
    const o = (s.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []).map(Number), [r, a, c, l, h, d] = o;
    let u = new I();
    switch (i.toLowerCase()) {
      case "t":
        o.length === 2 && (u = u.translate(r, a));
        break;
      case "m":
        o.length === 6 && (u = new I(r, a, c, l, h, d));
        break;
      case "r":
        o.length === 1 && (u = u.rotate(r, t.x, t.y)), o.length === 3 && (u = u.rotate(r, a, c));
        break;
      case "s":
        (o.length === 1 || o.length === 2) && (u = u.scale(r, a ?? r, t.x, t.y)), o.length === 3 && (u = u.scale(r, r, a, c)), o.length === 4 && (u = u.scale(r, a, c, l));
        break;
    }
    e.multiplyO(u);
  }
  return e;
}
function ru(n) {
  const t = Math.max(1, Math.ceil(Math.abs(n.sweep) / (Math.PI / 4))), e = n.sweep / t, i = 4 / 3 * Math.tan(e / 4);
  let s = n.start;
  return Array.from({ length: t }, (o, r) => {
    const a = n.angle + r * e, c = a + e, l = r === t - 1 ? n.end : ns(n, c), h = $s(n, a), d = $s(n, c), u = Pe(
      s,
      pt(s.x + i * h.x, s.y + i * h.y),
      pt(l.x - i * d.x, l.y - i * d.y),
      l
    );
    return s = l, u;
  });
}
function au(n, t) {
  const e = es(n), i = Lr(e), s = ou(t, pt(i.cx, i.cy)), o = (r) => new J(r.x, r.y).transform(s).toArray().join(",");
  return e.map((r) => r.kind === "move" ? "M" + o(r.end) : (r.kind === "arc" ? ru(r) : [r]).map((c) => "C" + [c.first, c.second, c.end].map(o).join(",")).join("")).join("");
}
function cu(n, t = 8) {
  const e = [];
  let i = 0;
  for (const s of es(n)) {
    if (s.kind === "move") {
      i++;
      continue;
    }
    for (let o = 0; o <= t; o++) {
      const r = o / t;
      e.push(s.kind === "cubic" ? Ir(s, r) : ns(s, s.angle + s.sweep * r));
    }
  }
  return { subpaths: i, points: e };
}
function lu(n = 10) {
  const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let e = "";
  for (let i = 0; i < n; i++)
    e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
function is(n) {
  function t(a) {
    return parseInt(a, 16) || 0;
  }
  function e(a) {
    const c = t(a) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function i(a) {
    return 0.2126 * e(a.substr(1, 2)) + 0.7152 * e(a.substr(3, 2)) + 0.0722 * e(a.substr(-2));
  }
  function s(a, c) {
    const l = i(a), h = i(c);
    return (Math.max(l, h) + 0.05) / (Math.min(l, h) + 0.05);
  }
  const o = s(n || "#fff", "#ffffff"), r = s(n || "#fff", "#000000");
  return o > r ? "#ffffff" : "#000000";
}
function Gr(n, t) {
  const e = (o) => {
    const r = (o || "").replace("#", "");
    if (r.length < 6) return 0;
    const a = (d) => {
      const u = d / 255;
      return u <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4);
    }, c = a(parseInt(r.substr(0, 2), 16) || 0), l = a(parseInt(r.substr(2, 2), 16) || 0), h = a(parseInt(r.substr(4, 2), 16) || 0);
    return 0.2126 * c + 0.7152 * l + 0.0722 * h;
  }, i = e(n), s = e(t);
  return (Math.max(i, s) + 0.05) / (Math.min(i, s) + 0.05);
}
const Vt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", Nn = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${Vt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${Vt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${Vt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${Vt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${Vt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${Vt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${Vt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
}, hu = ".sb-node-animation{transform-box:fill-box;transform-origin:center}", ss = "data-sb-animation-host", du = "http://www.w3.org/2000/svg";
function uu(n, t) {
  return t.css + `svg.${rs(n)}{animation:none}`;
}
function Br(n) {
  return !!n && n.tagName?.toLowerCase() === "svg" && !!n.ownerSVGElement;
}
function os(n) {
  const e = (n?.node ?? n)?.parentNode;
  return e && e.nodeType === 1 && e.hasAttribute?.(ss) ? e : null;
}
function fu(n) {
  const t = os(n);
  if (t) return t;
  const e = n.ownerDocument.createElementNS(du, "g");
  return e.setAttribute(ss, "1"), n.parentNode.insertBefore(e, n), e.appendChild(n), e;
}
function pu(n) {
  const t = os(n);
  !t || !t.parentNode || (t.parentNode.insertBefore(n, t), t.remove());
}
function mu(n) {
  const t = os(n);
  n?.remove?.(), t?.remove();
}
function gu(n) {
  if (!n || typeof n.getScreenCTM != "function") return null;
  const t = n.getScreenCTM();
  if (!t) return null;
  try {
    let e = n;
    for (; e && e.nodeType === 1; ) {
      if (e.hasAttribute?.(ss)) {
        const i = e, s = i.getScreenCTM(), o = i.parentNode?.getScreenCTM?.();
        return !s || !o ? t : o.multiply(s.inverse()).multiply(t);
      }
      if (e.tagName?.toLowerCase() === "svg" && !e.ownerSVGElement) break;
      e = e.parentNode;
    }
    if (n.classList?.contains("sb-node-animation") && !Br(n)) {
      const i = n.parentNode?.getScreenCTM?.();
      if (!i) return t;
      const s = n.transform?.baseVal?.consolidate?.()?.matrix;
      return s ? i.multiply(DOMMatrix.fromMatrix(s)) : i;
    }
  } catch {
  }
  return t;
}
function yu() {
  return { ...Nn };
}
function rs(n) {
  return `sb-animation-${n}`;
}
function bu(n) {
  const e = n?.root?.()?.defs?.();
  if (!e || e.findOne?.("#sb-node-animation-styles")) return;
  const i = e.element("style").id("sb-node-animation-styles");
  i.attr("type", "text/css"), i.node.textContent = hu + Object.entries(Nn).map(([s, o]) => uu(s, o)).join("");
}
function wu(n, t) {
  if (!n || !Nn[t]) return !1;
  bu(n), Hr(n);
  const e = n.node;
  if (e) {
    const i = ["sb-node-animation", rs(t)];
    if (Br(e) && e.parentNode) {
      const s = fu(e);
      s.getBBox?.(), s.classList.add(...i);
    } else
      e.getBBox?.();
    e.classList.add(...i);
  }
  return !0;
}
function Hr(n) {
  const t = n?.node;
  if (t) {
    for (const e of Object.keys(Nn)) t.classList.remove(rs(e));
    t.classList.remove("sb-node-animation"), pu(t);
  }
}
const Fr = ["e0", "e1", "e2", "e3", "e4"], $r = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }]
}), Ur = [100, 200, 300, 400, 500, 600, 700, 800, 900], vu = ["normal", "italic"], xu = ["none", "uppercase", "lowercase", "capitalize"], _u = ["proportional", "tabular"], Yt = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), tm = ["meet", "slice", "none"], em = [
  "xMinYMin",
  "xMidYMin",
  "xMaxYMin",
  "xMinYMid",
  "xMidYMid",
  "xMaxYMid",
  "xMinYMax",
  "xMidYMax",
  "xMaxYMax"
], nm = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 12e4,
  maxElements: 1500,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/
}), im = Object.freeze([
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
]), Yr = [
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
], Cu = ["canvas", "portable", "designTools"], ft = Object.freeze({
  /** Raw input characters. */
  maxInput: 8e3,
  /** Normalised output characters. */
  maxNormalized: 6e3,
  maxSegments: 300,
  maxParts: 24,
  maxMagnitude: 1e4,
  /** A sub-path whose end is this close to its start (of the larger side) is closed for you. */
  closeTolerance: 0.02,
  /** A side shorter than this fraction of the other is a line, not a shape. */
  minSideRatio: 0.05,
  /** The filled area must cover at least this much of the bounds. */
  minFill: 0.08,
  /** Text never touches an edge. */
  textBoxCap: 0.92,
  /** A smaller best box than this (each side) means text will not fit well. */
  minTextBox: 0.15,
  maxName: 60,
  /**
   * Flattened outline points, all parts together. Curves and arcs are drawn
   * with fewer steps when a path would go over it, so a check costs about the
   * same for every path the grammar allows.
   */
  maxPoints: 2400
}), Su = {
  empty: "The shape has no path.",
  bad_character: "The shape path may hold only path commands and plain numbers.",
  bad_syntax: "The shape path could not be read.",
  too_long: `The shape path is too long (at most ${ft.maxInput} characters).`,
  too_many_segments: `The shape has too many segments (at most ${ft.maxSegments}).`,
  too_many_parts: `The shape has too many parts (at most ${ft.maxParts}).`,
  bad_number: `The shape path has a number out of range (at most ${ft.maxMagnitude} either way).`,
  not_closed: "Every part of the shape must be closed.",
  degenerate: "The shape is too flat to hold a note.",
  too_thin: "The shape is too thin to hold a note.",
  bad_fill_rule: "The fill rule must be nonzero or evenodd.",
  bad_name: `The shape needs a name of 1 to ${ft.maxName} characters.`
};
class lt extends Error {
  constructor(t) {
    super(Su[t]), this.code = t;
  }
}
const Au = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]*$/, Mu = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
function Eu(n) {
  const t = [], e = /([MmLlHhVvCcSsQqTtAaZz])|([+-]?(?:\d+\.?\d*|\.\d+))|([\s,]+)/y;
  let i = 0;
  for (; i < n.length; ) {
    e.lastIndex = i;
    const s = e.exec(n);
    if (!s || s[0].length === 0) throw new lt("bad_syntax");
    s[1] ? t.push(s[1]) : s[2] && t.push(s[2]), i = e.lastIndex;
  }
  return t;
}
function Tu(n) {
  if (typeof n != "string" || !n.trim()) throw new lt("empty");
  if (n.length > ft.maxInput) throw new lt("too_long");
  if (!Au.test(n)) throw new lt("bad_character");
  const t = Eu(n), e = [];
  let i = null, s = 0, o = 0, r = 0, a = 0, c = null, l = null, h = 0, d = "", u = 0;
  const f = (y) => typeof y == "string" && /^[A-Za-z]$/.test(y), p = () => {
    const y = t[h];
    if (y === void 0 || f(y)) throw new lt("bad_syntax");
    h++;
    const b = Number(y);
    if (!Number.isFinite(b)) throw new lt("bad_syntax");
    if (Math.abs(b) > ft.maxMagnitude) throw new lt("bad_number");
    return b;
  }, m = () => {
    const y = t[h];
    if (typeof y != "string" || f(y)) throw new lt("bad_syntax");
    const b = y.replace(/^\+/, "")[0];
    if (b !== "0" && b !== "1") throw new lt("bad_syntax");
    const w = y.replace(/^\+/, "").slice(1);
    return w ? t[h] = w : h++, b === "1" ? 1 : 0;
  }, g = (y) => {
    if (!i) throw new lt("bad_syntax");
    if (i.push(y), ++u > ft.maxSegments) throw new lt("too_many_segments");
  };
  for (; h < t.length; ) {
    const y = t[h];
    if (f(y))
      d = y, h++;
    else if (!d)
      throw new lt("bad_syntax");
    const b = d === d.toLowerCase(), w = d.toUpperCase(), v = Mu[w];
    if (w === "Z") {
      g({ c: "Z" }), s = r, o = a, c = l = null, d = "";
      continue;
    }
    if (h >= t.length || f(t[h])) throw new lt("bad_syntax");
    let x = !0;
    for (; h < t.length && !f(t[h]); ) {
      const _ = b ? s : 0, A = b ? o : 0;
      switch (w) {
        case "M": {
          const C = p() + _, M = p() + A;
          if (x) {
            if (e.length >= ft.maxParts) throw new lt("too_many_parts");
            i = [], e.push(i), g({ c: "M", x: C, y: M }), r = C, a = M;
          } else
            g({ c: "L", x: C, y: M });
          s = C, o = M, c = l = null;
          break;
        }
        case "L": {
          const C = p() + _, M = p() + A;
          g({ c: "L", x: C, y: M }), s = C, o = M, c = l = null;
          break;
        }
        case "H": {
          const C = p() + _;
          g({ c: "L", x: C, y: o }), s = C, c = l = null;
          break;
        }
        case "V": {
          const C = p() + A;
          g({ c: "L", x: s, y: C }), o = C, c = l = null;
          break;
        }
        case "C": {
          const C = p() + _, M = p() + A, S = p() + _, E = p() + A, N = p() + _, P = p() + A;
          g({ c: "C", x1: C, y1: M, x2: S, y2: E, x: N, y: P }), c = { x: S, y: E }, l = null, s = N, o = P;
          break;
        }
        case "S": {
          const C = c ? 2 * s - c.x : s, M = c ? 2 * o - c.y : o, S = p() + _, E = p() + A, N = p() + _, P = p() + A;
          g({ c: "C", x1: C, y1: M, x2: S, y2: E, x: N, y: P }), c = { x: S, y: E }, l = null, s = N, o = P;
          break;
        }
        case "Q": {
          const C = p() + _, M = p() + A, S = p() + _, E = p() + A;
          g({ c: "Q", x1: C, y1: M, x: S, y: E }), l = { x: C, y: M }, c = null, s = S, o = E;
          break;
        }
        case "T": {
          const C = l ? 2 * s - l.x : s, M = l ? 2 * o - l.y : o, S = p() + _, E = p() + A;
          g({ c: "Q", x1: C, y1: M, x: S, y: E }), l = { x: C, y: M }, c = null, s = S, o = E;
          break;
        }
        case "A": {
          const C = Math.abs(p()), M = Math.abs(p()), S = p(), E = m(), N = m(), P = p() + _, O = p() + A;
          g({ c: "A", rx: C, ry: M, rot: S, large: E, sweep: N, x: P, y: O }), s = P, o = O, c = l = null;
          break;
        }
        default:
          throw new lt("bad_syntax");
      }
      if (x = !1, v === 0) break;
    }
  }
  if (!e.length) throw new lt("bad_syntax");
  return e;
}
function ku(n, t, e, i = 12) {
  let { rx: s, ry: o } = e;
  const { x: r, y: a } = e;
  if (s === 0 || o === 0 || n === r && t === a) return [[r, a]];
  const c = e.rot * Math.PI / 180, l = Math.cos(c), h = Math.sin(c), d = (n - r) / 2, u = (t - a) / 2, f = l * d + h * u, p = -h * d + l * u, m = f * f / (s * s) + p * p / (o * o);
  if (m > 1) {
    const N = Math.sqrt(m);
    s *= N, o *= N;
  }
  const g = s * s * o * o - s * s * p * p - o * o * f * f, y = s * s * p * p + o * o * f * f;
  let b = Math.sqrt(Math.max(0, g / y));
  e.large === e.sweep && (b = -b);
  const w = b * s * p / o, v = -b * o * f / s, x = l * w - h * v + (n + r) / 2, _ = h * w + l * v + (t + a) / 2, A = (N, P, O, R) => Math.atan2(N * R - P * O, N * O + P * R), C = A(1, 0, (f - w) / s, (p - v) / o);
  let M = A((f - w) / s, (p - v) / o, (-f - w) / s, (-p - v) / o);
  !e.sweep && M > 0 && (M -= 2 * Math.PI), e.sweep && M < 0 && (M += 2 * Math.PI);
  const S = Math.max(2, Math.ceil(Math.abs(M) / (Math.PI / 2) * i)), E = [];
  for (let N = 1; N <= S; N++) {
    const P = C + M * N / S, O = s * Math.cos(P), R = o * Math.sin(P);
    E.push([l * O - h * R + x, h * O + l * R + _]);
  }
  return E[E.length - 1] = [r, a], E;
}
function Ru(n) {
  let t = 0, e = 0, i = 0;
  for (const h of n) for (const d of h)
    d.c === "C" || d.c === "Q" ? t++ : d.c === "A" ? e++ : d.c !== "Z" && i++;
  const s = i + t * 16 + e * 48, o = s > ft.maxPoints ? Math.max(0, ft.maxPoints - i) / Math.max(1, s - i) : 1, r = Math.max(2, Math.floor(16 * o)), a = Math.max(2, Math.floor(12 * o)), c = Math.max(0.5, 12 * o), l = [];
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
          d.push(...ku(u, f, p, c));
          break;
      }
      p.c !== "Z" ? (u = p.x, f = p.y) : d.length && ([u, f] = d[0]);
    }
    d.length && l.push(d);
  }
  return l;
}
function Nu(n) {
  let t = 1 / 0, e = 1 / 0, i = -1 / 0, s = -1 / 0;
  for (const o of n)
    for (const [r, a] of o)
      r < t && (t = r), a < e && (e = a), r > i && (i = r), a > s && (s = a);
  return { x: t, y: e, w: i - t, h: s - e };
}
const rt = 48;
function Us(n, t, e, i) {
  const s = [];
  for (const l of n)
    for (let h = 0, d = l.length; h < d; h++) {
      const [u, f] = l[h], [p, m] = l[(h + 1) % d];
      let g = 0;
      f <= t ? m > t && (g = 1) : m <= t && (g = -1), g && s.push([u + (t - f) * (p - u) / (m - f), g]);
    }
  s.sort((l, h) => l[0] - h[0]);
  const o = new Array(e.length);
  let r = 0, a = 0, c = s.length - 1;
  for (let l = e.length - 1; l >= 0; l--) {
    for (; c >= 0 && s[c][0] > e[l]; )
      r += s[c][1], a++, c--;
    o[l] = i === "evenodd" ? a % 2 === 1 : r !== 0;
  }
  return o;
}
function Pu(n, t) {
  const e = Nu(n), i = (c) => Math.min(c, 0.99999) || 1e-5, s = Array.from({ length: rt + 1 }, (c, l) => e.x + i(l / rt) * e.w), o = Array.from({ length: rt }, (c, l) => e.x + (l + 0.5) / rt * e.w), r = [];
  for (let c = 0; c <= rt; c++) r[c] = Us(n, e.y + i(c / rt) * e.h, s, t);
  const a = [];
  for (let c = 0; c < rt; c++) {
    const l = Us(n, e.y + (c + 0.5) / rt * e.h, o, t);
    a[c] = [];
    for (let h = 0; h < rt; h++)
      a[c][h] = r[c][h] && r[c][h + 1] && r[c + 1][h] && r[c + 1][h + 1] && l[h];
  }
  return a;
}
function Ou(n, t = "nonzero") {
  let e;
  try {
    e = Ru(Tu(n));
  } catch {
    return null;
  }
  const s = Pu(e, t === "evenodd" ? "evenodd" : "nonzero"), o = new Array(rt).fill(0);
  let r = null;
  for (let f = 0; f < rt; f++) {
    for (let p = 0; p < rt; p++) o[p] = s[f][p] ? o[p] + 1 : 0;
    for (let p = 0; p < rt; p++) {
      let m = 1 / 0;
      for (let g = p; g < rt && o[g] > 0; g++) {
        m = Math.min(m, o[g]);
        const y = (g - p + 1) / rt, b = m / rt, w = y * b * Math.min(1, y / b);
        (!r || w > r.score) && (r = { score: w, x: p / rt, y: (f - m + 1) / rt, w: y, h: b });
      }
    }
  }
  if (!r || r.w < ft.minTextBox || r.h < ft.minTextBox) return null;
  const a = ft.textBoxCap;
  let { x: c, y: l, w: h, h: d } = r;
  h > a && (c += (h - a) / 2, h = a), d > a && (l += (d - a) / 2, d = a);
  const u = (f) => Math.round(f * 1e3) / 1e3;
  return { x: u(c), y: u(l), w: u(h), h: u(d) };
}
const Ys = "#0b1220", Du = {
  black: [0, 0, 0],
  white: [255, 255, 255],
  red: [255, 0, 0],
  green: [0, 128, 0],
  blue: [0, 0, 255],
  yellow: [255, 255, 0],
  orange: [255, 165, 0],
  purple: [128, 0, 128],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
  navy: [0, 0, 128],
  teal: [0, 128, 128],
  silver: [192, 192, 192],
  maroon: [128, 0, 0],
  pink: [255, 192, 203]
};
function Xr(n) {
  if (typeof n != "string") return null;
  const t = n.trim().toLowerCase(), e = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t);
  if (e) {
    const s = e[1].length <= 4 ? e[1].slice(0, 3).split("").map((o) => o + o).join("") : e[1].slice(0, 6);
    return [0, 2, 4].map((o) => parseInt(s.slice(o, o + 2), 16));
  }
  const i = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(t);
  return i ? [i[1], i[2], i[3]].map((s) => Math.max(0, Math.min(255, Math.round(Number(s))))) : Du[t] ?? null;
}
function Wr([n, t, e]) {
  return "#" + [n, t, e].map((i) => Math.round(i).toString(16).padStart(2, "0")).join("");
}
function qr(n) {
  const t = (n?.stops ?? []).map((i) => Xr(i.color)).filter((i) => i !== null);
  if (!t.length) return null;
  const e = t.reduce((i, s) => [i[0] + s[0], i[1] + s[1], i[2] + s[2]], [0, 0, 0]);
  return Wr(e.map((i) => i / t.length));
}
function Iu(n = 90) {
  const t = n * Math.PI / 180, [e, i] = [Math.cos(t), Math.sin(t)], s = (Math.abs(e) + Math.abs(i)) / 2, o = (r) => Math.round(r * 1e4) / 1e4 + 0;
  return { x1: o(0.5 - e * s), y1: o(0.5 - i * s), x2: o(0.5 + e * s), y2: o(0.5 + i * s) };
}
const as = "http://www.w3.org/2000/svg", Lu = ["fillGradient", "elevation", "shadowColor", "glow"];
function cs(n) {
  return String(n ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const vn = (n) => `sb-g-${cs(n)}`, Si = (n) => `sb-glow-${cs(n)}`, hn = (n) => `sb-elev-${cs(n)}`;
function jr(n) {
  const t = Xr(n ?? Ys);
  return t ? Wr(t) : Ys;
}
const tt = (n) => String(Math.round(n * 1e4) / 1e4);
function ye(n, t = !0) {
  if (!t) {
    const e = n?.node;
    return (e?.children ? Array.from(e.children).find((i) => i.tagName.toLowerCase() === "defs") : null) ?? null;
  }
  try {
    return n?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function Pn(n) {
  return n?.slate?.canvas ?? n?.backgroundRect?.root?.() ?? null;
}
function ls(n, t, e) {
  const i = n.ownerDocument, s = n.querySelector(`[id="${t}"]`), o = i.createElementNS(as, e);
  return o.setAttribute("id", t), s ? s.replaceWith(o) : n.appendChild(o), o;
}
function wt(n, t, e) {
  const i = n.ownerDocument.createElementNS(as, t);
  for (const [s, o] of Object.entries(e)) i.setAttribute(s, String(o));
  return n.appendChild(i), i;
}
function zu(n, t, e) {
  const i = e.type === "radial", s = ls(n, t, i ? "radialGradient" : "linearGradient");
  if (s.setAttribute("gradientUnits", "objectBoundingBox"), i)
    s.setAttribute("cx", tt(e.center?.x ?? 0.5)), s.setAttribute("cy", tt(e.center?.y ?? 0.5)), s.setAttribute("r", tt(e.radius ?? 0.5));
  else {
    const o = Iu(e.angle ?? 90);
    for (const [r, a] of Object.entries(o)) s.setAttribute(r, tt(a));
  }
  for (const o of e.stops) {
    const r = { offset: tt(o.offset), "stop-color": o.color };
    o.opacity !== void 0 && o.opacity !== 1 && (r["stop-opacity"] = tt(o.opacity)), wt(s, "stop", r);
  }
  return s;
}
const Zr = (n) => n?.contentPath ?? n?.backgroundRect;
function Vr(n, t = Zr(n)) {
  const e = n?.options?.fillGradient;
  if (!e || !t) return !1;
  const i = ye(Pn(n));
  if (!i) return !1;
  const s = vn(n.id);
  zu(i, s, e);
  try {
    typeof t.attr == "function" ? t.attr("fill", `url(#${s})`) : t.setAttribute?.("fill", `url(#${s})`);
  } catch {
    return !1;
  }
  return !0;
}
function Kr(n) {
  const t = n ? $r[n] ?? [] : [];
  let [e, i, s, o] = [0, 0, 0, 0];
  for (const r of t) {
    const a = r.blur * 2.5;
    e = Math.max(e, a - r.dy), s = Math.max(s, a + r.dy), o = Math.max(o, a - r.dx), i = Math.max(i, a + r.dx);
  }
  return { top: e, right: i, bottom: s, left: o };
}
const Xs = (n) => ({ width: Math.max(Number(n?.width) || 160, 1), height: Math.max(Number(n?.height) || 160, 1) });
function Gu(n, t) {
  const e = (a, c) => Math.ceil(Math.max(0.05, a / c) * 1e3) / 1e3, [i, s, o, r] = [e(n.left, t.width), e(n.right, t.width), e(n.top, t.height), e(n.bottom, t.height)];
  return { x: tt(-i), y: tt(-o), width: tt(1 + i + s), height: tt(1 + o + r) };
}
function Qr(n, t, e, i) {
  const s = ls(n, t, "filter");
  s.setAttribute("filterUnits", "objectBoundingBox"), s.setAttribute("primitiveUnits", "objectBoundingBox"), s.setAttribute("color-interpolation-filters", "sRGB");
  for (const [o, r] of Object.entries(Gu(e, i))) s.setAttribute(o, r);
  return s;
}
const Jr = (n, t) => `${tt(n / t.width)} ${tt(n / t.height)}`;
function ta(n, t, e, i) {
  const s = [];
  return (t ? $r[t] ?? [] : []).forEach((o, r) => {
    const a = `s${r}`;
    wt(n, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: Jr(o.blur, i), result: `${a}b` }), wt(n, "feOffset", { in: `${a}b`, dx: tt(o.dx / i.width), dy: tt(o.dy / i.height), result: `${a}o` }), wt(n, "feFlood", { "flood-color": e, "flood-opacity": tt(o.opacity), result: `${a}c` }), wt(n, "feComposite", { in: `${a}c`, in2: `${a}o`, operator: "in", result: a }), s.push(a);
  }), s.reverse();
}
function ea(n, t) {
  const e = wt(n, "feMerge", {});
  for (const i of [...t, "SourceGraphic"]) wt(e, "feMergeNode", { in: i });
}
function Bu(n, t, e, i, s) {
  if (e === "e0" || !Fr.includes(e)) return null;
  const o = Qr(n, t, Kr(e), s);
  return ea(o, ta(o, e, jr(i), s)), t;
}
function Hu(n, t, e, i, s, o) {
  const r = Kr(i), a = e.radius * 2.5, c = { top: Math.max(r.top, a), right: Math.max(r.right, a), bottom: Math.max(r.bottom, a), left: Math.max(r.left, a) }, l = Qr(n, t, c, o), h = ta(l, i && i !== "e0" ? i : null, jr(s), o);
  return wt(l, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: Jr(e.radius / 2, o), result: "gb" }), wt(l, "feFlood", { "flood-color": e.color, "flood-opacity": tt(e.opacity), result: "gc" }), wt(l, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), ea(l, [...h, "glow"]), t;
}
const Ws = (n) => /^url\(#sb-(elev|glow)-/.test(String(n ?? ""));
function Fu(n) {
  const t = n?.options ?? {}, e = Fr.includes(t.elevation) ? t.elevation : null, i = ye(Pn(n), !!(t.glow || e && e !== "e0"));
  return i ? t.glow ? (i.querySelector(`[id="${hn(n.id)}"]`)?.remove(), Hu(i, Si(n.id), t.glow, e, t.shadowColor, Xs(t))) : (i.querySelector(`[id="${Si(n.id)}"]`)?.remove(), !e || e === "e0" ? (i.querySelector(`[id="${hn(n.id)}"]`)?.remove(), null) : Bu(i, hn(n.id), e, t.shadowColor, Xs(t))) : null;
}
function Oe(n) {
  const t = n?.backgroundRect;
  if (!t?.attr) return;
  const e = Fu(n);
  if (e) {
    try {
      t.attr("filter", `url(#${e})`);
    } catch {
    }
    return;
  }
  let i;
  try {
    i = t.attr("filter");
  } catch {
  }
  if (Ws(i))
    try {
      t.attr("filter", null);
    } catch {
    }
  const s = n.options?.filters?.vect;
  s && Ws(i) && n.filters?.apply?.(s, "vect");
}
const $u = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function Uu(n) {
  const t = qr(n?.options?.fillGradient);
  if (!t || !n.textElement) return;
  const e = String(n.options.fontColor || "").toLowerCase();
  if (!$u.includes(e) || Gr(n.options.fontColor || "#000000", t) >= 3) return;
  const i = is(t);
  n.options.fontColor = i;
  try {
    n.textElement.font({ fill: i });
  } catch {
  }
}
function Yu(n) {
  return qr(n?.fillGradient) ?? n?.backgroundColor;
}
function na(n) {
  if (!n?.backgroundRect) return;
  const t = Zr(n);
  if (n.options?.fillGradient)
    Vr(n, t) && Uu(n);
  else {
    ye(Pn(n), !1)?.querySelector(`[id="${vn(n.id)}"]`)?.remove();
    const e = (() => {
      try {
        return t?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(e ?? "").startsWith(`url(#${vn(n.id)})`) && n.applyShapeFill?.(t, n.options.backgroundColor);
  }
  Oe(n);
}
function qs(n) {
  const t = ye(Pn(n), !1);
  if (t)
    for (const e of [vn(n.id), Si(n.id), hn(n.id)]) t.querySelector(`[id="${e}"]`)?.remove();
}
function Xu(n) {
  const t = n?.options;
  (t?.glow || t?.elevation && t.elevation !== "e0") && Oe(n);
}
function Wu(n, t) {
  const e = t?.data ?? {}, i = n?.nodes?.one?.(e.id);
  if (i) {
    for (const s of Lu) {
      if (!(s in e)) continue;
      const o = e[s];
      o == null ? delete i.options[s] : i.options[s] = typeof o == "object" ? JSON.parse(JSON.stringify(o)) : o;
    }
    na(i);
  }
}
const js = "data-sb-backdrop";
function qu(n, t) {
  const e = n?.node;
  if (!e?.querySelector) return;
  e.querySelector(`g[${js}]`)?.remove();
  const i = ye(n, !1);
  if (i) for (const l of Array.from(i.querySelectorAll('[id^="sb-bg-glow-"]'))) l.remove();
  const s = Array.isArray(t) ? t.filter((l) => l && [l.x, l.y, l.radius, l.opacity].every((h) => Number.isFinite(h)) && typeof l.color == "string") : [];
  if (!s.length) return;
  const o = ye(n);
  if (!o) return;
  const a = e.ownerDocument.createElementNS(as, "g");
  a.setAttribute(js, ""), a.setAttribute("pointer-events", "none"), s.forEach((l, h) => {
    const d = `sb-bg-glow-${h}`, u = ls(o, d, "radialGradient");
    wt(u, "stop", { offset: 0, "stop-color": l.color, "stop-opacity": tt(l.opacity) }), wt(u, "stop", { offset: 1, "stop-color": l.color, "stop-opacity": 0 }), wt(a, "circle", { cx: tt(l.x), cy: tt(l.y), r: tt(l.radius), fill: `url(#${d})` });
  });
  const c = Array.from(e.childNodes).find((l) => l.tagName?.toLowerCase?.() !== "defs") ?? null;
  e.insertBefore(a, c);
}
const Un = (n) => !!(n?.options?.glow || n?.options?.elevation && n.options.elevation !== "e0"), Rt = /* @__PURE__ */ new Map(), hs = (n) => {
  try {
    n.attr("filter", null);
  } catch {
  }
}, ju = (n, t) => ({
  name: n,
  types: ["text", "vect", "image", "line"],
  apply: (e) => {
    try {
      e.attr("filter", t);
    } catch {
    }
  },
  remove: hs
}), ia = (n, t, e, i) => ({
  name: n,
  types: ["text", "vect", "image", "line"],
  apply: (s) => {
    try {
      const o = s.root?.()?.defs?.()?.node;
      if (!o) {
        s.attr("filter", i);
        return;
      }
      o.querySelector(`[id="${t}"]`) || o.appendChild(Zu(o.ownerDocument, t, e)), s.attr("filter", `url(#${t})`);
    } catch {
      try {
        s.attr("filter", i);
      } catch {
      }
    }
  },
  remove: hs
}), Yn = "http://www.w3.org/2000/svg";
function Zu(n, t, e) {
  const i = n.createElementNS(Yn, "filter");
  i.setAttribute("id", t), i.setAttribute("x", "-25%"), i.setAttribute("y", "-25%"), i.setAttribute("width", "160%"), i.setAttribute("height", "170%"), i.setAttribute("color-interpolation-filters", "sRGB");
  const s = (r, a) => {
    const c = n.createElementNS(Yn, r);
    for (const [l, h] of Object.entries(a)) c.setAttribute(l, String(h));
    return i.appendChild(c), c;
  };
  s("feGaussianBlur", { in: "SourceAlpha", stdDeviation: e.blur / 2, result: "b" }), s("feOffset", { in: "b", dx: e.dx, dy: e.dy, result: "o" }), s("feFlood", { "flood-color": "#000000", "flood-opacity": e.opacity, result: "c" }), s("feComposite", { in: "c", in2: "o", operator: "in", result: "s" });
  const o = s("feMerge", {});
  for (const r of ["s", "SourceGraphic"]) {
    const a = n.createElementNS(Yn, "feMergeNode");
    a.setAttribute("in", r), o.appendChild(a);
  }
  return i;
}
Rt.set("dropShadow", ia("dropShadow", "sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
Rt.set("blur", ju("blur", "blur(2px)"));
Rt.set("outline", {
  name: "outline",
  types: ["text", "vect"],
  apply: (n) => {
    try {
      const t = n.attr("stroke"), e = n.attr("stroke-width");
      n.data("original-stroke", t || "#333"), n.data("original-stroke-width", e || 2);
      const i = n.attr("fill"), s = typeof i == "string" && /^#[0-9a-fA-F]{3,6}$/.test(i) ? is(i) : "#ffffff";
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
Rt.set("postItNote", ia("postItNote", "sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
Rt.set("pencil", {
  name: "pencil",
  types: ["text", "vect", "image"],
  apply: (n) => {
    try {
      const e = n.root?.()?.defs?.();
      if (e && !e.findOne?.("#sb-pencil-filter")) {
        const i = e.element("filter").id("sb-pencil-filter");
        i.attr({
          x: "-10%",
          y: "-10%",
          width: "120%",
          height: "120%"
        }), i.node.innerHTML = '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="1" result="noise"/><feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="3" in="SourceGraphic" in2="noise"/>';
      }
      n.attr("filter", "url(#sb-pencil-filter)");
    } catch {
    }
  },
  remove: hs
});
class Vu {
  constructor(t) {
    this.activeFilters = /* @__PURE__ */ new Set(), this.hidden = !1, this.node = t;
  }
  /**
   * Apply a named filter to the node.
   *
   * @param filterName - Name of the filter (e.g., "dropShadow", "blur")
   * @param target - "vect" for shape, "text" for text, or both
   */
  apply(t, e = "both") {
    const i = Rt.get(t);
    if (!i) {
      console.warn("FILTERS_DEBUG: Unknown filter:", t);
      return;
    }
    (e === "vect" || e === "both") && this.node.backgroundRect && (i.apply(this.node.backgroundRect), Un(this.node) && Oe(this.node)), (e === "text" || e === "both") && this.node.textElement && i.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), this.node.id;
  }
  /**
   * Remove a specific filter from the node.
   */
  remove(t) {
    const e = Rt.get(t);
    e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), Un(this.node) && Oe(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
  }
  /**
   * Remove all filters from the node.
   */
  removeAll() {
    for (const t of this.activeFilters)
      this.remove(t);
    this.activeFilters.clear();
  }
  /** Apply one exclusive animation to a node element. */
  applyAnimation(t, e) {
    const i = e === "text" ? this.node.textElement : this.node.backgroundRect;
    return wu(i, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
  }
  /** Clear the animation from a node element without affecting filter effects. */
  removeAnimation(t) {
    const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
    Hr(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
  }
  /**
   * Toggle filter visibility (hide/show without removing).
   */
  toggleVisibility(t) {
    if (this.hidden = t, t)
      for (const e of this.activeFilters) {
        const i = Rt.get(e);
        i && (this.node.backgroundRect && i.remove(this.node.backgroundRect), this.node.textElement && i.remove(this.node.textElement));
      }
    else
      for (const e of this.activeFilters) {
        const i = Rt.get(e);
        i && (this.node.backgroundRect && i.apply(this.node.backgroundRect), this.node.textElement && i.apply(this.node.textElement));
      }
    this.node.backgroundRect && Un(this.node) && Oe(this.node);
  }
  /** Get list of active filter names */
  getActive() {
    return Array.from(this.activeFilters);
  }
  /** Check if a specific filter is active */
  isActive(t) {
    return this.activeFilters.has(t);
  }
  /** Destroy the filters instance, removing all active filters */
  destroy() {
    this.removeAll(), this.activeFilters.clear(), this.hidden = !1, this.node = null;
  }
}
function Ku() {
  const n = {};
  for (const [t, e] of Rt)
    n[t] = { types: e.types || ["text", "vect"] };
  return n;
}
class Qu {
  constructor(t, e = {}) {
    this.isOpen = !1, this.node = t, this.slate = t.slate, this.options = {
      enabled: !0,
      ...e
    };
  }
  /**
   * Open the menu for this node.
   * Delegates to the slate's onMenuRequested event for actual UI rendering.
   */
  open() {
    if (!this.options.enabled || this.node.options.allowMenu === !1) return;
    const t = this.getVisibleTabs();
    this.slate.options.events?.onMenuRequested ? (this.isOpen = !0, this.slate.options.events.onMenuRequested(this.node, (e) => {
      this.isOpen = !1, this.node.id;
    })) : this.isOpen = !1, this.node.id;
  }
  /** Close the menu */
  close() {
    this.isOpen = !1;
  }
  /** Check if menu is currently open */
  isMenuOpen() {
    return this.isOpen;
  }
  /** Get list of visible tabs based on node options */
  getVisibleTabs() {
    const t = [], e = this.node.options;
    return e.showColorTab !== !1 && t.push("color"), e.showTextTab !== !1 && t.push("text"), e.showShapeTab !== !1 && t.push("shape"), e.showImageTab !== !1 && t.push("image"), e.showEffectTab !== !1 && t.push("effect"), e.showAITab !== !1 && t.push("ai"), t;
  }
  /** Enable/disable the menu */
  enable() {
    this.options.enabled = !0;
  }
  disable() {
    this.options.enabled = !1, this.close();
  }
  isEnabled() {
    return this.options.enabled;
  }
  /** Destroy the menu, closing it and clearing references */
  destroy() {
    this.close(), this.options.enabled = !1, this.node = null, this.slate = null;
  }
}
const Ju = 10, Ot = (n) => String(Math.round(n * 1e3) / 1e3);
function Zs(n, t, e = Ju) {
  const i = Math.max(0, Number(n) || 0), s = Math.max(0, Number(t) || 0), o = Math.max(0, Math.min(Number(e) || 0, i / 2, s / 2));
  if (!o) return `M 0 0 H ${Ot(i)} V ${Ot(s)} H 0 Z`;
  const r = Ot(o), a = (c, l) => `A ${r} ${r} 0 0 1 ${Ot(c)} ${Ot(l)}`;
  return [
    `M ${r} 0`,
    `H ${Ot(i - o)}`,
    a(i, o),
    `V ${Ot(s - o)}`,
    a(i - o, s),
    `H ${r}`,
    a(0, s - o),
    `V ${r}`,
    a(o, 0),
    "Z"
  ].join(" ");
}
function Xn(n, t, e) {
  if (!n?.pathAt) return null;
  const i = Number(t), s = Number(e);
  return !(i > 0) || !(s > 0) ? null : { path: n.pathAt(i, s), viewBox: `0 0 ${Ot(i)} ${Ot(s)}` };
}
const at = /* @__PURE__ */ new Map();
at.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
const tf = 3 / 16, sn = /* @__PURE__ */ new Map();
function Vs(n) {
  const t = String(n || "").trim();
  if (!t) return !1;
  const e = sn.get(t);
  if (e !== void 0) return e;
  let i = !1;
  try {
    i = ef(t, tf);
  } catch {
    i = !1;
  }
  return sn.size > 500 && sn.clear(), sn.set(t, i), i;
}
function ef(n, t) {
  const { subpaths: e, points: i } = cu(n);
  if (e !== 1 || i.length < 16) return !1;
  let s = 1 / 0, o = 1 / 0, r = -1 / 0, a = -1 / 0;
  for (const m of i) {
    if (![m.x, m.y].every(Number.isFinite)) return !1;
    s = Math.min(s, m.x), r = Math.max(r, m.x), o = Math.min(o, m.y), a = Math.max(a, m.y);
  }
  const c = r - s, l = a - o;
  if (!(c > 0) || !(l > 0)) return !1;
  const h = 0.012, d = t, u = i.map((m) => ({ u: (m.x - s) / c, v: (m.y - o) / l }));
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
at.set("roundedrectangle", {
  path: Zs(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (n, t) => Zs(n, t)
});
at.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
at.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
at.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
at.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
at.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
at.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
at.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
at.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
at.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
at.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
at.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
at.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
at.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function Ks(n) {
  return at.get(n.toLowerCase());
}
function Wn(n, t) {
  if (t) {
    const e = Ks(t);
    if (e) return e;
    if (t.trim().startsWith("M") || t.trim().startsWith("m"))
      return Vs(t) ? at.get("roundedrectangle") : {
        path: t,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
        // Caller should recalculate from path bounds
      };
  }
  if (n) {
    const e = Ks(n);
    if (e) return e;
    if (n.trim().startsWith("M") || n.trim().startsWith("m"))
      return Vs(n) ? at.get("roundedrectangle") : {
        path: n,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
        // caller recalculates from path bounds
      };
  }
}
const nf = (n) => typeof n == "string" && /^\s*[Mm]/.test(n);
function Ai(n) {
  if (!nf(n)) return !1;
  try {
    const t = zr(n);
    if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
    const e = Math.max(t.width, t.height, 1);
    return Math.abs(t.x) > e || Math.abs(t.y) > e;
  } catch {
    return !1;
  }
}
function Qs(n) {
  if (!Ai(n)) return n;
  try {
    const t = zr(n);
    return au(n, `T${-t.x},${-t.y}`) || n;
  } catch {
    return n;
  }
}
function Js(n) {
  return n && (Ai(n.vectorPath) && (n.vectorPath = Qs(n.vectorPath)), Ai(n.shape) && (n.shape = Qs(n.shape)), n);
}
function ds(n) {
  const t = { ...n };
  return n.xPos !== void 0 && t.x === void 0 && (t.x = n.xPos, delete t.xPos), n.yPos !== void 0 && t.y === void 0 && (t.y = n.yPos, delete t.yPos), n.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = n.foregroundColor, delete t.foregroundColor), n.shapeHint !== void 0 && t.shape === void 0 && (t.shape = af(n.shapeHint), delete t.shapeHint), n.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = n.svgString, delete t.svgString), n.blnStraight !== void 0 && (t.isStraightLine = n.blnStraight, delete t.blnStraight), sa(t), t;
}
function sf(n) {
  if (!n || typeof n != "object") return !1;
  const t = n;
  return t.width !== void 0 || t.height !== void 0;
}
function sa(n) {
  return n && sf(n.textOffset) && (n.textOffset = { x: 0, y: 0 }), n;
}
function yt(n) {
  const t = { ...n };
  return t.xPos = n.x, t.yPos = n.y, t.foregroundColor = n.fontColor, n.shape && (t.shapeHint = n.shape), n.svgContent && (t.svgString = n.svgContent), t;
}
function of(n) {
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
function rf(n) {
  return {
    // Persist the association id so parallel edges (`A->B~2`) survive a save/reload
    // round-trip instead of collapsing back onto the canonical `A->B` and deduping.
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
function af(n) {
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
const to = Object.freeze({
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
}), eo = Object.freeze({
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
function qn() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
function cf(n, t) {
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
        capabilities: i === !0 ? eo : { ...eo, ...i }
      };
  }
  return null;
}
function lf(n, t, e = 0) {
  let i = null;
  for (const s of t) {
    const o = s?.options;
    if (!o) continue;
    const r = o.width || 0, a = o.height || 0, c = (o.x || 0) + r / 2, l = (o.y || 0) + a / 2;
    let h = n.x - c, d = n.y - l;
    const u = o.rotate?.rotationAngle || 0;
    if (u) {
      const f = -u * Math.PI / 180, p = h * Math.cos(f) - d * Math.sin(f), m = h * Math.sin(f) + d * Math.cos(f);
      h = p, d = m;
    }
    Math.abs(h) > r / 2 + e || Math.abs(d) > a / 2 + e || (!i || hf(s, i)) && (i = s);
  }
  return i;
}
function hf(n, t) {
  const e = n.svgGroup?.node, i = t.svgGroup?.node;
  return !e || !i || typeof i.compareDocumentPosition != "function" ? !0 : (i.compareDocumentPosition(e) & 4) !== 0;
}
const ae = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0"
}), no = 0.3, df = 0.5, uf = /(?<=[/.\-_?&=#])(?=.)/u;
function ff(n, t, e) {
  if (!n) return { text: n, lines: [], scale: 1 };
  const i = Math.max(1, t), s = i / no, o = (d) => {
    const u = [];
    let f = "";
    for (const p of d)
      f && e(f + p) > i ? (u.push(f), f = p) : f += p;
    return f && u.push(f), u;
  }, r = String(n).split(`
`).map((d) => {
    const u = [];
    for (const f of d.split(/\s+/).filter(Boolean)) {
      if (e(f) <= i / df) {
        u.push({ text: f, joined: !1 });
        continue;
      }
      const m = f.split(uf).filter(Boolean);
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
  ), c = Math.min(Math.max(i, a), s), l = Math.max(no, Math.min(1, i / c)), h = [];
  for (const d of r) {
    if (!d.length) {
      h.push("");
      continue;
    }
    let u = "";
    for (const f of d) {
      const p = u ? f.joined ? u + f.text : `${u} ${f.text}` : f.text;
      u && e(p) > c ? (h.push(u), u = f.text) : u = p;
    }
    u && h.push(u);
  }
  return { text: h.join(`
`), lines: h, scale: l };
}
const oa = 1.3, xn = (n, t, e) => typeof n == "number" && Number.isFinite(n) && n >= t && n <= e;
function us(n) {
  if (n === "bold") return "bold";
  const t = typeof n == "number" ? n : typeof n == "string" && /^\d{3}$/.test(n.trim()) ? Number(n) : NaN;
  return !Ur.includes(t) || t === 400 ? null : String(t);
}
function ra(n) {
  return xn(n.lineHeight, Yt.lineHeightMin, Yt.lineHeightMax) ? n.lineHeight : oa;
}
function aa(n) {
  return xn(n.letterSpacing, Yt.letterSpacingMin, Yt.letterSpacingMax) ? n.letterSpacing : 0;
}
function pf(n, t) {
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
function mf(n, t, e) {
  const i = us(n.fontWeight);
  return `${n.fontStyle === "italic" ? "italic " : ""}${i ? `${i} ` : ""}${t}px ${e}`;
}
function io(n, t) {
  if (!n) return;
  const e = aa(t);
  n.attr({
    "font-weight": us(t.fontWeight),
    "font-style": t.fontStyle || null,
    "letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
  });
  const i = n.node, s = t.numeric === "tabular" ? "tabular-nums" : "";
  i?.style && (s || i.style.fontVariantNumeric) && (i.style.fontVariantNumeric = s, !s && typeof i.getAttribute == "function" && !i.getAttribute("style") && i.removeAttribute("style"));
  const o = ra(t), r = Number(n.dom?.leading ?? oa);
  typeof n.leading == "function" && Math.abs(r - o) > 1e-9 && n.leading(o);
}
const gf = {
  fontWeight: (n) => typeof n == "number" && Ur.includes(n),
  fontStyle: (n) => vu.includes(n),
  letterSpacing: (n) => xn(n, Yt.letterSpacingMin, Yt.letterSpacingMax),
  lineHeight: (n) => xn(n, Yt.lineHeightMin, Yt.lineHeightMax),
  textTransform: (n) => xu.includes(n),
  numeric: (n) => _u.includes(n)
};
function yf(n, t) {
  const e = t?.data || {}, i = n?.nodes?.one?.(e.id);
  if (i) {
    for (const [s, o] of Object.entries(gf)) {
      if (!(s in e)) continue;
      const r = e[s];
      r == null ? delete i.options[s] : o(r) && (i.options[s] = r);
    }
    i.applyTextStyle?.();
  }
}
const bf = /^[a-z][a-z0-9-]{0,23}$/, wf = /^[A-Za-z0-9_-]{1,64}$/, vf = /^[a-z0-9-]{1,40}$/;
function ca(n) {
  const t = qd();
  if (t) {
    n(t);
    return;
  }
  jd().then(n, (e) => console.warn("[slatebox] could not load the artwork drawing", e));
}
function xf(n) {
  ca((t) => {
    n?.isRemoved || t.drawArtwork(n);
  });
}
function la(n) {
  const t = n?.svgGroup?.node;
  if (!t || typeof t.setAttribute != "function") return;
  const e = n.options || {}, i = (r, a) => {
    a !== null ? t.setAttribute(r, a) : typeof t.hasAttribute == "function" && t.hasAttribute(r) && t.removeAttribute(r);
  };
  i("data-sb-role", Yr.includes(e.sbRole) ? e.sbRole : null);
  const s = e.sbPart, o = s && typeof s == "object" && wf.test(String(s.section)) && vf.test(String(s.slot));
  i("data-sb-section", o ? String(s.section) : null), i("data-sb-slot", o ? String(s.slot) : null), i("data-sb-index", o && Number.isInteger(s.index) ? String(s.index) : null), i("data-sb-accent", typeof e.sbAccent == "string" && bf.test(e.sbAccent) ? e.sbAccent : null);
}
function _f(n, t) {
  const e = t?.data || {}, i = n?.nodes?.one?.(e.id);
  if (i) {
    if (e.svgContent == null || e.artwork == null) {
      if (!i.options.artwork) return;
      i.nestedSvg?.remove?.(), i.nestedSvg = void 0, delete i.options.svgContent, delete i.options.artwork;
      return;
    }
    ca((s) => {
      i.isRemoved || s.applyArtworkData(i, e);
    });
  }
}
const jn = /* @__PURE__ */ new Map(), Cf = 4, Sf = 56, Af = 900, on = ["top", "right", "bottom", "left"], Mf = {
  top: "Add connected note above",
  right: "Add connected note to the right",
  bottom: "Add connected note below",
  left: "Add connected note to the left"
};
function Ef(n, t, e = 8) {
  const { x: i, y: s, width: o, height: r } = n, a = [i, i + o / 2, i + o], c = [s, s + r / 2, s + r];
  let l = i, h = s, d = e, u = e;
  for (const f of t) {
    const p = [f.x, f.x + f.width / 2, f.x + f.width], m = [f.y, f.y + f.height / 2, f.y + f.height];
    for (const g of a)
      for (const y of p) {
        const b = Math.abs(g - y);
        b < d && (d = b, l = i + (y - g));
      }
    for (const g of c)
      for (const y of m) {
        const b = Math.abs(g - y);
        b < u && (u = b, h = s + (y - g));
      }
  }
  return { x: l, y: h };
}
function so(n) {
  return us(n);
}
function Tf(n, t = 1.3) {
  const e = String(n ?? "").trim().toLowerCase();
  let i = typeof n == "number" ? n : parseFloat(e);
  return typeof n != "number" && e.endsWith("pt") && (i = i * 4 / 3), (Number.isFinite(i) && i > 0 ? i : 14) * t;
}
class fs {
  /**
   * Creates a new diagram node.
   *
   * Nodes support two mutually exclusive content types: text content (default)
   * and SVG content (when `options.svgContent` is set). The node is created
   * asynchronously — await `node.ready` before using sub-modules.
   *
   * @param options - Node configuration (position, size, shape, text, colors, etc.)
   * @param slate  - The parent Slate instance
   *
   * @example
   * ```ts
   * const node = slate.addNode({
   *   x: 100, y: 100, width: 120, height: 80,
   *   text: 'Hello', shape: 'rectangle', backgroundColor: '#4ecdc4'
   * });
   * await node.ready;
   * node.setRotation(45);
   * ```
   */
  constructor(t, e) {
    this.connectionHandles = {}, this.connectionHandlesVisible = !1, this._connHandleHideTimer = null, this._connHandlesPinned = !1, this.isDragging = !1, this.wasSelectedBeforeDrag = !1, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this._handlesHiddenForDrag = !1, this._groupDragSiblings = [], this._governed = null, this._governanceApplied = !1, this._glide = null, this._lastClickTime = 0, this._initFailed = !1, this._destroyed = !1, this._removed = !1, this.announcedByCreator = !1, this._svgViewboxTimeoutId = null, this._dragEndTimeoutId = null, this._previewViewboxTimeoutId = null, this.id = t.id || this.generateId(), this.slate = e, this.id, this.options = {
      x: 50,
      y: 50,
      width: 100,
      height: 60,
      text: "Node",
      fontSize: ae.fontSize,
      fontFamily: ae.fontFamily,
      fontColor: ae.fontColor,
      textOpacity: 1,
      textXAlign: "center",
      textYAlign: "middle",
      backgroundColor: ae.backgroundColor,
      borderColor: ae.borderColor,
      borderWidth: ae.borderWidth,
      allowDrag: !0,
      isLocked: !1,
      shape: "rectangle",
      isCategory: !1,
      // The style bar leaves a control off a note whose flag is false.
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
    }, Js(this.options), this.ready = new Promise((i, s) => {
      this._resolveReady = i, this._rejectReady = s;
    }), this.id, this.createAsync();
  }
  /** True once the note has been taken off its slate (deleted, or replaced by undo, redo or a load). */
  get isRemoved() {
    return this._removed;
  }
  generateId() {
    return "node_" + Math.random().toString(36).substr(2, 9);
  }
  async createAsync() {
    this.id;
    try {
      const t = await this.slate.getViewportAsync();
      if (this.id, this._removed) {
        this._resolveReady();
        return;
      }
      this.svgGroup = t.group(), this.svgGroup.attr("data-node-id", this.id), this.svgGroup.node.setAttribute("tabindex", "0"), this.svgGroup.node.setAttribute("role", "button"), this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "move"), this.wireConnectionHandleHover(), this.id, this.svgGroup, this.finishCreate();
    } catch (t) {
      console.error("NODE_DEBUG: Error in createAsync for", this.id, t), this._initFailed = !0, this._rejectReady(t);
    }
  }
  finishCreate() {
    this.id, la(this);
    const t = !!this.options.svgContent;
    if (this.id, t && (this.options.backgroundColor = "none", this.options.borderWidth = 0, this.id), this.id, this.createBackground(), t ? this.id : (this.id, this.createText()), this.id, this.options.x, this.options.y, this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
      xf(this);
    else if (this.options.svgContent) {
      const s = this.options.width, o = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg = this.svgGroup.nested().size(s, o).move(r, a), this.nestedSvg.svg(this.options.svgContent), this._svgViewboxTimeoutId = setTimeout(() => {
        if (this._destroyed || !this.nestedSvg) return;
        const c = this.nestedSvg.children()[0];
        if (c) {
          let l = c.bbox();
          (l.width <= 0 || l.height <= 0) && (l = this.calculatePathBounds(this.options.svgContent, s, o)), l.width > 0 && l.height > 0 ? (this.nestedSvg.viewbox(l.x, l.y, l.width, l.height), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"), `${l.x}${l.y}${l.width}${l.height}`) : (this.nestedSvg.viewbox(0, 0, 24, 24), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"));
        }
      }, 10);
    }
    const e = { ...this.options.resizeRotate };
    this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new Md(this, e), this.connector = new Td(this, this.options.connector), this.relationships = new kd(this), this.images = new Rd(this);
    const i = Xd();
    i && (this.media = new i.MediaNote(this)), this.editor = new eu(this), this.links = new nu(this), this.filters = new Vu(this), this.menu = new Qu(this), this.options.image && this.images.set(
      this.options.image,
      this.options.imageOrigWidth,
      this.options.imageOrigHeight
    ), this.options.filters?.vect && this.filters.apply(this.options.filters.vect, "vect"), this.options.filters?.text && this.filters.apply(this.options.filters.text, "text"), this.options.animations?.vect && this.filters.applyAnimation(this.options.animations.vect, "vect"), this.options.animations?.text && this.filters.applyAnimation(this.options.animations.text, "text"), this.options.allowDrag && !this.options.isLocked && this.makeDraggable(), this.setupSelectionBehavior(), typeof this.options.customRender == "function" && this.options.customRender(this.svgGroup, this.options), t || this.centerTextInitial(), this.options.rotate?.rotationAngle && this.applyPositionAndRotation(), this.id, this.svgGroup.node.setAttribute("aria-label", this.options.text || "Unnamed node");
    try {
      this.slate.markersContainer?.front?.();
    } catch {
    }
    this.updateLinkIndicator(), this.options.media && (this.media ? this.media.render() : Wd().then((s) => {
      this._destroyed || this.media || (this.media = new s.MediaNote(this), this.options.media && this.media.render());
    }).catch((s) => console.warn("NODE: the video note could not load", s))), this.applyGovernance(), this.slate.keepLinesUnderNotes?.(), this._resolveReady();
  }
  updateLinkIndicator() {
    try {
      this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
      const t = this.options.link;
      if (!t?.show || !t.data) return;
      const e = this.options.width || 0, i = this.options.height || 0, s = 12;
      let o = e - s - 3, r = s + 3;
      const a = this.options.shape;
      this.contentPath || this.nestedSvg ? (o = e * 0.72, r = i * 0.28) : (a === "circle" || a === "ellipse") && (o = e * 0.85, r = i * 0.15);
      const c = this.slate?.options?.events ?? {}, l = (g) => {
        try {
          const y = typeof g == "function" ? g({ ...t }) : null;
          return typeof y == "string" ? y.trim() : "";
        } catch {
          return "";
        }
      }, h = this.svgGroup.group();
      h.node.setAttribute("class", "node-link-badge"), h.node.setAttribute("style", "cursor:pointer"), h.node.setAttribute("role", "link"), h.node.setAttribute("tabindex", "0"), h.node.setAttribute("aria-label", l(c.linkLabel) || "Open link");
      let d = s;
      try {
        d = Math.max(s, Number(c.linkHitRadius?.()) || s);
      } catch {
        d = s;
      }
      d > s && h.circle(d * 2).move(o - d, r - d).fill("transparent").attr({ "pointer-events": "all", class: "node-link-badge-hit" }), h.circle(s * 2).move(o - s, r - s).fill("#2d6cdf").stroke({ color: "#fff", width: 1.5 });
      const f = document.createElementNS("http://www.w3.org/2000/svg", "text");
      f.setAttribute("x", String(o)), f.setAttribute("y", String(r)), f.setAttribute("text-anchor", "middle"), f.setAttribute("dominant-baseline", "central"), f.setAttribute("font-family", "sans-serif"), f.setAttribute("font-size", "15"), f.setAttribute("font-weight", "bold"), f.setAttribute("fill", "#fff"), f.setAttribute("pointer-events", "none"), f.textContent = l(c.linkGlyph).slice(0, 2) || "↗", h.node.appendChild(f);
      let p = 0;
      const m = (g) => {
        g.stopPropagation(), g.preventDefault?.();
        const y = typeof performance < "u" ? performance.now() : Date.now();
        y - p < 350 || (p = y, this.links?.navigate(g));
      };
      h.on("pointerdown", (g) => {
        g.stopPropagation();
      }), h.on("pointerup", m), h.on("click", m), h.on("keydown", (g) => {
        (g.key === "Enter" || g.key === " ") && m(g);
      }), this._linkBadge = h;
    } catch {
    }
  }
  createBackground() {
    this.id, this.options.shape;
    const {
      width: t,
      height: e,
      backgroundColor: i,
      borderColor: s,
      borderWidth: o,
      borderStyle: r,
      borderOpacity: a,
      shape: c,
      vectorPath: l,
      opacity: h
    } = this.options, d = { color: s, width: o }, u = this.borderDashArray();
    u !== "none" && (d.dasharray = u), a !== void 0 && (d.opacity = a);
    const f = Wn(c, l);
    if (f) {
      const p = this.svgGroup.nested().size(t, e);
      String(l || c || "").toLowerCase() !== "circle" && p.node.setAttribute("preserveAspectRatio", "none");
      const g = Xn(f, t, e), y = p.path(g ? g.path : f.path).fill(i).stroke(d);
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
          const b = y.bbox();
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
      switch (this.contentPath = void 0, c) {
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
    i && String(i).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, i), na(this), this.id, this.backgroundRect;
  }
  /**
   * Change the node's shape at runtime (U5). `shape` may be a named shape or a
   * raw SVG path string. Removes the old shape element, re-renders the new one
   * behind the text/content, and re-binds selection so resize/rotate follow the
   * new shape. No-op for SVG-content nodes.
   */
  setShape(t, e) {
    if (!this.svgGroup || this.nestedSvg) return;
    const i = !!this.resizeRotate && this.resizeRotate.isEnabled();
    try {
      i && this.resizeRotate.disable();
    } catch {
    }
    try {
      mu(this.backgroundRect);
    } catch {
    }
    this.backgroundRect = void 0, this.contentPath = void 0;
    try {
      this.resizeTarget?.remove?.();
    } catch {
    }
    this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, Js(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground();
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
    this.id;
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
      "font-weight": so(this.options.fontWeight)
    }), io(this.textElement, this.options), this.id, this.textElement, this.centerText(), this.fitHeightToText();
  }
  /**
   * Apply the node's fill opacity (options.opacity) to the shape element. Mirrors
   * what createBackground does on load, for the edit path (color pane opacity
   * slider), which otherwise only updated options.
   */
  applyOpacity() {
    const t = this.contentPath ?? this.backgroundRect;
    t?.opacity && this.options.opacity !== void 0 && t.opacity(this.options.opacity);
  }
  /**
   * Re-apply font (size / family / color / opacity) from options to the text
   * element and re-center for alignment. The text pane sends font changes via
   * onNodeTextChanged; without this they only updated options, never the render.
   */
  applyTextStyle() {
    if (!this.textElement) return;
    const { fontSize: t, fontFamily: e, fontColor: i, fontStyle: s, textOpacity: o } = this.options;
    this.textElement.font({
      family: e,
      size: t,
      fill: i,
      opacity: o
    }), this.textElement.attr("font-style", s || null), this.textElement.attr("font-weight", so(this.options.fontWeight)), io(this.textElement, this.options), this.options.text && this.textElement.text(this.wrapTextToWidth(this.options.text)), this.centerText();
  }
  /**
   * "Snap to neighbors" (Miro smart-align): nudge (x, y) so one of this node's
   * edges or center lines up with a nearby node's matching edge/center. Gated by
   * the caller on viewPort.snapToObjects.
   */
  snapToNeighbors(t, e) {
    const i = {
      x: t,
      y: e,
      width: this.options.width || 0,
      height: this.options.height || 0
    }, s = this.slate.nodes.allNodes.filter((o) => o !== this).map((o) => ({
      x: o.options.x || 0,
      y: o.options.y || 0,
      width: o.options.width || 0,
      height: o.options.height || 0
    }));
    return Ef(i, s);
  }
  /**
   * Word-wrap `text` to the node's inner width, returning it with newlines
   * inserted at break points (SVG.js renders one tspan per line). Explicit
   * newlines are preserved; a single word longer than the width stays on its own
   * line rather than being split mid-word. Falls back to a character estimate
   * when canvas measurement isn't available.
   */
  /**
   * Fraction of the bounding box usable for text, by shape. Tapering shapes
   * (diamond, triangle, star) have a much smaller INSCRIBED area than their
   * bounding box, so text laid out to the full width spills past the angled
   * edges (e.g. a diamond's usable width is roughly half its bbox). Rectangles
   * use the full box. Applied to BOTH wrap width and fit scale so text wraps +
   * shrinks to stay inside the actual shape, not just its bounding rect.
   */
  /**
   * A custom outline (a shape from slateboxjs/shapes): `shape: "custom"` with
   * a raw path and at least one of the options every writer stores with it
   * (fillRule, textBox, shapeRef). Older raw-path notes (quick-add shapes,
   * theme outlines, icons, comments, v1 "custom" icon notes) carry none of
   * them and keep their old behaviour: grow to fit text, the inset text box,
   * the scaled border.
   */
  isCustomShape() {
    const t = this.options;
    return t.shape !== "custom" || !/^[Mm]/.test(String(t.vectorPath || "").trim()) ? !1 : t.fillRule === "evenodd" || t.fillRule === "nonzero" || t.textBox !== void 0 || !!t.shapeRef;
  }
  /**
   * Where text sits, in node pixels. A custom outline uses its stored text box
   * (or one measured once from its path); a named shape keeps its centred
   * inset; anything else gets the full box.
   */
  textArea() {
    const t = this.options.width || 100, e = this.options.height || 60;
    if (this.isCustomShape()) {
      let s = this.options.textBox;
      if (s === void 0) {
        const r = String(this.options.vectorPath || this.options.shape || "");
        jn.has(r) || jn.set(r, Ou(r, this.options.fillRule || "nonzero")), s = jn.get(r);
      }
      const o = s && [s.x, s.y, s.w, s.h].every((r) => typeof r == "number" && Number.isFinite(r)) ? s : { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
      return this.insetArea({ x: o.x * t, y: o.y * e, w: o.w * t, h: o.h * e, custom: !0 });
    }
    const i = this.shapeTextInset();
    return this.insetArea({ x: t * (1 - i) / 2, y: e * (1 - i) / 2, w: t * i, h: e * i, custom: !1 });
  }
  /**
   * The box text is placed in: a custom outline's text area, otherwise the
   * whole box; either one narrowed by options.textInset.
   */
  placeArea() {
    const t = this.textArea();
    return t.custom ? t : this.insetArea({ x: 0, y: 0, w: this.options.width || 100, h: this.options.height || 60, custom: !1 });
  }
  /** An area narrowed by the note's text inset (each side a share of the area). */
  insetArea(t) {
    const e = this.textInsetSides(), i = 1 - e.left - e.right, s = 1 - e.top - e.bottom;
    return { ...t, x: t.x + t.w * e.left, y: t.y + t.h * e.top, w: t.w * i, h: t.h * s };
  }
  /** The note's text inset (options.textInset), each side clamped to 0-0.45. */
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
  wrapTextToWidth(t) {
    if (this._textFitScale = 1, !t) return t;
    const e = Math.max(24, this.textArea().w - 14), i = this.options.fontSize || 14, s = this.options.fontFamily || "sans-serif";
    let o = null;
    try {
      o = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), o && (o.font = mf(this.options, i, s));
    } catch {
      o = null;
    }
    const r = aa(this.options) * i, a = (l) => (o ? o.measureText(l).width : l.length * i * 0.55) + r * Array.from(l).length;
    t = pf(t, this.options.textTransform);
    const c = ff(t, e, a);
    return this._textFitScale = c.scale, c.text;
  }
  /**
   * Grow the node's height so wrapped text fits inside it (Miro-style: nodes
   * grow to fit typed content). Only ever grows — never shrinks — to avoid
   * jumpiness when text is removed. Derived from the text, so it's re-applied on
   * load without needing to be persisted separately. No-op in headless tests
   * where getBBox is unavailable.
   */
  fitHeightToText() {
    if (!this.textElement || this.nestedSvg || this.isCustomShape()) return;
    let t = 0;
    try {
      t = this.textElement.node.getBBox?.()?.height || 0;
    } catch {
      return;
    }
    if (!t) return;
    const e = Math.min(1, Math.max(0.3, Number(this._textFitScale) || 1)), i = Math.ceil(t * e) + 14;
    i > (this.options.height || 0) + 1 && this.setSize(this.options.width || 100, i);
  }
  /** Position the text element within the background shape based on alignment settings. */
  centerText() {
    if (!this.textElement) return;
    sa(this.options);
    const { width: t, height: e, textXAlign: i, textYAlign: s, textOffset: o } = this.options, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0, c = this.placeArea(), l = r + c.x, h = a + c.y, d = c.w, u = c.h;
    let f = l + d / 2 + (o?.x || 0), p = h + u / 2 + (o?.y || 0);
    switch (i) {
      case "left":
        f = l + 5 + (o?.x || 0), this.textElement.attr("text-anchor", "start");
        break;
      case "right":
        f = l + d - 5 + (o?.x || 0), this.textElement.attr("text-anchor", "end");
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
      const g = (m - 1) * Tf(this.options.fontSize, ra(this.options));
      p -= s === "bottom" ? g : g / 2;
    }
    this.textElement.attr({ x: f, y: p }), this.fitTextToNode();
  }
  /**
   * Shrink the rendered text to fit within the node bounds (Miro shape behavior).
   * Applies a uniform scale transform about the text's aligned edge; never grows
   * beyond 1 (the set size) and never shrinks below a readable floor.
   */
  fitTextToNode() {
    if (!this.textElement || this.nestedSvg) return;
    const t = this.textElement;
    try {
      t.attr("transform", null);
    } catch {
      return;
    }
    let e;
    try {
      e = t.node.getBBox();
    } catch {
      return;
    }
    if (!e || e.width <= 0 || e.height <= 0) return;
    const i = this.textArea(), s = i.w - 12, o = i.h - 10;
    if (s <= 0 || o <= 0) return;
    let r = Math.min(s / e.width, o / e.height);
    if (r >= 0.999) return;
    r = Math.max(r, 0.3);
    const { textXAlign: a, textYAlign: c } = this.options, l = a === "left" ? e.x : a === "right" ? e.x + e.width : e.x + e.width / 2, h = c === "top" ? e.y : c === "bottom" ? e.y + e.height : e.y + e.height / 2;
    try {
      t.attr(
        "transform",
        `translate(${l} ${h}) scale(${r.toFixed(
          4
        )}) translate(${-l} ${-h})`
      );
    } catch {
    }
  }
  makeDraggable() {
    this.svgGroup.draggable(), this.svgGroup.on("beforedrag.node", (t) => {
      const e = this.slate, i = !!e.isReadOnly?.(), s = i ? null : this.slate.governanceOf?.(this);
      if (!(!i && !s) && (i || !s?.capabilities.canMove || e.options?.enabled === !1 || e.isCommentOnly?.())) {
        t.preventDefault?.();
        const o = t.detail?.event;
        o?.type === "mousedown" && !this.editor?.isInlineEditing?.() && o.preventDefault?.();
      }
    }), this.svgGroup.on("dragstart.node", (t) => {
      this.id, this.toFront(!1);
      const e = this.slate.getSelectedNodes().includes(this), i = t.detail?.event || t, s = i?.ctrlKey || i?.metaKey || i?.shiftKey;
      e ? this.id : (this.id, this.slate.selectNodes([this], s)), this.isDragging = !0, this.wasSelectedBeforeDrag = !0, this._handlesHiddenForDrag = !1;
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
        const a = this.slate.getSelectedNodes?.() || [];
        if (a.length > 1 && a.includes(this))
          for (const c of a)
            c !== this && this._groupDragSiblings.push({
              node: c,
              x: c.options.x ?? 0,
              y: c.options.y ?? 0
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
        const d = this.slate.getZoom?.() || 1, u = (e.x - this._dragStartPointer.x) / d, f = (e.y - this._dragStartPointer.y) / d;
        this.options.x = this.preDragPosition.x + u, this.options.y = this.preDragPosition.y + f;
        let p = u, m = f;
        const g = this.slate.grid?.snapPoint?.(
          this.options.x,
          this.options.y
        );
        if (g && (this.options.x = g.x, this.options.y = g.y, p = g.x - this.preDragPosition.x, m = g.y - this.preDragPosition.y), this.slate.options.viewPort?.snapToObjects) {
          const y = this.snapToNeighbors(this.options.x, this.options.y);
          this.options.x = y.x, this.options.y = y.y, p = this.options.x - this.preDragPosition.x, m = this.options.y - this.preDragPosition.y;
        }
        for (const y of this._groupDragSiblings)
          y.node.options.x = y.x + p, y.node.options.y = y.y + m, y.node.applyPositionAndRotation();
      }
      const i = this._groupDragSiblings;
      if (this._groupDragSiblings = [], !i.length && this.preDragPosition && e) {
        const d = { ...this.preDragPosition }, f = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5 ? this.slate.offerFreeDrop?.(this, this.slate.clientToWorld(e), d) : null;
        if (f) {
          this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, f === "refused" && this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, qn() ? 0 : 180), this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      if (i.length && this.preDragPosition && e) {
        const d = { ...this.preDragPosition }, u = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5, f = [d, ...i.map((m) => ({ x: m.x, y: m.y }))], p = u ? this.slate.offerFreeGroupDrop?.([this, ...i.map((m) => m.node)], this.slate.clientToWorld(e), f) : null;
        if (p) {
          if (this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, p === "refused") {
            const m = qn() ? 0 : 180;
            this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, m);
            for (const g of i) g.node.isOnSlate() && g.node.position(g.x, g.y, void 0, void 0, m);
          }
          this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      const s = this.preDragPosition, o = 0.5, r = this.options.x ?? 0, a = this.options.y ?? 0, c = !s || Math.abs(r - s.x) > o || Math.abs(a - s.y) > o, l = i.some(
        (d) => Math.abs((d.node.options.x ?? 0) - d.x) > o || Math.abs((d.node.options.y ?? 0) - d.y) > o
      ), h = c || l;
      this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this.applyPositionAndRotation(), h && this.slate.broadcast?.("onNodesMove", {
        nodeOptions: [
          yt(this.options),
          ...i.map((d) => yt(d.node.options))
        ]
      }), this.settleAfterDrag();
    }), this.svgGroup.on("dragmove.node", (t) => {
      if (this.isDragging = !0, this.hideHandlesForDrag(), this._governed) {
        t.preventDefault?.();
        return;
      }
      const e = this.pointerFromDragEvent(t);
      if (e && this._dragStartPointer && this.preDragPosition) {
        t.preventDefault?.();
        const i = this.slate.getZoom?.() || 1, s = (e.x - this._dragStartPointer.x) / i, o = (e.y - this._dragStartPointer.y) / i;
        this.options.x = this.preDragPosition.x + s, this.options.y = this.preDragPosition.y + o;
        let r = s, a = o;
        const c = this.slate.grid?.snapPoint?.(
          this.options.x,
          this.options.y
        );
        if (c && (this.options.x = c.x, this.options.y = c.y, r = c.x - this.preDragPosition.x, a = c.y - this.preDragPosition.y), this.slate.options.viewPort?.snapToObjects) {
          const l = this.snapToNeighbors(this.options.x, this.options.y);
          this.options.x = l.x, this.options.y = l.y, r = this.options.x - this.preDragPosition.x, a = this.options.y - this.preDragPosition.y;
        }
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
  /**
   * After any drag (ordinary or governed) ends: tell a drag from a click, keep the
   * note selected, and put its handles back at the new position.
   */
  /**
   * A selected note glided back to where its drag began (a host refused the drop): its outline,
   * handles and plugs are drawn again round where it now is.
   */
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
        this.slate.getSelectedNodes().includes(this) ? (this.id, this.slate.updateSelectionResizeRotate()) : (this.id, this.slate.selectNodes([this], !1)), this.slate.notifyNodeChanged(this), this._connHandlesPinned && this.showConnectionHandles();
      }, 10);
    }
  }
  // ─── Governed drags (host drag policy) ─────────────────────────────
  /** Whether this note is still one of the slate's notes (remove() does not mark it destroyed). */
  isOnSlate() {
    return this.slate?.nodes?.one?.(this.id) === this;
  }
  /**
   * Show what a host policy allows on this note: a grab cursor on a note that may
   * be dragged, a plain one on a note that may not, and no pointer input, focus or
   * accessibility role at all on decoration. Ordinary notes are left untouched.
   */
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
  /** The press that may become a governed drag. Nothing is asked of the policy yet. */
  beginGovernedDrag(t, e) {
    const i = e?.detail?.event ?? e, s = this.pointerFromDragEvent(e) ?? { x: 0, y: 0 }, o = typeof i?.type == "string" && i.type.indexOf("touch") === 0 ? "touch" : "mouse", r = (f) => this.cancelGovernedDrag(f), a = (f) => {
      f.key === "Escape" && this._governed?.started && (f.preventDefault(), f.stopPropagation(), r("escape"));
    }, c = () => r("pointercancel"), l = () => r("touchcancel"), h = () => r("blur"), d = (f) => {
      this._governed && this.moveGovernedDrag(this._governed, f);
    }, u = o === "touch" ? "touchmove" : "mousemove";
    window.addEventListener(u, d, !0), window.addEventListener("keydown", a, !0), window.addEventListener("blur", h), o === "touch" ? window.addEventListener("touchcancel", l, !0) : window.addEventListener("pointercancel", c, !0), this._governed = {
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
        window.removeEventListener(u, d, !0), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", h), window.removeEventListener("touchcancel", l, !0), window.removeEventListener("pointercancel", c, !0);
      }
    }, this.slate._governedDragNode = this;
  }
  moveGovernedDrag(t, e) {
    const i = this.pointerFromDragEvent(e);
    if (!i || t.refused) return;
    const s = { clientX: i.x, clientY: i.y, pointerType: t.pointerType };
    if (!t.started) {
      if (Math.hypot(i.x - t.startClient.x, i.y - t.startClient.y) < Cf) return;
      let r = !0;
      try {
        r = t.policy.onStart?.(this, t.startWorld, s) !== !1;
      } catch (c) {
        console.warn("DRAG_POLICY: onStart threw; refusing the drag", c), r = !1;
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
  /** Put the held note under the pointer and let the policy know where it is. */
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
  /**
   * How fast the canvas should pan (CSS pixels a second, each axis) for a note held
   * at `gesture`: nothing in the middle of the visible canvas, faster the nearer the
   * pointer is to an edge. An edge only pulls once the pointer has travelled toward
   * it, so a note that starts beside an edge can be carried away from it in peace.
   */
  edgePanVelocity(t, e) {
    const i = this.slate.element?.getBoundingClientRect?.();
    if (!i || typeof window > "u") return { x: 0, y: 0 };
    const s = Math.max(i.left, 0), o = Math.max(i.top, 0), r = Math.min(i.right, window.innerWidth || i.right), a = Math.min(i.bottom, window.innerHeight || i.bottom), c = Math.min(Sf, (r - s) / 4, (a - o) / 4);
    if (!(c > 0)) return { x: 0, y: 0 };
    const l = (u) => {
      if (u >= c) return 0;
      const f = Math.min(1, (c - u) / c);
      return f * f * Af;
    }, h = e.clientX - t.startClient.x, d = e.clientY - t.startClient.y;
    return {
      x: (h > 0 ? l(r - e.clientX) : 0) - (h < 0 ? l(e.clientX - s) : 0),
      y: (d > 0 ? l(a - e.clientY) : 0) - (d < 0 ? l(e.clientY - o) : 0)
    };
  }
  /**
   * While a governed note is held near an edge of the visible canvas, pan the canvas
   * toward that edge so the note can be carried to a place that started off screen.
   * The note stays under the pointer and the policy hears each step as a move.
   */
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
      const c = this.slate.getZoom?.() || 1;
      this.slate.panBy({ x: a.x * r / c, y: a.y * r / c }), this.followGovernedPointer(t, t.last.gesture), t.pan = requestAnimationFrame(s);
    };
    t.pan = requestAnimationFrame(s);
  }
  /**
   * End a governed drag. With `release` the policy rules on the drop; without it
   * the drag was cancelled, which is a refusal. Either way nothing is broadcast:
   * the host persists what it accepted.
   */
  finishGovernedDrag(t, e, i = "host") {
    this._governed = null, this.slate._governedDragNode === this && (this.slate._governedDragNode = null), t.stopListening(), t.frame && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.frame), t.frame = 0, t.pan && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.pan), t.pan = 0, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null;
    let s = !1;
    const o = () => {
      s || this._destroyed || (s = !0, this.isOnSlate() && (this.svgGroup?.node?.style && this._governanceApplied && (this.svgGroup.node.style.cursor = this.slate?.governanceOf?.(this)?.capabilities.cursor ?? "grab"), this.settleAfterDrag(!0)));
    }, r = qn();
    if (t.started) {
      let a = { accept: !1 };
      if (e)
        try {
          a = t.policy.onEnd(this, e.point, e.gesture) ?? { accept: !1 };
        } catch (c) {
          console.warn("DRAG_POLICY: onEnd threw; refusing the drop", c);
        }
      else
        try {
          t.policy.onCancel?.(this, i);
        } catch (c) {
          console.warn("DRAG_POLICY: onCancel threw", c);
        }
      !this._destroyed && this.slate.nodes?.one?.(this.id) === this && (a.accept ? a.settle ? this.position(a.settle.x, a.settle.y, o, void 0, r ? 0 : 160) : o() : this.position(t.origin.x, t.origin.y, o, void 0, r ? 0 : 180), setTimeout(o, 400));
    } else
      o();
  }
  /**
   * Abandon the governed drag in progress on this note, as a refusal: the note
   * glides back to where it started and the policy's onCancel runs.
   */
  cancelGovernedDrag(t = "host") {
    const e = this._governed;
    if (!e) return !1;
    try {
      et(window, "mousemove.drag"), et(window, "touchmove.drag"), et(window, "mouseup.drag"), et(window, "touchend.drag"), this.svgGroup.remember?.("_draggable")?.init(!0);
    } catch {
    }
    return this.finishGovernedDrag(e, null, t), !0;
  }
  /**
   * Extract the pointer position in client coordinates from an svg.draggable
   * event (or a raw DOM event). svg.draggable exposes the source event at
   * event.detail.event; touch events carry it under touches/changedTouches.
   */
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
      const l = { x: t, y: e, cancelled: !1 };
      this._glide = l;
      const h = performance.now(), d = () => {
        if (this._destroyed || !this.svgGroup || l.cancelled) return;
        const u = Math.min(1, (performance.now() - h) / o), f = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        this.options.x = r + (t - r) * f, this.options.y = a + (e - a) * f, this.applyPositionAndRotation(), u < 1 ? (this.isSelected() && this.resizeRotate?.syncOverlay?.(), requestAnimationFrame(d)) : (this.options.x = t, this.options.y = e, this.applyPositionAndRotation(), this._glide === l && (this._glide = null), i && i(), this.refreshSelectionDecorations());
      };
      requestAnimationFrame(d);
    } else
      this.applyPositionAndRotation(), i && i(), this.refreshSelectionDecorations();
  }
  /** Whether this note is part of its slate's selection. */
  isSelected() {
    return !!this.slate?.selectedNodes?.includes?.(this);
  }
  /** Bring the node to the front of the SVG z-order. */
  /**
   * Raise this node to the top of the SVG z-order. When `persist` is true
   * (deliberate "bring to front"), it broadcasts + records an undo step. Pass
   * false for the transient raise on pointer-down/drag-start so a plain click
   * doesn't persist a z-order change or pollute the undo stack.
   */
  toFront(t = !0) {
    this.svgGroup.front(), t && (this.slate.nodes?.reorder?.(this.id, "front"), this.slate.broadcast?.("onNodeToFront", { id: this.id }));
  }
  /** Send the node to the back of the SVG z-order. */
  toBack(t = !0) {
    this.svgGroup.back(), this.slate.keepLinesUnderNotes?.(), t && (this.slate.nodes?.reorder?.(this.id, "back"), this.slate.broadcast?.("onNodeToBack", { id: this.id }));
  }
  /**
   * Comment-count badge (Miro-style): a small count bubble at the node's
   * top-right corner. NON-destructive — it lives in the node's SVG group (so it
   * tracks pan/zoom/position/rotation for free) and never touches the node's text
   * or fill. `resolved` picks the color (green = resolved, red = unresolved,
   * grey = unknown/empty). Pass count <= 0 (or call clearCommentBadge) to remove.
   */
  setCommentBadge(t, e = "unresolved") {
    if (this.clearCommentBadge(), !t || t < 0 || !this.svgGroup) return;
    const i = this.options.width || 100, s = this.options.height || 100, o = 11;
    let r = i - 2, a = 2;
    const c = String(
      this.options.vectorPath || this.options.shape || "rectangle"
    ).toLowerCase();
    this.nestedSvg ? (r = i * 0.72, a = s * 0.28) : c === "circle" || c === "ellipse" ? (r = i * 0.85, a = s * 0.15) : this.contentPath && c !== "rectangle" && c !== "roundedrectangle" && (r = i * 0.72, a = s * 0.28);
    const l = e === "resolved" ? "#2e7d32" : e === "empty" ? "#6b7280" : "#e5484d", h = this.svgGroup.group().addClass("comment-badge");
    h.circle(o * 2).center(r, a).fill(l).stroke({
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
  /** Remove the comment-count badge if present. */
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
  /**
   * Remove the node from the canvas (light teardown).
   * Cleans up DOM elements but does NOT disable sub-modules. Use `destroy()` for full teardown.
   */
  remove() {
    try {
      this.slate?._lineTool?.nodeId === this.id && this.slate.cancelLineTool?.();
    } catch {
    }
    this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.hideNodeCog(), this._removed = !0, this.svgGroup?.remove(), qs(this);
  }
  /**
   * Destroy the node completely, cleaning up all timers, event handlers,
   * and owned sub-modules. Pattern matches PanZoom.ts.
   */
  destroy() {
    this._destroyed = !0, this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate && this.resizeRotate.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), qs(this), this.isDragging = !1;
  }
  /** Hide the node visually (sets display:none). */
  hide() {
    this.svgGroup.hide();
  }
  /** Show the node after hide(). */
  show() {
    this.svgGroup.show();
  }
  /**
   * Set the node[s text content. No-op on SVG content nodes.
   *
   * @param text - New text string
   */
  setText(t) {
    if (!this.svgGroup && !this._removed) {
      const i = this.options.text !== t;
      this.options.text = t, i && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
      return;
    }
    if (!this.textElement) return;
    const e = this.options.text !== t;
    this.options.text = t, this.textElement.text(this.wrapTextToWidth(t)), this.centerText(), this.fitHeightToText(), this.svgGroup.node.setAttribute("aria-label", t || "Unnamed node"), e && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
  }
  /**
   * Redraw a size-aware outline (a rounded rectangle) at `width` x `height` in
   * the node's pixel space, so its corners keep their radius instead of
   * stretching with the box. A no-op for every other shape.
   */
  redrawSizedOutline(t, e) {
    const i = this.contentPath;
    if (!i || this.nestedSvg) return;
    const s = Xn(
      Wn(this.options.shape, this.options.vectorPath),
      t,
      e
    );
    if (s)
      try {
        i.plot(s.path), this.backgroundRect?.viewbox?.(s.viewBox), delete i.node.__outlineSamples, delete i.node.__outlineLen;
      } catch {
      }
  }
  /**
   * Resize the node to new dimensions. For circles, forces width === height.
   *
   * @param width  - New width
   * @param height - New height
   */
  setSize(t, e) {
    if (this.queueGeometryNotice(), this.options.shape === "circle") {
      const s = Math.min(t, e);
      t = s, e = s;
    }
    if (this.options.width = t, this.options.height = e, this.backgroundRect instanceof Ve)
      this.backgroundRect.size(t, e);
    else if (this.backgroundRect instanceof Tn) {
      const s = Math.min(t, e);
      this.backgroundRect.size(s, s), this.options.width = s, this.options.height = s;
    } else if (this.backgroundRect instanceof je)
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
    if (Xu(this), this.resizeTarget)
      try {
        this.resizeTarget.size(t, e);
      } catch {
      }
    this.textElement && this.options.text && this.textElement.text(this.wrapTextToWidth(this.options.text)), this.centerText(), this._linkBadge && this.updateLinkIndicator(), this.media?.update();
    const i = this._commentBadgeState;
    i && this.setCommentBadge(i.count, i.kind);
  }
  /**
   * Change the node[s background and/or border colors.
   *
   * @param backgroundColor - New fill color (or undefined to keep current)
   * @param borderColor     - New stroke color (or undefined to keep current)
   */
  /**
   * Apply a fill to `el` that may be a solid hex OR a v1-style "colorA-colorB"
   * gradient (slatebox.com stores gradient fills dash-separated). Without this a
   * gradient string was passed straight to SVG fill and rendered black.
   */
  applyShapeFill(t, e) {
    if (this.options.fillGradient && Vr(this, t) || !t?.fill || !e) return;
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
      ].includes(s), r = this.options.fontColor || "#000000", a = String(Yu(this.options) ?? t);
      if (o && this.textElement && a.startsWith("#") && Gr(r, a) < 3) {
        const c = is(a);
        this.options.fontColor = c;
        try {
          this.textElement.font({ fill: c });
        } catch {
        }
      }
    }
    e && (this.options.borderColor = e, i.stroke({ color: e })), (t || e) && this.slate.broadcast?.("onNodeColorChanged", {
      id: this.id,
      color: this.options.backgroundColor,
      borderColor: this.options.borderColor
    });
  }
  /**
   * Re-apply the border stroke (color / width / style / opacity) from options.
   * The app's border pane sends one { prop, val } at a time, so we repaint the
   * whole stroke from current options each change. borderStyle accepts the app's
   * symbols ('-', '.', '--.') or words ('dashed', 'dotted'); dash lengths scale
   * with the border width. No-op when there's no plain shape stroke (e.g. SVG
   * content / nested path shapes).
   */
  applyBorder() {
    const t = this.contentPath ?? this.backgroundRect;
    if (!t || typeof t.stroke != "function") return;
    const { borderColor: e, borderWidth: i, borderOpacity: s } = this.options, o = { dasharray: this.borderDashArray() };
    e && (o.color = e), i !== void 0 && (o.width = i), s !== void 0 && (o.opacity = s), t.stroke(o);
  }
  /**
   * SVG stroke-dasharray for the current borderStyle, scaled by border width.
   * Accepts the app's symbols ('-', '.', '--.') and words ('dashed', 'dotted').
   * Returns "none" for solid. Shared by createBackground (load path) and
   * applyBorder (edit path) so border style survives a reload.
   */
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
  /** Lock the node, disabling drag and resize/rotate. */
  lock() {
    this.options.isLocked = !0, this.options.allowDrag = !1, this.svgGroup.draggable && this.svgGroup.draggable(!1), this.disableResizeRotate();
  }
  /** Unlock the node, re-enabling drag and resize/rotate. */
  unlock() {
    this.options.isLocked = !1, this.options.allowDrag = !0, this.makeDraggable(), this.enableResizeRotate();
  }
  // Resize/Rotate functionality - managed by Slate
  /** Enable resize and rotate handles. Delegates to the Slate for centralized selection management. */
  enableResizeRotate() {
    this.id, this.slate.enableNodeResizeRotate(this);
  }
  /** Disable resize and rotate handles. Delegates to the Slate. */
  disableResizeRotate() {
    this.id, this.slate.disableNodeResizeRotate(this);
  }
  /** Enable resize handles only. */
  enableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: !0 });
  }
  /** Disable resize handles only. */
  disableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: !1 });
  }
  /** Enable rotate handle only. */
  enableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: !0 });
  }
  /** Disable rotate handle only. */
  disableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: !1 });
  }
  isResizeRotateEnabled() {
    return this.resizeRotate.isEnabled();
  }
  /**
   * Set the node[s rotation angle.
   *
   * @param angle - Rotation in degrees (positive = clockwise)
   */
  setRotation(t, e) {
    this.options.rotate || (this.options.rotate = { rotationAngle: 0 });
    const i = this.options.rotate.rotationAngle || 0;
    if (!!e && e > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && i !== t) {
      const o = t - i, r = performance.now(), a = () => {
        if (this._destroyed || !this.svgGroup || !this.options.rotate) return;
        const c = Math.min(1, (performance.now() - r) / e), l = c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
        this.options.rotate.rotationAngle = i + o * l, this.applyPositionAndRotation(), c < 1 ? requestAnimationFrame(a) : (this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations());
      };
      requestAnimationFrame(a);
    } else
      this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations();
  }
  /**
   * The selection ring + plug-dots are positioned from the selected shape's
   * axis-aligned box, and their MutationObserver watches the shape elements —
   * but position and rotation live on the PARENT group transform, which those
   * observers never see. Interactive drags refresh via finalizeInteraction; this
   * call covers the non-drag paths (position(), setRotation, collab
   * onNodeRotated, group rotate, SlateOperations, host API) where nothing else
   * re-positions the decorations and they would strand at the old box.
   */
  refreshSelectionDecorations() {
    const t = this.slate;
    !t || this._destroyed || t.selectedNodes?.includes?.(this) && t.queueSelectionDecorationRefresh?.();
  }
  /**
   * Set the group's transform to translate(options.x, options.y) followed by a
   * rotation around the node's visual center. The shape/text are drawn at the
   * group's local origin, so position is a pure translate and rotation must be
   * COMPOSED on top of it — replacing the matrix (as an origin:'center' rotate
   * alone does) would drop the translate and fling the node far off-screen on
   * reload. Single source of truth for the group transform.
   */
  /** Tell the slate this note's place or size changed (for a host bar over the selection). */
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
        const c = this.resizeTarget ?? this.backgroundRect, l = c ? { x: c.x(), y: c.y() } : this.svgGroup.bbox();
        l && (Math.abs(l.x) > 0.01 || Math.abs(l.y) > 0.01) && this.svgGroup.children().forEach((h) => {
          typeof h?.dmove == "function" && h.dmove(-l.x, -l.y);
        });
      } catch (c) {
        console.warn("NODE_DEBUG: child normalization failed:", c);
      }
    try {
      const c = (h) => {
        if (!h?.node?.removeAttribute) return !1;
        const d = typeof h.transform == "function" ? h.transform() : null;
        return d && Math.abs(d.rotate || 0) > 0.01 ? (h.node.removeAttribute("transform"), !0) : !1;
      }, l = c(this.textElement);
      c(this.nestedSvg), l && typeof this.centerText == "function" && this.centerText();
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
  /** Rotate the parent once. Text, image fills, custom paths and badges all follow. */
  applyInteractionRotation(t) {
    this.options.rotate = { ...this.options.rotate, rotationAngle: t }, this.applyPositionAndRotation(!1);
  }
  /** Normalize the plugin's local resize offset after its last mouse/touch frame. */
  finalizeInteraction() {
    this.applyPositionAndRotation(), this.textElement && this.centerText(), this.slate?.getSelectedNodes().includes(this) && (this.resizeRotate?.syncOverlay(), this.updateConnectionHandlePositions(), this.showNodeCog());
  }
  /**
   * Get the current rotation angle. Reads from options.rotate first,
   * then falls back to svgGroup transform and backgroundRect transform.
   *
   * @returns Rotation angle in degrees
   */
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
  // Connector functionality
  /** Enable the node[s connector so it can form connections to other nodes. */
  enableConnector() {
    this.connector.enable();
  }
  /**
   * Enable connector with interactive features (selectable, draggable lines).
   *
   * @param makeInteractiveCallback - Optional callback after interactive features are set up
   */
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
  /** Disable the node[s connector and remove all connections. */
  disableConnector() {
    this.connector.disable();
  }
  /**
   * Create a connection line from this node to a target node.
   *
   * @param targetNode - The node to connect to
   * @param connectionOptions - Line color, width, type, etc.
   * @returns The connection object
   *
   * @example
   * ```ts
   * node1.connectTo(node2, { lineColor: '#e94560', lineWidth: 3, type: 'curved' });
   * ```
   */
  connectTo(t, e) {
    return this.connector.connectTo(t, e);
  }
  disconnectFrom(t) {
    return this.connector.disconnectFrom(t);
  }
  disconnectAll() {
    this.connector.disconnectAll();
  }
  /** @returns All connection objects for this node. */
  getConnections() {
    return this.connector.getConnections();
  }
  /**
   * Get a specific connection by target node ID.
   *
   * @param targetNodeId - The target node[s ID
   * @returns The connection object or null if not found
   */
  getConnection(t) {
    return this.connector.getConnection(t);
  }
  isConnectorEnabled() {
    return this.connector.isEnabled();
  }
  centerTextInitial() {
    this.centerText();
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
      const a = parseInt(o[1]), c = parseInt(r[1]);
      if (!isNaN(a) && !isNaN(c))
        return { x: 0, y: 0, width: a, height: c };
    }
    return { x: 0, y: 0, width: 24, height: 24 };
  }
  // Selection Management
  setupSelectionBehavior() {
    this.svgGroup.on("dblclick", (i) => {
      this.isResizeRotateHandle(i.target) || this.handleDoubleClickEdit();
    });
    let t = null;
    const e = 5;
    this.svgGroup.on("pointerdown", (i) => {
      this.isResizeRotateHandle(i.target) || (t = {
        x: i.clientX || i.detail?.x || 0,
        y: i.clientY || i.detail?.y || 0
      });
    }), this.svgGroup.on("pointerup", (i) => {
      if (this.isResizeRotateHandle(i.target)) {
        t = null;
        return;
      }
      if (t) {
        const s = {
          x: i.clientX || i.detail?.x || 0,
          y: i.clientY || i.detail?.y || 0
        };
        if (Math.sqrt(
          Math.pow(s.x - t.x, 2) + Math.pow(s.y - t.y, 2)
        ) <= e)
          if (this.id, this.media?.hasMedia() && this.slate.isReadOnly?.())
            this.media.play();
          else if (this.links?.hasLink?.() && this.slate.isReadOnly?.())
            this.links.navigate(i);
          else {
            const r = i.ctrlKey || i.metaKey || i.shiftKey;
            this.slate.selectNodes([this], r);
            const a = Date.now();
            a - this._lastClickTime < 400 ? (this._lastClickTime = 0, this.handleDoubleClickEdit()) : this._lastClickTime = a;
          }
        t = null;
      }
    });
  }
  /**
   * Ask the host application to render its text-editing pane (v1's
   * onTextPaneRequested contract). The callback the host invokes applies
   * the edits via the Editor. No-op for read-only viewers, locked nodes,
   * or when the host registered no handler.
   */
  requestTextPane() {
    const t = this.slate.options.events;
    t?.onTextPaneRequested && (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.() || this.options.isLocked || this.slate.governanceOf?.(this) || t.onTextPaneRequested(this, (e = {}) => {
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
  /**
   * Double-click behaviour. Miro parity: double-clicking an ordinary text node
   * edits its text inline on the canvas. Comment nodes, SVG-content nodes, locked
   * / read-only nodes have no inline-editable text, so they fall back to the host
   * text pane. The properties drawer stays reachable either way via the selection
   * cog (which opens the same pane), so this doesn't remove drawer access.
   */
  handleDoubleClickEdit() {
    if (this.media?.hasMedia()) {
      this.media.play();
      return;
    }
    const t = this.slate, e = this.options.groupId;
    if (e && typeof t?.enterGroup == "function" && t.getEnteredGroupId?.() !== e) {
      t.enterGroup(e, this);
      return;
    }
    t?.capabilitiesOf?.(this).canEditText !== !1 && (!this.options.isComment && !this.nestedSvg && !this.options.isLocked && !this.slate.isReadOnly?.() && !this.slate.isCommentOnly?.() && typeof this.editor?.startInline == "function" ? this.editor.startInline() : this.requestTextPane());
  }
  /**
   * Whether this note's text may be edited on the canvas right now. The same rules a
   * double-click follows: comments and artwork have no inline text, and locked notes,
   * read-only or comment-only viewers and disabled slates never open an editor.
   */
  canEditTextInline() {
    const t = this.slate;
    return !this._destroyed && !!this.svgGroup && !this.options.isComment && !this.media?.hasMedia() && // A freehand stroke (operations/ink.ts) is drawing, not a note to type in.
    !this.options.ink && !this.nestedSvg && !this.options.isLocked && t?.options?.enabled !== !1 && !t?.isReadOnly?.() && !t?.isCommentOnly?.() && t?.capabilitiesOf?.(this).canEditText !== !1 && typeof this.editor?.startInline == "function";
  }
  /**
   * The person just created `newNode` from one of this note's connectors. Select it
   * and open its editor so the next thing they type is its name; with nothing typed,
   * Escape or clicking away leaves it blank.
   *
   * Only the three creation gestures call this. Notes that arrive any other way (the
   * API, loaded JSON, collaborators, paste, duplicate, undo/redo) never open an editor.
   *
   * @param gesture "plug": a click or tap on a connector. "keyboard": a direction
   *   button activated from the keyboard, so focus must stay on the canvas. "drop": a
   *   connector dragged into open space; the note is under the pointer, so the view
   *   is left where it is.
   */
  beginNamingCreatedNode(t, e) {
    const i = this.slate, s = () => i.announce?.(`Node added: ${t.options.text || "(unnamed)"}`), o = t.canEditTextInline();
    if (!o && e === "plug") return s();
    if (e !== "drop") {
      const l = i.canvas.viewbox(), h = t.resizeTarget;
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
      }, f = u(d.x, d.x2, l.x, l.width), p = u(d.y, d.y2, l.y, l.height);
      (f !== l.x || p !== l.y) && i.pan({ x: f, y: p });
    }
    const r = () => i.selectNodes([t]);
    typeof i.withoutAnnouncements == "function" ? i.withoutAnnouncements(r) : r();
    const a = i.getSelectedNodes?.() ?? [], c = a.length === 1 && a[0] === t;
    if (o && c && t.editor.startInline({
      caret: "end",
      preventScroll: !0,
      returnFocus: e === "keyboard"
    })) {
      i.announce?.("Connected note added. Type its name, then press Enter.");
      return;
    }
    e === "keyboard" && t.svgGroup.node.focus({ preventScroll: !0 }), s();
  }
  // Helper method to identify resize/rotate handles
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
  // Selection state management (handled by Slate)
  /** Called by the Slate when this node is selected. */
  onSelected() {
    this.id;
  }
  /**
   * Show the node context toolbar (G1) — a compact strip CENTERED ABOVE the
   * node (legacy parity) with: delete, plug (drag-to-connect), cog (settings).
   * Only shown on single selection (Slate.updateSelectionResizeRotate drives it).
   *
   * Delete and plug are the engine's own. The cog only asks the host to open its
   * note settings (events.onMenuRequested), so it is drawn only when the host
   * supplied that callback: a button that could do nothing is not shown.
   */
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
    const o = 15, r = 6, a = "#5b6472", c = t.capabilitiesOf?.(this), l = !!t.governanceOf?.(this);
    if (l && c?.canDelete === !1) return;
    const h = [];
    if (c?.canDelete !== !1 && h.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) }), c?.canConnect !== !1 && h.push({ key: "plug", color: a, onPress: (y) => this.startConnectDrag(y) }), !l && typeof t.options?.events?.onMenuRequested == "function" && h.push({ key: "cog", color: a, onClick: () => this.menu?.open?.() }), !h.length) return;
    const d = h.length, u = o * 2 + r, f = d * (o * 2) + (d - 1) * r, p = i - f / 2 + o, m = s - (o + 28 + 36), g = e.group().addClass("node-cog").addClass("node-toolbar");
    g.rect(f + 14, o * 2 + 10).radius((o * 2 + 10) / 2).center(i, m).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 }), h.forEach((y, b) => {
      const w = p + b * u, v = g.group().addClass(`node-tool-${y.key}`);
      v.circle(o * 2).center(w, m).fill("#ffffff").attr("fill-opacity", 1e-3), fs.drawToolIcon(v, y.key, w, m, y.color), v.attr("pointer-events", "all");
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
  /** Draw a crisp monochrome line-icon (delete/plug/cog) centered at (cx,cy). */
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
  /**
   * Plug drag-to-connect (G3): press the plug and drag — a dashed rubber-band
   * line follows the pointer from this node; dropping on another node creates an
   * association (connector) to it. Dropping on empty canvas does nothing.
   */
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
    let c = null;
    try {
      c = s.marker(7, 7, (b) => {
        b.path("M0,0 L7,3.5 L0,7 z").fill("#007cff").attr("pointer-events", "none");
      }), c.ref(6, 3.5), c.attr("pointer-events", "none"), a.marker("end", c);
    } catch {
    }
    try {
      e.markersContainer?.front?.();
    } catch {
    }
    const l = (b, w, v, x) => {
      const _ = Math.hypot(b, w);
      if (_ > 1e-4) return [b / _, w / _];
      const A = Math.hypot(v, x) || 1;
      return [v / A, x / A];
    }, h = (b, w, v) => {
      const x = (b.x || 0) + (b.width || 0) / 2, _ = (b.y || 0) + (b.height || 0) / 2, A = w - x, C = v - _;
      if (Math.abs(A) < 1e-3 && Math.abs(C) < 1e-3) return { x, y: _ };
      const M = A !== 0 ? (b.width || 0) / 2 / Math.abs(A) : 1 / 0, S = C !== 0 ? (b.height || 0) / 2 / Math.abs(C) : 1 / 0, E = Math.min(M, S);
      return { x: x + A * E, y: _ + C * E };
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
      const A = x?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
      if (A && A !== this.id) return e.nodes?.one?.(A) || null;
      try {
        const C = e.nodes?.allNodes || [];
        for (const M of C) {
          if (!M || M.id === this.id) continue;
          const S = document.querySelector(`#slateCanvas [data-node-id="${M.id}"]`)?.getBoundingClientRect?.(), E = 14;
          if (S && b >= S.left - E && b <= S.right + E && w >= S.top - E && w <= S.bottom + E)
            return M;
        }
      } catch {
      }
      return null;
    }, m = (b) => !!b && e.capabilitiesOf?.(b).canConnect === !1, g = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      const w = f(b.clientX, b.clientY), v = p(b.clientX, b.clientY), x = m(v) ? null : v;
      if (x && x.options) {
        const _ = x.options, A = (_.x || 0) + (_.width || 0) / 2, C = (_.y || 0) + (_.height || 0) / 2, M = (U, D, z, Q) => {
          try {
            const ct = U && U.svgGroup;
            if (ct) {
              const ot = ke(ct, [z, Q]);
              if (ot && isFinite(ot[0]) && isFinite(ot[1]))
                return { x: ot[0], y: ot[1] };
            }
          } catch {
          }
          return h(D, z, Q);
        }, S = M(x, _, o, r), E = M(this, this.options, A, C), N = S.x - E.x, P = S.y - E.y, O = Math.hypot(N, P) || 1, R = l(E.x - o, E.y - r, N, P), $ = l(S.x - A, S.y - C, -N, -P), K = Math.max(30, Math.min(O * 0.45, 90)), T = E.x + R[0] * K, B = E.y + R[1] * K, H = S.x + $[0] * K, F = S.y + $[1] * K;
        a.plot(
          `M ${E.x} ${E.y} C ${T} ${B} ${H} ${F} ${S.x} ${S.y}`
        );
      } else
        a.plot(`M ${o} ${r} L ${w.x} ${w.y}`);
      if (x !== (d?.node || null) && (u(), x && x.backgroundRect)) {
        const _ = x.backgroundRect;
        d = { node: x, _preHiStroke: _.attr("stroke") };
        try {
          _.attr({ stroke: "#007cff", "stroke-dasharray": "8,4", "stroke-opacity": 0.9 });
        } catch {
        }
      }
    }, y = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      window.removeEventListener("pointercancel", y, !0), window.removeEventListener("pointermove", g, !0), window.removeEventListener("pointerup", y, !0), this._connectDragging = !1;
      try {
        a.remove(), c?.remove?.(), i.node.querySelectorAll(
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
              const x = f(b.clientX, b.clientY), _ = w.options || {}, A = yn(
                { x: _.x || 0, y: _.y || 0, width: _.width || 1, height: _.height || 1, rotation: _.rotate?.rotationAngle || 0 },
                x
              ), C = Vi(A.x, A.y);
              C && (v = { targetAnchor: C });
            } catch {
            }
            this.relationships.addAssociation(w, v);
          } catch {
          }
        else if (!w)
          try {
            const v = f(b.clientX, b.clientY), x = this.options, _ = 16, A = v.x >= (x.x || 0) - _ && v.x <= (x.x || 0) + (x.width || 0) + _ && v.y >= (x.y || 0) - _ && v.y <= (x.y || 0) + (x.height || 0) + _;
            if (!e.isReadOnly?.() && !A) {
              const S = e.addNode({
                x: Math.round(v.x - 60),
                y: Math.round(v.y - 35),
                width: 120,
                height: 70,
                text: ""
              });
              if (S) {
                S.announcedByCreator = !0;
                const E = () => {
                  try {
                    this.relationships.addAssociation(S);
                  } catch {
                  }
                  try {
                    e.nodes?.one?.(S.id) === S && this.beginNamingCreatedNode(S, "drop");
                  } catch {
                  }
                };
                S.ready?.then ? S.ready.then(E) : E();
              }
            }
          } catch {
          }
      }
    };
    window.addEventListener("pointermove", g, !0), window.addEventListener("pointerup", y, !0), window.addEventListener("pointercancel", y, !0);
  }
  /** Called by the Slate when this node is deselected. */
  onDeselected() {
    this.id;
  }
  canUseConnectionHandles() {
    return this.slate.options.enabled !== !1 && !this.slate.isReadOnly() && !this.slate.isCommentOnly() && !this.options.isLocked && this.slate.capabilitiesOf?.(this).canConnect !== !1;
  }
  /** The plugs live outside the node group so their geometry does not affect the note. */
  focusFirstConnectionHandle() {
    return !this._connHandlesPinned || !this.connectionHandlesVisible || !this.canUseConnectionHandles() ? !1 : (this.connectionHandles.top?.node.focus(), !0);
  }
  // Connection Handles for New Node Creation
  createConnectionHandles() {
    if (this.connectionHandles.container) {
      this.id;
      return;
    }
    this.id, this.connectionHandles.container = this.slate.canvas.group(), this.connectionHandles.container.on(
      "mouseenter",
      () => this.revealConnHandlesOnHover()
    ), this.connectionHandles.container.on(
      "mouseleave",
      () => this.scheduleConnHandlesHide()
    );
    const t = this.connectionHandles.container.attr("tabindex", -1);
    t.on("focusin", () => {
      for (const r of on) this.connectionHandles[r]?.attr("tabindex", 0);
    }), t.on("focusout", (r) => {
      if (!t.node.contains(r.relatedTarget))
        for (const a of on) this.connectionHandles[a]?.attr("tabindex", -1);
    });
    const e = 8, i = "#007cff", s = "#ffffff", o = 2;
    on.forEach((r) => {
      if (!this.connectionHandles.container) return;
      const a = this.connectionHandles.container.circle(e * 2).fill(i).stroke({ color: s, width: o }).attr({ role: "button", tabindex: -1, "aria-label": Mf[r] }).addClass(`connection-handle connection-handle-${r}`);
      a.node.style.cursor = "pointer", this.connectionHandles[r] = a, a.on(
        "mouseenter",
        () => this.showConnectionPreview(r)
      ), a.on("mouseleave", () => this.hideConnectionPreview()), a.on("keydown", (c) => {
        if (c.key === "Tab" && c.shiftKey && r === "top") {
          c.preventDefault(), this.svgGroup.node.focus();
          return;
        }
        if (c.key === "Tab" && !c.shiftKey && r === "left") {
          if (this.resizeRotate?.focusKnob()) {
            c.preventDefault();
            return;
          }
          this.svgGroup.node.focus();
          return;
        }
        if (c.key === "Escape") {
          this.svgGroup.node.focus();
          return;
        }
        c.key !== "Enter" && c.key !== " " || (c.preventDefault(), c.stopPropagation(), !(c.repeat || !this._connHandlesPinned || !this.canUseConnectionHandles()) && this.createConnectedNode(r, !0));
      }), a.on("click", (c) => {
        c.stopPropagation(), !(this.draggedPlug === a || !this.canUseConnectionHandles()) && (`${r}`, this.id, this.createConnectedNode(r, c.detail === 0 && this._connHandlesPinned));
      }), a.node.style.touchAction = "none", a.on("pointerdown", (c) => {
        this.beginPlugGesture(c, a, c.pointerType === "touch" ? () => this.createConnectedNode(r) : void 0);
      });
    }), this.connectionHandles.container && this.connectionHandles.container.hide(), this.updateConnectionHandlePositions();
  }
  /** A touch on empty canvas can start at most 14 displayed CSS pixels from a selected plug. */
  beginNearbyTouchConnection(t) {
    if (!this.connectionHandlesVisible || !this.canUseConnectionHandles()) return !1;
    let e, i = 14;
    for (const r of on) {
      const a = this.connectionHandles[r];
      if (!a) continue;
      const c = a.node.getBoundingClientRect(), l = Math.hypot(t.clientX - c.left - c.width / 2, t.clientY - c.top - c.height / 2);
      c.width && l <= i && (e = { direction: r, handle: a }, i = l);
    }
    if (!e) return !1;
    const { direction: s, handle: o } = e;
    return this.beginPlugGesture(t, o, () => this.createConnectedNode(s)), !0;
  }
  beginPlugGesture(t, e, i) {
    if (this.slate.isReadOnly()) return;
    t.stopPropagation(), this.draggedPlug = void 0;
    const s = this.slate.canvas.node, o = (h) => h.preventDefault();
    i && s.addEventListener("touchstart", o, { capture: !0, passive: !1, once: !0 });
    const r = () => {
      s.removeEventListener("touchstart", o, !0), window.removeEventListener("pointermove", l, !0), window.removeEventListener("pointerup", c, !0), window.removeEventListener("pointercancel", a, !0);
    }, a = (h) => {
      h.pointerId === t.pointerId && r();
    }, c = (h) => {
      h.pointerId === t.pointerId && (r(), i?.());
    }, l = (h) => {
      h.pointerId !== t.pointerId || Math.hypot(h.clientX - t.clientX, h.clientY - t.clientY) <= 5 || (r(), this.draggedPlug = e, this.startConnectDrag(t));
    };
    window.addEventListener("pointermove", l, !0), window.addEventListener("pointerup", c, !0), window.addEventListener("pointercancel", a, !0);
  }
  updateConnectionHandlePositions() {
    if (!this.connectionHandles.container || !this.connectionHandlesVisible)
      return;
    const t = this.resizeTarget ?? this.backgroundRect;
    if (!t?.root?.()) return;
    const e = t.bbox(), { matrix: i } = this.restingGeometry(t), s = ([h, d], { a: u, b: f, c: p, d: m, e: g, f: y }) => [h * u + d * p + g, h * f + d * m + y], o = e.x + e.width / 2, r = e.y + e.height / 2, a = 35, c = 20, l = {
      top: [o, e.y - a],
      right: [e.x + e.width + c, r],
      bottom: [o, e.y + e.height + c],
      left: [e.x - c, r]
    };
    Object.entries(l).forEach(([h, d]) => {
      const u = this.connectionHandles[h];
      if (u) {
        const [f, p] = s(d, i);
        u.center(f, p);
      }
    });
  }
  /**
   * Miro-style: reveal the plug-circles when the node is hovered (not just when
   * selected), so you can drag-to-connect without selecting first. A hide
   * debounce bridges the small gap between the node edge and the offset circles;
   * selection pins them (`_connHandlesPinned`); a connect-drag keeps them alive.
   */
  wireConnectionHandleHover() {
    this.svgGroup && (this.svgGroup.on("mouseenter", () => this.revealConnHandlesOnHover()), this.svgGroup.on("mouseleave", () => this.scheduleConnHandlesHide()));
  }
  revealConnHandlesOnHover() {
    this.canUseConnectionHandles() && (this.isDragging || (this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), this.connectionHandlesVisible || this.showConnectionHandles()));
  }
  scheduleConnHandlesHide() {
    this._connHandlesPinned || (this._connHandleHideTimer && clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = setTimeout(() => {
      this._connHandleHideTimer = null, !(this._connHandlesPinned || this._connectDragging) && this.hideConnectionHandles();
    }, 220));
  }
  /**
   * Put resize/rotate away and hide the drag-to-connect plug handles for the
   * rest of a drag that has begun to move. The handles live in a global canvas
   * group (not this node's group), so they don't follow the node while it moves,
   * leaving "ghost" dots behind at the old position. Force-hide past the
   * selection pin; drag-end re-anchors them.
   */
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
  showConnectionPreview(t) {
    if (this.connectionPreview?.container)
      return;
    this.id, this.hideConnectionPreview();
    const e = this.svgGroup.root();
    this.connectionPreview = {
      container: e.group().attr("pointer-events", "none")
    };
    const i = this.options.width, s = this.options.height, o = 75, r = this.getRotation(), a = this.resizeTarget ?? this.backgroundRect, { matrix: c, cx: l, cy: h } = this.restingGeometry(a), d = this.connectionHandles[t];
    if (!d) {
      console.warn("CONNECTION_HANDLES_DEBUG: Handle not found for direction", t);
      return;
    }
    const u = d.bbox(), f = {
      x: u.x + u.width / 2,
      y: u.y + u.height / 2
    }, p = f.x - l, m = f.y - h, g = Math.sqrt(p * p + m * m), y = p / g, b = m / g, w = a.bbox(), v = w.x + w.width / 2, x = w.y + w.height / 2, _ = c.inverse(), A = y * _.a + b * _.c, C = y * _.b + b * _.d;
    let M, S;
    const E = Math.abs(A);
    Math.abs(C) > E ? C < 0 ? (M = v, S = w.y) : (M = v, S = w.y + w.height) : A < 0 ? (M = w.x, S = x) : (M = w.x + w.width, S = x);
    const P = ([ct, ot], { a: Mt, b: Gt, c: On, d: Et, e: wa, f: va }) => [ct * Mt + ot * On + wa, ct * Gt + ot * Et + va], [O, R] = P([M, S], c), $ = Math.sqrt(
      Math.pow(O - l, 2) + Math.pow(R - h, 2)
    ), K = $, T = $ + o + K, B = l + y * T, H = h + b * T, F = B - i / 2, U = H - s / 2;
    if (!this.connectionPreview.container) {
      console.warn("CONNECTION_HANDLES_DEBUG: Preview container not found");
      return;
    }
    this.connectionPreview.node = this.createPreviewShape(
      this.connectionPreview.container,
      F,
      U,
      i,
      s,
      r
      // Pass rotation angle to preview
    );
    const z = $ + o - g, Q = {
      x: f.x + y * z,
      y: f.y + b * z
    };
    this.connectionPreview.connector = this.connectionPreview.container.line(f.x, f.y, Q.x, Q.y).stroke({ color: "#007cff", width: 2, opacity: 0.7 }).attr("pointer-events", "none"), this.addArrowheadToConnector(
      this.connectionPreview.container,
      f,
      Q
    );
  }
  /**
   * The note's box at rest, in canvas coordinates: the matrix from `geo`'s own
   * units to the canvas, and the box's centre. A running or finished node
   * animation moves the drawn shape (a rectangle note is animated directly), so
   * the plug dots, the sibling preview and the sibling are placed from the
   * resting matrix (core/Animations.ts restingScreenCTM), never the frame.
   */
  restingGeometry(t) {
    const e = t.bbox(), i = t.root().screenCTM();
    let s;
    const o = gu(t.node);
    if (o) {
      const c = new I(o);
      s = i.inverseO().multiplyO(c);
    } else
      s = i.inverseO().multiplyO(t.screenCTM());
    const r = e.x + e.width / 2, a = e.y + e.height / 2;
    return { matrix: s, cx: r * s.a + a * s.c + s.e, cy: r * s.b + a * s.d + s.f };
  }
  /** The outline the plug preview draws: any path shape but the plain rectangle (kept as the rounded ghost). */
  previewOutline() {
    if (String(this.options.vectorPath || this.options.shape || "rectangle").toLowerCase() !== "rectangle")
      return Wn(this.options.shape, this.options.vectorPath);
  }
  createPreviewShape(t, e, i, s, o, r = 0) {
    let a;
    const c = this.options.backgroundColor || "#007cff", l = "#ffffff", h = 2, d = 0.6, u = e + s / 2, f = i + o / 2;
    switch (this.options.shape) {
      case "circle":
        const p = Math.min(s, o) / 2;
        a = t.circle(p * 2).center(u, f).fill(c).stroke({ color: l, width: h }).opacity(d), r !== 0 && a.rotate(r, u, f);
        break;
      case "ellipse":
        a = t.ellipse(s, o).center(u, f).fill(c).stroke({ color: l, width: h }).opacity(d), r !== 0 && a.rotate(r, u, f);
        break;
      default:
        if (this.options.svgContent) {
          a = t.rect(s, o).move(e, i).fill("none").stroke({ color: l, width: h }).opacity(d).radius(4);
          const m = t.nested().size(s, o).move(e, i);
          m.svg(this.options.svgContent), this._previewViewboxTimeoutId = setTimeout(() => {
            if (this._destroyed) return;
            const g = m.children()[0];
            if (g) {
              let y = g.bbox();
              (y.width <= 0 || y.height <= 0) && (y = this.calculatePathBounds(
                this.options.svgContent,
                s,
                o
              )), y.width > 0 && y.height > 0 && (m.viewbox(y.x, y.y, y.width, y.height), m.node.setAttribute("preserveAspectRatio", "none")), g.fill(c).opacity(d);
            }
          }, 1), m.attr("pointer-events", "none"), r !== 0 && (a.rotate(r, u, f), m.rotate(r, u, f));
        } else if (this.previewOutline()) {
          const m = this.previewOutline(), g = Xn(m, s, o);
          a = t.nested().size(s, o).move(e, i);
          const y = a.path(g ? g.path : m.path).fill(c).stroke({ color: l, width: h }).attr("vector-effect", "non-scaling-stroke");
          if (this.isCustomShape() && y.attr("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), g)
            a.viewbox(g.viewBox);
          else
            try {
              const b = y.bbox();
              a.viewbox(b.width > 0 && b.height > 0 ? `${b.x} ${b.y} ${b.width} ${b.height}` : m.viewBox);
            } catch {
              a.viewbox(m.viewBox);
            }
          if (String(this.options.vectorPath || this.options.shape || "").toLowerCase() !== "circle" && a.attr("preserveAspectRatio", "none"), a.attr({ overflow: "visible", opacity: d }).attr("data-preview-shape", "path"), r !== 0) {
            const b = t.group();
            b.add(a), b.rotate(r, u, f);
          }
        } else
          a = t.rect(s, o).move(e, i).fill(c).stroke({ color: l, width: h }).opacity(d).radius(4), r !== 0 && a.rotate(r, u, f);
        break;
    }
    return a.attr("pointer-events", "none");
  }
  addArrowheadToConnector(t, e, i) {
    const s = i.x - e.x, o = i.y - e.y, r = Math.sqrt(s * s + o * o);
    if (r === 0) return;
    const a = s / r, c = o / r, l = 12, h = 6, d = i.x, u = i.y, f = d - a * l, p = u - c * l, m = -c * h, g = a * h, y = [
      [d, u],
      [f + m, p + g],
      [f - m, p - g],
      [d, u]
    ];
    t.polygon(y).fill("#007cff").opacity(0.8).attr("pointer-events", "none");
  }
  hideConnectionPreview() {
    this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview = void 0);
  }
  /** Show connection handles (4 blue dots) on this node for creating connected siblings. */
  enableConnectionHandles() {
    this.canUseConnectionHandles() && (this.id, this._connHandlesPinned = !0, this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this.isDragging && this._handlesHiddenForDrag) && this.showConnectionHandles());
  }
  /** Hide connection handles on this node. */
  disableConnectionHandles() {
    this.id, this._connHandlesPinned = !1, this.hideConnectionHandles();
  }
  isConnectionHandlesEnabled() {
    return this.connectionHandlesVisible;
  }
  getNodeEdgePoint(t, e) {
    const i = t.x + t.width / 2, s = t.y + t.height / 2;
    switch (e) {
      case "top":
        return { x: i, y: t.y };
      case "right":
        return { x: t.x + t.width, y: s };
      case "bottom":
        return { x: i, y: t.y + t.height };
      case "left":
        return { x: t.x, y: s };
    }
  }
  /** @param focusChild the gesture came from the keyboard (or assistive technology) */
  createConnectedNode(t, e = !1) {
    this.id;
    try {
      const i = this.options.width, s = this.options.height, o = 75, r = this.getRotation(), a = r * Math.PI / 180;
      let c = 0, l = 0;
      switch (t) {
        case "top":
          c = 0, l = -1;
          break;
        case "right":
          c = 1, l = 0;
          break;
        case "bottom":
          c = 0, l = 1;
          break;
        case "left":
          c = -1, l = 0;
          break;
      }
      const h = c * Math.cos(a) - l * Math.sin(a), d = c * Math.sin(a) + l * Math.cos(a), u = this.resizeTarget ?? this.backgroundRect, { matrix: f, cx: p, cy: m } = this.restingGeometry(u), g = u.bbox(), y = g.x + g.width / 2, b = g.y + g.height / 2;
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
      const x = ([K, T], { a: B, b: H, c: F, d: U, e: D, f: z }) => [K * B + T * F + D, K * H + T * U + z], [_, A] = x([w, v], f), C = Math.sqrt(
        Math.pow(_ - p, 2) + Math.pow(A - m, 2)
      ), M = C, S = C + o + M, E = p + h * S, N = m + d * S, P = E - i / 2, O = N - s / 2, R = this.cloneNodeOptions(P, O, r), $ = this.slate.addNode(R);
      if (!$) {
        console.error("CONNECTION_HANDLES_DEBUG: Failed to create new node");
        return;
      }
      $.id, this.hideConnectionPreview(), $.announcedByCreator = !0, $.ready.then(() => {
        this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode($.id) !== $ || (this.connectToNode($), this.canUseConnectionHandles() ? this.beginNamingCreatedNode($, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${$.options.text || "(unnamed)"}`));
      }).catch((K) => console.error("Could not connect the new note", K));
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
      // Inherit the source node's rotation angle so the new node MATCHES the drag preview,
      // but give it its OWN independent rotate object — a fresh object, NOT the shared
      // reference the `...this.options` spread would leave. That shared reference was the
      // bug: rotating the source LATER also rotated the new node (both pointed at the same
      // object, applied on the new node's next drag). A fresh copy makes each node rotate
      // independently from then on.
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
}
function kf(n, t) {
  if (!n) return !1;
  const e = (i) => i ? `${i.x},${i.y}` : "";
  return n.childId === t.childId && e(n.targetPoint) === e(t.targetPoint);
}
class Rf {
  constructor(t) {
    this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
  }
  add(t = {}) {
    if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
      return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
    const e = new fs(t, this.slate);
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
  /** The notes still being drawn, as promises that settle when each is ready. */
  building() {
    return Array.from(this.unbuilt);
  }
  /** Give up on notes that never finished drawing (see Slate.whenBuilt). */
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
  /**
   * Move a note to the front (the end of the list, drawn last) or the back
   * (the start). The list is the order notes are saved and loaded in, so a
   * reload keeps the z-order a person or an agent chose.
   */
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
  /**
   * Take a z-order result from the room: the notes `order` names go, in that
   * order, into the places those notes hold now; a note it does not name (one
   * added after the order was sent) keeps its place. Then the drawing follows
   * the list, the last note on top.
   */
  applyOrder(t) {
    const e = Array.from(this.nodes.keys()), i = t.filter((a, c) => this.nodes.has(a) && t.indexOf(a) === c), s = new Set(i);
    let o = 0;
    const r = e.map((a) => s.has(a) ? i[o++] : a);
    this.nodes = new Map(r.map((a) => [a, this.nodes.get(a)])), this.nodes.forEach((a) => a.svgGroup?.front?.()), this.slate?.keepLinesUnderNotes?.();
  }
  /**
   * Take every note off the slate (a whole-slate replace: load, undo/redo, a style worn,
   * switched, removed or reverted, a replace from the room; or the slate going away). Each note
   * leaves as remove() lets one go, less the per-line bookkeeping (every note is going): its lines
   * are taken down with everything they drew outside the note, the end handles and arrowheads in
   * the slate's shared markers layer too (removing the note's group alone left those behind, one
   * more set of orphan end dots per replace), and a selected note puts its outline, plug and cog
   * away, so none stays round empty canvas (it leaves the selection itself when the replace is
   * told, notifyNotesReplaced). Nothing is broadcast or recorded: the replace is the change.
   */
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
  /** Destroy the nodes manager, clearing all nodes */
  destroy() {
    this.clear(), this.slate = null;
  }
  /**
   * Move nodes from a collab package. Accepts BOTH shapes:
   *  - v2: `data.nodes: [{id, x, y}]`
   *  - v1: `data.nodeOptions: [{id, xPos, yPos, groupId, isLocked}]`
   *    (drag, arrangement, grouping, and group-lock broadcasts)
   */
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
        x: r.xPos ?? r.x,
        y: r.yPos ?? r.y,
        groupId: r.groupId,
        hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
        isLocked: r.isLocked
      })
    ), o.forEach((r) => {
      const a = this.one(r.id);
      a && (typeof r.x == "number" && typeof r.y == "number" && a.position(r.x, r.y, void 0, void 0, s), r.hasGroupId && (a.options.groupId = r.groupId || void 0), r.isLocked === !0 && !a.options.isLocked ? a.lock() : r.isLocked === !1 && a.options.isLocked && a.unlock());
    });
  }
  /** Create an association from a collab package: `{parentId, childId, ...opts}` */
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
    const c = t.id;
    if (c) {
      const h = this.allNodes.find((d) => d.relationships?.hasAssociationId?.(c));
      if (h) {
        const d = h.relationships.getAssociations?.().find((u) => u.id === c);
        if (h === r && kf(d, t)) return;
        h.relationships.removeAssociation(c);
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
    const l = s ? this.one(s) : void 0;
    if (!l) {
      console.warn(
        "NODESMANAGER_DEBUG: addRelationship missing child",
        i,
        s
      );
      return;
    }
    r.relationships?.addAssociation(l, t);
  }
  /** Remove an association from a collab package: `{parentId, childId, id?}` */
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
function ha(n, t, e) {
  const i = t || n.nodes.allNodes, o = (typeof n.isDerivedNode == "function" ? i.filter((r) => !n.isDerivedNode(r)) : i).map(
    (r) => Pf(r)
  );
  return e && o.forEach((r, a) => {
    r.options._presentationIndex = a;
  }), {
    options: Df(n.options),
    nodes: o,
    shareId: n.options.shareId || ""
  };
}
async function da(n, t, e = !1, i = !1) {
  const s = typeof n == "string" ? JSON.parse(n) : n, o = e ? null : t.takeInlineDraft?.() ?? null;
  t.beginRemoteApply?.();
  let r = !1;
  try {
    const a = Nf(s, t, e, i);
    await (t.holdUntilLoaded?.(a) ?? a), r = !0;
  } finally {
    if (t.endRemoteApply?.(), !r && !e)
      try {
        t.notifyNotesReplaced?.();
      } catch {
      }
  }
  e || t.notifyNotesReplaced?.(), o && t.resumeInlineDraft?.(o);
}
async function Nf(n, t, e, i) {
  if (n.options) {
    const o = n.options;
    Object.assign(t.options, o), !e && !("style" in n.options) && delete t.options.style, !e && !("styleOriginal" in n.options) && delete t.options.styleOriginal, !e && !("infographic" in n.options) && delete t.options.infographic, n.shareId && (t.options.shareId = n.shareId), t.applyContainerStyle?.();
  }
  if (!e) {
    t.nodes.clear();
    try {
      t.linesContainer?.clear?.();
    } catch {
    }
  }
  const s = /* @__PURE__ */ new Map();
  if (Array.isArray(n.nodes)) {
    for (const r of n.nodes) {
      const a = Of(r.options), c = t.nodes.one(a.id);
      if (c)
        Object.assign(c.options, a), a.x !== void 0 && a.y !== void 0 && c.position(a.x, a.y), s.set(a.id, c);
      else {
        const l = t.addNode(a);
        l && s.set(l.id, l);
      }
    }
    const o = [];
    for (const r of s.values())
      r.ready && o.push(r.ready);
    o.length > 0 && await Promise.all(o);
    for (const r of n.nodes) {
      const a = r.options.id || r.options.xPos !== void 0 ? ds(r.options).id : r.options.id;
      if (!a) continue;
      const c = s.get(a) || t.nodes.one(a);
      if (!c) continue;
      const l = r.relationships?.associations;
      if (!(!Array.isArray(l) || l.length === 0))
        for (const h of l) {
          const d = of(h);
          if (d.targetPoint && c?.relationships) {
            c.relationships.addFloatingAssociation(
              d.targetPoint,
              d
            );
            continue;
          }
          const u = s.get(d.childId) || t.nodes.one(d.childId);
          if (u && c)
            if (c.relationships)
              c.relationships.addAssociation(u, d);
            else
              try {
                c.connector.isEnabled() || c.connector.enable(), c.connector.connectTo(u, {
                  lineColor: d.lineColor,
                  lineWidth: d.lineWidth
                });
              } catch (f) {
                console.warn(
                  "SERIALIZATION_DEBUG: Failed to create connection",
                  d.parentId,
                  "->",
                  d.childId,
                  f
                );
              }
        }
    }
  }
  if (t.keepLinesUnderNotes?.(), !i && t.panZoom) {
    const o = () => {
      const a = t.nodes?.allNodes ?? [];
      if (!a.length) return null;
      let c = 1 / 0, l = -1 / 0;
      for (const h of a) {
        const d = h.options.x ?? 0, u = h.options.width ?? 100;
        c = Math.min(c, d), l = Math.max(l, d + u);
      }
      return (c + l) / 2;
    }, r = (a) => {
      if (t._destroyed) return;
      const c = t.element?.getBoundingClientRect?.(), l = !!c && c.width > 1 && c.height > 1, h = o();
      if (l && h !== null) {
        try {
          t.fitToContent();
        } catch {
        }
        const d = t.canvas?.viewbox?.();
        if (d && Math.abs(d.x + d.width / 2 - h) < d.width / 2) {
          typeof requestAnimationFrame < "u" && requestAnimationFrame(() => {
            try {
              t.fitToContent();
            } catch {
            }
          });
          return;
        }
      }
      a < 60 && setTimeout(() => r(a + 1), 50);
    };
    r(0);
  }
}
function Pf(n) {
  const t = yt(n.options);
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
        ...i.associations.filter((r) => !o(r.childId)).map((r) => rf(r))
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
function Of(n) {
  return ds(n);
}
function Df(n) {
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
    // The infographic record (operations slate key infographic): the app's, kept as sent.
    "infographic",
    // The slate as it was before it first wore a style (the host's "Revert to original").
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
    // Which whole-slate replacement (undo/redo) this document already holds, so a
    // client that loads it does not rebuild the slate from the room's copy (Collab.ts).
    "collabBaseline"
  ];
  for (const i of e)
    n[i] !== void 0 && (t[i] = n[i]);
  return n.viewPort && (t.viewPort = { ...n.viewPort }), n.containerStyle && (t.containerStyle = { ...n.containerStyle }), t;
}
function If(n) {
  return ha(n);
}
const Lf = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), zf = ["section", "slot", "index", "manual"], Gf = /^[A-Za-z0-9_-]{1,64}$/, Bf = /^[a-z0-9-]{1,40}$/, Hf = (n) => !!n && typeof n == "object" && !Array.isArray(n);
function Ff(n, t) {
  if (n === null) return null;
  if (!Hf(n)) return `${t} must be an object {section, slot, index?, manual?}, or null.`;
  const e = Object.keys(n).filter((i) => !zf.includes(i));
  return e.length ? `${t} has an unknown field: ${e.join(", ")}.` : typeof n.section != "string" || !Gf.test(n.section) ? `${t}.section must be 1 to 64 letters, digits, _ or -.` : typeof n.slot != "string" || !Bf.test(n.slot) ? `${t}.slot must be 1 to 40 of a-z, 0-9 and -.` : n.index !== void 0 && !(Number.isInteger(n.index) && n.index >= 0 && n.index <= 999) ? `${t}.index must be a whole number from 0 to 999.` : n.manual !== void 0 && typeof n.manual != "boolean" ? `${t}.manual must be true or false.` : null;
}
const $f = (n) => n !== null && Ff(n, "part") === null, oo = (n) => typeof n == "boolean", Uf = {
  isCategory: oo,
  categoryName: (n) => typeof n == "string" && n.trim().length > 0 && n.length <= 200,
  ...Object.fromEntries(Object.values(Lf).map((n) => [n, oo])),
  // Infographic role and part (keys/artwork.ts), drawn as data-sb-role, -section and -slot.
  sbRole: (n) => typeof n == "string" && Yr.includes(n),
  sbPart: $f
};
class Yf {
  constructor(t) {
    this.slate = t;
  }
  /** Destroy the invoker, clearing all callback references */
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
  /**
   * A note's plain data, set by chat and exec (operations keys templateCategory and
   * hiddenControls): only these keys ride on the package; null removes one.
   */
  onNodeOptionsChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e) return;
    for (const [s, o] of Object.entries(t.data.options || {})) {
      const r = Uf[s];
      r && (o == null ? delete e.options[s] : r(o) && (e.options[s] = o));
    }
    const i = t.data.options || {};
    ("sbRole" in i || "sbPart" in i) && la(e);
  }
  onNodeToBack(t) {
    this.reorder(t, "back");
  }
  onNodeToFront(t) {
    this.reorder(t, "front");
  }
  /**
   * A package from the room carries the list order the change left
   * (Collab.send adds it); the order is applied as a whole, so a replay cannot
   * lift a note above notes added later. A host's own request to move one
   * note carries no order.
   */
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
      if (r != null && !Wf(r)) {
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
        this.slate.nodes.one(i.id) || this.slate.nodes.add(ds(i));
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
    e && (t.data.fontSize !== void 0 && (e.options.fontSize = t.data.fontSize), t.data.fontFamily !== void 0 && (e.options.fontFamily = t.data.fontFamily), t.data.fontWeight !== void 0 && (e.options.fontWeight = t.data.fontWeight), t.data.fontColor !== void 0 && (e.options.fontColor = t.data.fontColor), t.data.textOpacity !== void 0 && (e.options.textOpacity = t.data.textOpacity), t.data.textXAlign !== void 0 && (e.options.textXAlign = t.data.textXAlign), t.data.textYAlign !== void 0 && (e.options.textYAlign = t.data.textYAlign), t.data.text !== void 0 && e.setText(t.data.text), e.applyTextStyle());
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
  /** Apply an authoritative full-document baseline (undo/redo collaboration). */
  async onSlateReplaced(t) {
    const e = t.data?.snapshot;
    e && await da(e, this.slate, !1, !0);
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
  // Infographic packages (docs/infographics-engine-contract.md). Each builder fills in its own
  // module; these handlers stay as they are.
  /** Builder X: {id, fillGradient, elevation, shadowColor, glow}. */
  onNodePaintChanged(t) {
    Wu(this.slate, t);
  }
  /** Builder Y: {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}. */
  onNodeTypeChanged(t) {
    yf(this.slate, t);
  }
  /** Builder Y: {id, svgContent, artwork}. */
  onNodeArtworkChanged(t) {
    _f(this.slate, t);
  }
  /** The slate's infographic record (slate key infographic): stored as sent, never read by the engine. */
  onSlateInfographicChanged(t) {
    const e = t.data?.infographic;
    e && typeof e == "object" && !Array.isArray(e) ? this.slate.options.infographic = e : delete this.slate.options.infographic;
  }
  onSlateHuddleChanged(t) {
    t.data.huddleType != null && (this.slate.options.huddleType = t.data.huddleType), t.data.huddleEnabled != null && (this.slate.options.huddleEnabled = t.data.huddleEnabled);
  }
}
const Xf = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function Wf(n) {
  if (typeof n != "string" || n.length > 2e5) return !1;
  const t = n.trim();
  return /^[Mm]/.test(t) ? Xf.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const qf = 40, rn = "data-sb-moving";
class jf {
  /**
   * Creates the pan/zoom handler. Enables panning and zooming on the canvas.
   *
   * @param slate   - The parent Slate instance
   * @param options - Pan/zoom configuration (zoom factor, min/max, controls, etc.)
   */
  constructor(t, e = {}) {
    this._shadowsBack = null, this.isEnabled = !1, this.controlsContainer = null, this._moved = null, this._wheelHandler = null, this._touchPan = null, this._viewOnlyMouse = null, this.slate = t, this.canvas = t.canvas, this.options = {
      enabled: !0,
      panning: !0,
      pinchZoom: !0,
      wheelZoom: !0,
      // Enable wheel zoom for Ctrl+scroll
      // Middle-mouse drag pans (Miro/Figma convention). This frees LEFT-drag on
      // empty canvas for rubber-band multi-select (MultiSelection) instead of
      // both firing at once. Trackpad/wheel pan is a separate custom handler.
      panButton: 1,
      oneFingerPan: !1,
      margins: !1,
      zoomFactor: 0.3,
      zoomMin: 0.1,
      zoomMax: 10,
      wheelZoomDeltaModeLinePixels: 17,
      wheelZoomDeltaModeScreenPixels: 53,
      momentum: !0,
      // Enable kinetic scrolling with inertia
      momentumSlowdown: 0.8,
      // Slowdown factor for momentum panning
      showControls: !1,
      // BirdsEye has integrated zoom controls now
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
  /**
   * The view is moving: on a slate with many shadowed shapes (SHADOWS_REST_FROM), mark the canvas as moving until it has
   * rested for 180ms; slateboxjs.css sets the shadows aside on a moving canvas (a CSS rule outranks the shapes' filter
   * attribute). A host without slateboxjs.css keeps them.
   */
  viewMoving() {
    const t = this.canvas?.node;
    !t?.setAttribute || !t.hasAttribute(rn) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < qf || (t.setAttribute(rn, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(rn), 180));
  }
  /** Whether a finger on empty canvas pans it (so it does not start a selection rectangle). */
  pansByTouch() {
    return this.isEnabled && this.options.panning !== !1;
  }
  /**
   * One finger on empty canvas pans it, as a finger scrolls any page: on a phone
   * that is how a person reaches what is below the screen. Two fingers still pinch
   * and pan (the plugin), a finger on a note still moves the note, and a mouse on
   * empty canvas still draws the selection rectangle. Hosts hear the same
   * panStart / panning / panEnd events a mouse pan sends. On a view-only slate
   * (slate.isReadOnly()) no note moves, so a finger pans wherever it starts.
   */
  attachTouchPan() {
    const t = this.canvas.node;
    if (!t || typeof t.addEventListener != "function" || this._touchPan) return;
    let e = null, i = !1, s = null, o = null;
    const r = () => {
      s && (s.removeEventListener("touchmove", h), s.removeEventListener("touchend", d), s.removeEventListener("touchcancel", d), s = null);
    }, a = (u) => {
      r(), e && (e = null, i && (i = !1, this.canvas.dispatch("panEnd", { event: u })));
    }, c = (u) => {
      const f = u.target === t || !!this.slate?.isReadOnly?.();
      if (!this.pansByTouch() || u.touches.length !== 1 || !f || u.defaultPrevented) {
        a(u);
        return;
      }
      const p = u.touches[0];
      e = { id: p.identifier, x: p.clientX, y: p.clientY }, i = !1, r(), u.target && u.target !== document && (s = u.target, s.addEventListener("touchmove", h, { passive: !1 }), s.addEventListener("touchend", d), s.addEventListener("touchcancel", d));
    }, l = (u) => {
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
      u !== o && (o = u, l(u));
    }, d = (u) => {
      u !== o && (o = u, a(u));
    };
    t.addEventListener("touchstart", c, { passive: !0 }), document.addEventListener("touchmove", h, { passive: !1 }), document.addEventListener("touchend", d), document.addEventListener("touchcancel", d), this._touchPan = { start: c, move: h, end: d, unfollow: r }, this.attachViewOnlyMousePan(t);
  }
  /**
   * On a view-only slate the main mouse button pans too: there is no selection
   * rectangle to draw (MultiSelection) and no note to move. A click that barely
   * moves stays a click (a note's link, its selection).
   */
  attachViewOnlyMousePan(t) {
    this._viewOnlyMouse || (this._viewOnlyMouse = (e) => {
      if (e.button !== 0 || !this.pansByTouch() || !this.slate?.isReadOnly?.()) return;
      let i = { x: e.clientX, y: e.clientY }, s = !1;
      const o = (a) => {
        const c = a.clientX - i.x, l = a.clientY - i.y;
        if (!s && Math.hypot(c, l) < 4) return;
        a.preventDefault(), s || (s = !0, this.canvas.dispatch("panStart", { event: a }));
        const h = this.canvas.viewbox(), d = t.getBoundingClientRect(), u = h.width / (d.width || h.width), f = { x: h.x - c * u, y: h.y - l * u, width: h.width, height: h.height };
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
  /**
   * Miro-style wheel behavior on the canvas:
   *  - two-finger trackpad scroll (plain wheel) → PAN
   *  - ctrl/⌘ + wheel (pinch on trackpads, or modifier + wheel) → ZOOM at
   *    the cursor
   * Works directly on the viewBox so it's consistent with the infinite
   * canvas and independent of the plugin's wheel logic.
   */
  attachWheelHandler() {
    const t = this.canvas.node;
    !t || typeof t.addEventListener != "function" || (this._wheelHandler = (e) => {
      if (!this.isEnabled) return;
      e.preventDefault(), this.viewMoving();
      const i = this.canvas.viewbox(), s = t.getBoundingClientRect(), o = s.width || i.width, r = i.width / o;
      if (e.ctrlKey || e.metaKey) {
        const a = Math.exp(-e.deltaY * 25e-4), c = this.options.zoomMin ?? 0.1, l = this.options.zoomMax ?? 10;
        let d = o / i.width * a;
        d = Math.max(c, Math.min(l, d));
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
  /** Zoom in one step. */
  zoomIn() {
    if (this.isEnabled) {
      const t = this.getZoom();
      this.canvas.zoom(t * 1.25);
    }
  }
  /** Zoom out one step. */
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
  /** Container pixel size (the infinite canvas fills its element). */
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
      const _ = x.options.x ?? 0, A = x.options.y ?? 0, C = x.options.width ?? 100, M = x.options.height ?? 60;
      e = Math.min(e, _), i = Math.min(i, A), s = Math.max(s, _ + C), o = Math.max(o, A + M);
    }
    if (!isFinite(e)) return;
    const r = 50, a = this.getViewportSize(), c = a.w / a.h, l = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
    let h = e, d = i, u = s, f = o, p = 0, m = 0, g = 0, y = 0, b = 1;
    for (let x = 0; x < (l.length ? 4 : 1); x++) {
      h = e, d = i, u = s, f = o;
      for (const S of l) {
        let E = null;
        try {
          E = S.box(b);
        } catch {
          E = null;
        }
        !E || ![E.x, E.y, E.width, E.height].every(Number.isFinite) || (h = Math.min(h, E.x), d = Math.min(d, E.y), u = Math.max(u, E.x + E.width), f = Math.max(f, E.y + E.height));
      }
      g = u - h, y = f - d;
      const _ = g + r * 2, A = y + r * 2, C = _ / A;
      p = _, m = A, C > c ? m = p / c : p = m * c, p < a.w && (p = a.w, m = a.h);
      const M = a.w / p;
      if (Math.abs(M - b) < 5e-3) break;
      b = M;
    }
    const w = h + g / 2, v = d + y / 2;
    this.canvas.viewbox(
      w - p / 2,
      v - m / 2,
      p,
      m
    );
  }
  /**
   * Show a region of the world at the largest scale at which its whole width is
   * visible, up to `maxZoom` (100% unless the host allows more, as a phone does to
   * fill its width with one lane), with `padding` world units of room at each side.
   * A region shorter than the canvas is centred in it; a taller one starts at the
   * top and the rest is reached by panning.
   */
  fitWidth(t, e = 16, i = 1) {
    if (!this.isEnabled) return;
    const s = this.getViewportSize(), o = Math.min(i > 0 ? i : 1, this.options.zoomMax ?? 10), r = Math.max(s.w / o, t.width + e * 2), a = s.h / s.w * r, c = t.x + t.width / 2 - r / 2, l = t.height + e * 2 <= a ? t.y + t.height / 2 - a / 2 : t.y - e;
    this.canvas.viewbox(c, l, r, a);
  }
  center() {
    if (!this.isEnabled) return;
    const t = this.slate?.nodes?.allNodes, e = this.canvas.viewbox();
    if (!t || t.length === 0) return;
    let i = 1 / 0, s = 1 / 0, o = -1 / 0, r = -1 / 0;
    for (const l of t) {
      const h = l.options.x ?? 0, d = l.options.y ?? 0, u = l.options.width ?? 100, f = l.options.height ?? 60;
      i = Math.min(i, h), s = Math.min(s, d), o = Math.max(o, h + u), r = Math.max(r, d + f);
    }
    if (!isFinite(i)) return;
    const a = (i + o) / 2, c = (s + r) / 2;
    this.canvas.viewbox(a - e.width / 2, c - e.height / 2, e.width, e.height);
  }
  /** @returns Current zoom level (1 = 100%). */
  getZoom() {
    if (!this.isEnabled) return 1;
    try {
      return this.canvas.zoom() || 1;
    } catch {
      return 1;
    }
  }
  /** @returns Current pan position as { x, y }. */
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
      clearTimeout(this._shadowsBack), this.canvas.node?.removeAttribute?.(rn), this.removeZoomControls(), this.isEnabled = !1;
    }
  }
  /** @returns Whether pan/zoom is initialized and enabled. */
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
class Zf {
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
  // ─── Event binding ───────────────────────────────────────────────
  bindEvents() {
    const t = this.slate.canvas;
    t && t.on("pointerdown.multiselect", (e) => {
      if (!this.options.enabled || this.slate.isReadOnly?.()) return;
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
  // ─── Node selection ──────────────────────────────────────────────
  selectNodesInRect(t, e, i, s, o) {
    const r = [], a = this.slate.nodes.allNodes;
    for (const c of a)
      try {
        const l = c.options, h = l.x ?? 0, d = l.y ?? 0, u = l.width ?? 0, f = l.height ?? 0;
        h < t + i && h + u > t && d < e + s && d + f > e && r.push(c);
      } catch {
      }
    r.length > 0 && (this.slate.selectNodes(r, o), this.slate._rubberBandSelectedAt = Date.now(), r.length);
  }
  // ─── Helpers ─────────────────────────────────────────────────────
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
  // ─── Group operations ────────────────────────────────────────────
  /** Delete all selected nodes */
  deleteSelected() {
    const t = this.slate.getSelectedNodes();
    for (const e of t)
      this.slate.removeNode(e.id);
    this.slate.clearSelection();
  }
  /** Move all selected nodes by a delta */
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
class Vf {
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
  /** Show the grid overlay */
  show() {
    this.isVisible || (this.isVisible = !0, this.render());
  }
  /** Hide the grid overlay */
  hide() {
    this.isVisible = !1, this.gridGroup && (this.gridGroup.remove(), this.gridGroup = null);
  }
  /** Destroy the grid and clean up */
  destroy() {
    this.hide();
  }
  /** Toggle grid visibility */
  toggle() {
    this.isVisible ? this.hide() : this.show();
  }
  /** Check if grid is currently visible */
  isShown() {
    return this.isVisible;
  }
  /** Snap a coordinate to the nearest grid point */
  snapPoint(t, e) {
    if (!this.options.snapToGrid) return { x: t, y: e };
    const i = this.options.gridSize;
    return {
      x: Math.round(t / i) * i,
      y: Math.round(e / i) * i
    };
  }
  /** Update grid options */
  updateOptions(t) {
    Object.assign(this.options, t), this.isVisible && (this.hide(), this.show());
  }
  // ─── Private ─────────────────────────────────────────────────────
  render() {
    if (!this.slate.canvas) return;
    this.gridGroup && this.gridGroup.remove();
    const t = this.slate.canvas, e = t.viewbox(), i = this.options.gridSize, s = this.options.gridColor, o = this.options.gridOpacity, r = Math.floor(e.x / i) * i - i * 5, a = Math.floor(e.y / i) * i - i * 5, c = e.x + e.width + i * 5, l = e.y + e.height + i * 5;
    this.gridGroup = t.group().attr("pointer-events", "none");
    for (let h = r; h <= c; h += i)
      this.gridGroup.line(h, a, h, l).stroke({ color: s, width: 0.5, opacity: o });
    for (let h = a; h <= l; h += i)
      this.gridGroup.line(r, h, c, h).stroke({ color: s, width: 0.5, opacity: o });
    this.gridGroup.back();
  }
}
const Kf = (n) => ua(n) !== "canvas" || !!n.a11y || !!n.embedFonts?.length;
function ua(n) {
  return Cu.includes(n.mode) ? n.mode : "canvas";
}
const Ht = "http://www.w3.org/2000/svg", Mi = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))$/i;
function Qf(n, t) {
  const e = (n.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
  if (e.length !== 4 || !e.every(Number.isFinite)) return;
  n.querySelector("rect[data-background-grain]")?.remove();
  const i = n.ownerDocument, s = String(t?.backgroundColor || "").trim();
  let o = null;
  if (Mi.test(s) && !/^(#fff(fff)?|white|transparent)$/i.test(s) && !t?.backgroundImage) {
    n.querySelector("rect[data-background]")?.remove();
    const c = ro(i, e);
    c.setAttribute("data-background", ""), c.setAttribute("fill", s);
    let l = null;
    const h = tp(t);
    if (t?.backgroundColorAsGradient && h.length > 1) {
      const d = t.backgroundGradientType === "radial", u = i.createElementNS(Ht, d ? "radialGradient" : "linearGradient");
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
        const y = i.createElementNS(Ht, "stop");
        y.setAttribute("offset", String(p)), y.setAttribute("stop-color", m), g !== void 0 && g < 1 && y.setAttribute("stop-opacity", String(g)), u.appendChild(y);
      }
      l = i.createElementNS(Ht, "defs"), l.appendChild(u), n.insertBefore(l, n.firstChild), c.setAttribute("fill", "url(#sb-export-background)");
    }
    n.insertBefore(c, l ? l.nextSibling : n.firstChild), o = c;
  }
  const r = t?.backgroundGrain, a = Number(r?.opacity);
  if (r && Number.isFinite(a) && a > 0) {
    const c = (m, g, y, b) => typeof m == "number" && Number.isFinite(m) ? Math.min(Math.max(m, g), y) : b, l = i.createElementNS(Ht, "filter");
    l.setAttribute("id", "sb-export-grain"), l.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((m, g) => l.setAttribute(m, String(e[g])));
    const h = i.createElementNS(Ht, "feTurbulence");
    h.setAttribute("type", "fractalNoise"), h.setAttribute("baseFrequency", String(c(r.frequency, 0.2, 2, 0.9))), h.setAttribute("numOctaves", "2"), h.setAttribute("seed", String(Math.round(c(r.seed, 0, 9999, 1)))), h.setAttribute("stitchTiles", "stitch");
    const d = i.createElementNS(Ht, "feColorMatrix");
    d.setAttribute("type", "saturate"), d.setAttribute("values", "0"), l.append(h, d);
    const u = i.createElementNS(Ht, "defs");
    u.appendChild(l);
    const f = ro(i, e);
    f.setAttribute("data-background-grain", ""), f.setAttribute("filter", "url(#sb-export-grain)"), f.setAttribute("opacity", String(Math.min(a, 0.3))), f.setAttribute("pointer-events", "none");
    const p = o ? o.nextSibling : n.firstChild;
    n.insertBefore(u, p), n.insertBefore(f, u.nextSibling);
  }
}
function Jf(n) {
  n.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function ro(n, t) {
  const e = n.createElementNS(Ht, "rect");
  return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function tp(n) {
  const t = Array.isArray(n?.backgroundGradientStops) ? n.backgroundGradientStops.filter((i) => i && Mi.test(String(i.color).trim()) && Number.isFinite(i.offset)).map((i) => ({ offset: Math.min(Math.max(i.offset, 0), 1), color: String(i.color).trim(), ...Number.isFinite(i.opacity) ? { opacity: Math.min(Math.max(i.opacity, 0), 1) } : {} })) : [];
  if (t.length > 1) return t;
  const e = Array.isArray(n?.backgroundGradientColors) ? n.backgroundGradientColors.filter((i) => Mi.test(String(i))) : [];
  return e.map((i, s) => ({ offset: s / (e.length - 1), color: i }));
}
const Zn = "data-export-omit", ep = "data-export-never";
function np(n) {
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
function ip(n, t, e) {
  const i = Array.from(t.querySelectorAll("g[data-board-chrome]"));
  if (!i.length) return [];
  const s = n?.boardChromes instanceof Set ? Array.from(n.boardChromes) : [], o = [];
  for (const r of i) {
    if (r.hasAttribute("data-board-badges")) continue;
    const a = r.getAttribute("data-board-scope") ?? "main", c = i.find((h) => h.hasAttribute("data-board-badges") && (h.getAttribute("data-board-scope") ?? "main") === a) ?? null, l = s.find((h) => h.scope === a && !h.draft);
    if (e || !l || r.hasAttribute("data-workshop-draft")) {
      r.remove(), c?.remove();
      continue;
    }
    try {
      l.paintPlain(r, c);
      const h = l.plainBox();
      h && [h.x, h.y, h.width, h.height].every(Number.isFinite) && o.push(h);
    } catch {
      r.remove(), c?.remove();
    }
  }
  return o;
}
function fa(n, t = {}, e) {
  return sp(n, t, [], e);
}
function sp(n, t, e, i, s) {
  const o = n.canvas;
  if (!o) {
    const a = "";
    return i?.(a), a;
  }
  const r = np(n);
  try {
    for (const m of r) m.setAttribute(Zn, "");
    let a;
    try {
      a = o.node.cloneNode(!0);
    } finally {
      for (const m of r) m.removeAttribute(Zn);
    }
    const c = [
      // All svg.select.js overlays (handles, rotate handle, bounding rect,
      // selection shape) — matched by prefix so none are missed.
      '[class*="svg_select"]',
      ".connection-handle",
      // node drag-to-connect plugs
      ".connector-handle",
      // line endpoint drag handles (distinct class!)
      ".connector-handle-glyph",
      // the marks on those handles (follows / pinned / free)
      ".line-tool-preview",
      // the line tool's line while drawing
      ".line-tool-tip",
      // UI chrome that shouldn't appear in an exported diagram:
      ".comment-badge",
      // comment-count badges (rendered in the node group)
      ".node-link-badge",
      // link indicator badge (also in the node group)
      // A playing video's player and its close button: a picture shows the poster
      // with its play button and caption (kept: they are the media note's look).
      ".media-note-player",
      ".media-note-close",
      ".node-cog",
      // selection toolbar (delete/connect/cog pill)
      ".node-toolbar",
      ".line-cog",
      // line selection pill (delete/cog) — parallel to the node cog
      ".line-toolbar",
      "#slate-coordinates",
      // Connector hit areas: invisible wide paths used only for click detection
      // (attribute-tagged, so the class selectors above miss them). Not visible
      // content — strip them so the export has no near-invisible cruft / bbox skew.
      '[connectortype="hitarea"]',
      // Layers drawn for the view and never part of the slate: the agents at work, their pointers (and edge markers) and
      // the ghosts of what they suggest. Nothing an agent has not had kept is part of the slate, so no picture shows it.
      // They are named by this one attribute, not by their own, so the canvas entry names nothing of the agents' drawing
      // (that stays in slateboxjs/presence).
      `[${ep}]`,
      // Notes left out of exports by their host, and their lines.
      `[${Zn}]`
    ];
    for (const m of c)
      a.querySelectorAll(m).forEach((y) => y.remove());
    const l = ip(n, a, !!(t.backgroundOnly || t.nodes));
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
          const _ = x.getAttribute("data-node-id"), C = n.nodes?.one?.(_)?.options;
          if (!C) continue;
          const M = C.x || 0, S = C.y || 0, E = C.width || 0, N = C.height || 0, P = Number(
            typeof C.rotate == "object" ? C.rotate?.rotationAngle : C.rotate
          ) || 0;
          if (P) {
            const O = M + E / 2, R = S + N / 2, $ = P * Math.PI / 180, K = Math.cos($), T = Math.sin($);
            for (const [B, H] of [
              [M, S],
              [M + E, S],
              [M + E, S + N],
              [M, S + N]
            ]) {
              const F = B - O, U = H - R, D = O + F * K - U * T, z = R + F * T + U * K;
              y = Math.min(y, D), b = Math.min(b, z), w = Math.max(w, D), v = Math.max(v, z);
            }
          } else
            y = Math.min(y, M), b = Math.min(b, S), w = Math.max(w, M + E), v = Math.max(v, S + N);
        }
        for (const x of l)
          y = Math.min(y, x.x), b = Math.min(b, x.y), w = Math.max(w, x.x + x.width), v = Math.max(v, x.y + x.height);
        if (isFinite(y) && w > y) {
          const x = w - y + 80, _ = v - b + 40 * 2;
          a.setAttribute(
            "viewBox",
            `${y - 40} ${b - 40} ${x} ${_}`
          ), a.setAttribute("width", String(Math.round(x))), a.setAttribute("height", String(Math.round(_))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
        }
      }
    } catch {
    }
    t.noBackground ? Jf(a) : Qf(a, n.options?.containerStyle);
    const u = ua(t);
    if (u !== "canvas" || t.a11y) {
      const m = Zd();
      m ? m.finishForMode(n, a, { mode: u, embedFonts: t.embedFonts, a11y: t.a11y, keepRoles: t.keepRoles }, e) : e.push(`The ${u} export is not loaded yet, so this is the canvas as drawn: call loadExportModes() first, or use exportSVGFile.`);
    }
    s?.(a);
    let p = new XMLSerializer().serializeToString(a);
    return p = `<?xml version="1.0" encoding="UTF-8"?>
` + p, i?.(p), p;
  } catch (a) {
    console.error("EXPORT_DEBUG: SVG export failed:", a);
    const c = "";
    return i?.(c), c;
  }
}
typeof TextEncoder < "u" && new TextEncoder();
const Vn = Object.freeze({ pictures: 40, bytes: 8 * 1024 * 1024, timeoutMs: 5e3 });
function op(n) {
  return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(n);
}
async function rp(n, t = globalThis.fetch) {
  if (!t || typeof FileReader > "u") return n;
  const e = /(<image\b[^>]*?\s(?:xlink:)?href=")([^"]+)(")/g, i = /* @__PURE__ */ new Set();
  for (const a of n.matchAll(e)) {
    const c = a[2].replace(/&amp;/g, "&");
    !/^data:/i.test(c) && i.size < Vn.pictures && i.add(c);
  }
  if (!i.size) return n;
  const s = typeof document < "u" ? document.baseURI : void 0, o = async (a) => {
    let c;
    try {
      c = new URL(a, s);
    } catch {
      return null;
    }
    if (c.protocol !== "https:" && c.protocol !== "http:") return null;
    const l = typeof AbortController < "u" ? new AbortController() : null, h = setTimeout(() => l?.abort(), Vn.timeoutMs);
    try {
      const d = await t(c.href, { mode: "cors", credentials: "omit", signal: l?.signal });
      if (!d.ok) return null;
      const u = await d.blob();
      return !u.size || u.size > Vn.bytes || !/^image\//.test(u.type) ? null : await new Promise((f) => {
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
    const c = await o(a);
    c && r.set(a, c);
  })), r.size ? n.replace(e, (a, c, l, h) => {
    const d = r.get(l.replace(/&amp;/g, "&"));
    return d ? `${c}${d}${h}` : a;
  }) : n;
}
async function ap(n, t = {}, e) {
  const i = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
  Kf({ ...t, mode: i }) && await Vd();
  const s = fa(n, { ...t, mode: i, size: void 0 }), o = s && op(s) ? await rp(s) : s;
  if (!o) {
    const a = t.asBinary ? new Blob() : "";
    return e?.(a), a;
  }
  const r = t.scale || 2;
  try {
    const a = n.canvas;
    let c, l;
    const h = o.match(
      /viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.\-]+)\s+([\d.\-]+)"/
    );
    if (h)
      c = parseFloat(h[1]), l = parseFloat(h[2]);
    else {
      const b = a.viewbox();
      c = b.width, l = b.height;
    }
    const d = c * r, u = l * r, f = document.createElement("canvas");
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
    const c = t.asBinary ? new Blob() : "";
    return e?.(c), c;
  }
}
const cp = /* @__PURE__ */ new Set([4401, 4403]);
function lp(n) {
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
function hp(n) {
  if (typeof n != "string" || !n) return null;
  const t = n.indexOf(".");
  if (t <= 0) return null;
  const e = lp(n.slice(0, t));
  if (!e) return null;
  try {
    const i = JSON.parse(e);
    return !i || typeof i != "object" || i.v !== 2 ? null : {
      v: 2,
      room: typeof i.room == "string" ? i.room : void 0,
      // Anything but an explicit write grant is read: the relay enforces the same.
      role: i.role === "write" ? "write" : "read",
      exp: typeof i.exp == "number" && Number.isFinite(i.exp) ? i.exp : void 0
    };
  } catch {
    return null;
  }
}
function ao(n) {
  const t = n && typeof n == "object" ? n : {};
  if (typeof t.token == "string" && t.token) {
    const i = hp(t.token), s = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : i?.exp ?? null;
    return {
      params: { token: t.token },
      // A token the engine cannot read is still sent (the relay decides), but grants
      // nothing here: the screen stays read-only until a readable write token arrives.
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
    // Legacy credentials carry no role: the relay lets them write, as before.
    role: "write",
    exp: null,
    kind: Object.keys(e).length ? "legacy" : "none"
  };
}
function dp(n) {
  if (!n || typeof n != "object") return null;
  const t = n, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
  return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function Qt(n, t) {
  if (n.t !== t.t) return n.t - t.t;
  if (n.c !== t.c) return n.c - t.c;
  const e = n.k ?? "", i = t.k ?? "";
  return e < i ? -1 : e > i ? 1 : 0;
}
const Ft = "onSlateReplaced", co = /* @__PURE__ */ new Set([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onMouseMoved"
]);
function De(n, t) {
  return {
    t: typeof t.timestamp == "number" ? t.timestamp : 0,
    c: typeof t.clientID == "number" ? t.clientID : 0,
    k: n
  };
}
function lo(n) {
  if (n.type !== "addRelationship" && n.type !== "removeRelationship") return null;
  const t = n.data?.id;
  return typeof t == "string" && t ? t : null;
}
const ho = (n, t) => Qt(De(n.key, n.pkg), De(t.key, t.pkg)), $t = "onNoteTraded", up = 5e3, Kn = (n) => "trade:" + n;
function an(n, t) {
  if (!n || n.type === Ft || n.type === $t) return n;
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
      const c = a.filter((l) => l?.id !== t);
      c.length !== a.length && (s = { ...s, [r]: c });
    } else a && typeof a == "object" && a.id === t && (s = { ...s, [r]: [] });
  }
  return s === e ? n : ["nodeOptions", "nodes"].every((r) => !Array.isArray(s[r]) || s[r].length === 0) && !i ? null : { ...n, data: s };
}
const fp = 2 * 60 * 1e3, uo = 60 * 1e3, fo = 3, po = 30 * 1e3;
function pp(n, t) {
  const e = /* @__PURE__ */ new Set(["set", "delete", "clear"]);
  return new Proxy(n, {
    get(i, s) {
      if (typeof s == "string" && e.has(s) && !t())
        return () => {
        };
      const o = Reflect.get(i, s, i);
      return typeof o == "function" ? o.bind(i) : o;
    }
  });
}
function mp(n) {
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
const Qn = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), mo = "node-order";
class gp {
  constructor(t, e = {}) {
    this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = ao(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this._relayRefusedSaid = !1, this.slate = t, this.options = {
      wsUrl: "ws://localhost:1234",
      roomName: "default-slate",
      userName: "",
      // empty = no label rendered (see renderCursor); hosts pass real names via onInitCollaboration
      userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
      ...e
    };
  }
  /**
   * The relay answered with words instead of a Yjs message. It does so only when it
   * refuses the connection ("Unauthenticated": the room's sign-in was missing, wrong
   * or too old), and it then never syncs this socket. Say so once, stop this provider
   * from waiting on (or reconnecting to) a socket that will never sync, and report
   * the status, instead of the collaboration library throwing "Unexpected end of
   * array" for every such frame.
   */
  relayRefused(t) {
    if (/unauthenticated|forbidden|expired/i.test(t)) {
      if (this.refreshFn() && !this.relayGaveUp && this.authFailures < fo) {
        this.renewAndReconnect("refused");
        return;
      }
      this.giveUpOnRelay(t);
    }
  }
  giveUpOnRelay(t) {
    this.relayGaveUp = !0, this.clearRenewTimer(), this._relayRefusedSaid || (this._relayRefusedSaid = !0, console.warn(
      "COLLAB: the collaboration relay refused this connection (" + t.slice(0, 40) + "). Live editing with others is off until the page is opened again."
    ));
    try {
      this.provider?.disconnect();
    } catch {
    }
  }
  /**
   * Initialize collaboration.
   * Requires yjs and y-websocket to be installed.
   */
  async init(t) {
    t && Object.assign(this.options, t), this.relayGaveUp = !1, this.renewedInPlace = !1, this.authFailures = 0;
    try {
      const e = this.options.Y || await import(
        /* @vite-ignore */
        "yjs"
      ), i = this.options.WebsocketProvider || (await import(
        /* @vite-ignore */
        "y-websocket"
      )).WebsocketProvider;
      if (!this.slate?.options) return;
      this.doc = new e.Doc(), this.clientID = this.doc.clientID;
      let s;
      const o = this.slate.options.events?.onInitCollaboration;
      if (o)
        try {
          s = await o(this.clientID.toString()) || void 0;
        } catch (c) {
          console.warn(
            "COLLAB_DEBUG: onInitCollaboration threw; using static options",
            c
          );
        }
      if (!this.slate?.options) {
        this.doc?.destroy?.(), this.doc = null;
        return;
      }
      s && (this.userBaseData = s, s.websocketUrl && (this.options.wsUrl = s.websocketUrl), s.websocketParams && (this.options.wsParams = s.websocketParams), typeof s.refreshWebsocketParams == "function" && (this.options.refreshWebsocketParams = s.refreshWebsocketParams), s.userName && (this.options.userName = s.userName), s.color && (this.options.userColor = s.color), s.personKey && (this.options.personKey = String(s.personKey))), this.useCredentials(this.options.wsParams), this.collabMap = pp(this.doc.getMap("collabPackages"), () => this.canWriteRoom()), this.collabMap.observe((c) => {
        c.transaction.local || this.applyRemoteChanges(c.keysChanged);
      });
      const r = mp((c) => this.relayRefused(c));
      this.provider = new i(
        this.options.wsUrl,
        this.options.roomName,
        this.doc,
        {
          connect: !0,
          params: { ...this.credentials.params },
          ...r ? { WebSocketPolyfill: r } : {}
        }
      ), this.provider.on?.("connection-close", (c) => this.connectionClosed(c)), this.scheduleRenewal(), this.awareness = this.provider.awareness, this.awareness.setLocalStateField("user", {
        name: this.options.userName,
        color: this.options.userColor,
        ...this.options.personKey ? { key: this.options.personKey } : {}
      });
      const a = () => {
        const c = this.getCollabUsers();
        this.options.onAwarenessChange?.(c), this.slate.options.events?.onCollaborationUsersChanged?.(c), this.renderRemoteCursors(c);
      };
      this.awareness.on("change", a), this.awareness.on(
        "update",
        ({
          added: c,
          updated: l,
          removed: h
        }) => {
          const d = Date.now();
          for (const u of c) this._cursorLastSeen.set(u, d);
          for (const u of l) this._cursorLastSeen.set(u, d);
          for (const u of h) this._cursorLastSeen.delete(u);
        }
      ), this.setupCursorTracking(), this.getCollabUsers().length > 0 && a(), this.provider.on("status", (c) => {
        this.isConnected = c.status === "connected", c.status !== "connected" && (this.synced = !1), c.status !== "connected" && this.clearRemoteCursors(), this.options.onStatusChange?.(c.status);
      }), this.provider.on("sync", (c) => this.roomSynced(c)), this.provider.synced && this.roomSynced(!0), this._cursorSweepTimer = setInterval(() => {
        this.slate?.canvas && this.awareness && this.renderRemoteCursors(this.getCollabUsers());
      }, 4e3), this.options.roomName, this.clientID;
    } catch (e) {
      const i = e;
      i.code === "MODULE_NOT_FOUND" || i.message?.includes("Cannot find module") ? console.warn(
        "COLLAB_DEBUG: yjs/y-websocket not installed. Collaboration disabled.",
        "Install with: npm install yjs y-websocket"
      ) : console.error("COLLAB_DEBUG: Failed to initialize collaboration:", i);
    }
  }
  /**
   * Execute collab packages locally (from Invoker).
   */
  invoke(t) {
    const e = Array.isArray(t) ? t : [t];
    for (const i of e)
      this.slate.screenGovernedPackage?.(i.type, i.data) !== null && (this.exe(i), this.slate.recordUndoFor?.(i.type));
  }
  /**
   * Send collab packages to remote peers.
   *
   * v1 contract: every send() surfaced back to the host through
   * `onSlateChanged` (the yjs local-echo drove the app's save flow), so
   * emit for each package after transmitting — the host's persistence
   * depends on it even when no collab server is connected.
   */
  send(t) {
    const e = (Array.isArray(t) ? t : [t]).flatMap((i) => {
      const s = this.slate.screenGovernedPackage?.(i.type, i.data);
      if (s === null) return [];
      const o = s === void 0 || s === i.data ? i : { ...i, data: s };
      if (Qn.has(o.type) && !Array.isArray(o.data?.order)) {
        const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
        return [{ ...o, data: { ...o.data, order: r } }];
      }
      return [o];
    });
    if (this.collabMap && this.canWriteRoom())
      for (const i of e) {
        for (const a of this.fromRecord) an(i, a) !== i && this.fromRecord.delete(a);
        for (const a of this.staleTradesIn(i)) this.tellRoomOfTrade(a);
        const s = `${i.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        if (i.type === Ft) {
          const a = this.tick(), c = [...this.ownTrades.keys()], l = c.length && i.data && typeof i.data == "object" ? { ...i.data, held: c } : i.data, h = { ...i, data: l, clientID: this.clientID, timestamp: a }, d = () => {
            this.pruneBeforeSlateReplacement(), this.collabMap.set(s, h);
          };
          this.doc ? this.doc.transact(d) : d(), this.adoptBaseline({ t: a, c: this.clientID, k: s }), this.run(async () => {
            const u = this.beforeRemote();
            await this.dropRoomCards(new Set(c)), this.afterRemote(u);
          });
          continue;
        }
        i.type === "onLinePropertiesChanged" && this.pruneSupersededLineProperty(i.data);
        const o = { ...i, clientID: this.clientID, timestamp: this.tick() }, r = lo(i);
        if (r && this.lineStamps.set(r, { t: o.timestamp, c: this.clientID, k: s }), i.type === "onNodeTextChanged" && typeof i.data?.text == "string" ? this.storeNodeText(s, o) : Qn.has(i.type) ? this.storeNodeOrder(o) : this.collabMap.set(s, o), i.type === "onNodeDeleted") {
          const a = i.data?.id;
          a != null && this.pruneNodePackages(a);
        }
      }
    for (const i of e)
      this.slate.emitSlateChange?.(i.type, i.data);
  }
  /**
   * Packages arrived from the room: one edit from a person on the slate, or the
   * whole room when this client joins.
   *
   * They are applied in the order they were written, one after the other, each
   * waiting until the notes before it are drawn. Yjs hands them over grouped by
   * the client that wrote them, not by time, and a note is built a moment after
   * it is added: applied as they came, in one go, a rename reached a note that
   * was not drawn yet and was lost, and a replacement written by one client
   * could land on top of later work by another.
   */
  applyRemoteChanges(t) {
    const e = [], i = /* @__PURE__ */ new Set();
    let s = !1;
    for (const a of t) {
      const c = this.collabMap.get(a);
      if (c) {
        if (this.sawTime(c.timestamp), c.type === Ft) {
          s = !0;
          continue;
        }
        c.type !== $t && (e.push({ key: a, pkg: c }), c.type === "onNodeTextChanged" && typeof c.data?.text == "string" && i.add(c.data.id));
      }
    }
    if (s) {
      const a = this.newestReplacement(), c = this.knownBaseline();
      if (a && (!c || Qt(a.stamp, c) > 0)) {
        this.run(() => this.rebuildFrom(a));
        return;
      }
      this.dropOlderReplacements(a);
    }
    if (e.length === 0) {
      this.scheduleTradeFix();
      return;
    }
    e.sort(ho);
    const o = this.latestLabels(i), r = e.some(({ pkg: a }) => !co.has(a.type));
    this.run(() => {
      const a = r ? this.beforeRemote() : null, c = this.applyInOrder(e, o), l = () => {
        this.scheduleTradeFix(), r && this.afterRemote(a);
      };
      if (c) return c.then(l);
      l();
    });
  }
  // Old clients gave every label edit a separate key. Even an untouched
  // pre-upgrade room must replay its latest stored label on a late join.
  latestLabels(t) {
    const e = /* @__PURE__ */ new Map();
    return t.size && this.collabMap.forEach((i, s) => {
      if (i.type !== "onNodeTextChanged" || typeof i.data?.text != "string" || !t.has(i.data.id)) return;
      const o = e.get(i.data.id), r = i.timestamp ?? 0;
      (!o || r > o.timestamp || r === o.timestamp && s > o.key) && e.set(i.data.id, { key: s, timestamp: r });
    }), new Map([...e].map(([i, s]) => [i, s.key]));
  }
  /**
   * Apply packages in the given order. Returns nothing when all of them could be
   * applied at once, or a promise when one had to wait for notes to be drawn or
   * for a document load to finish.
   */
  applyInOrder(t, e, i = 0, s = -1) {
    for (let o = i; o < t.length; o++) {
      if (!this.collabMap || !this.slate) return;
      const r = s === o ? null : this.slate.whenBuilt?.();
      if (r) return r.then(() => this.applyInOrder(t, e, o, o));
      const { key: a } = t[o];
      let { pkg: c } = t[o];
      const l = this.screenTraded(c);
      if (!l || this.staleLineChange(a, l)) continue;
      if (c = l, c.type === "onNodeTextChanged" && typeof c.data?.text == "string" && e.get(c.data.id) !== a) {
        const { text: d, ...u } = c.data;
        if (!Object.keys(u).some((f) => f !== "id")) continue;
        c = { ...c, data: u };
      }
      let h;
      try {
        h = this.applyRoomPackage(c);
      } catch (d) {
        console.warn("COLLAB_DEBUG: A package from the room could not be applied:", c.type, d);
      }
      if (h && typeof h.then == "function")
        return h.then(
          () => this.applyInOrder(t, e, o + 1),
          () => this.applyInOrder(t, e, o + 1)
        );
    }
  }
  /**
   * Rebuild the slate from a whole-slate replacement in the room, then apply
   * everything else the room holds, in the order it was written. Those packages
   * were written by people who had not seen the replacement yet, or after it, so
   * they belong on top of it: this client may have applied some of them before,
   * and the replacement has just removed what they did.
   */
  async rebuildFrom(t) {
    if (!this.collabMap || !this.slate || (await this.slate.whenBuilt?.(), !this.collabMap || !this.slate)) return;
    const e = this.knownBaseline();
    if (e && Qt(t.stamp, e) <= 0) return;
    const i = !!this.baseline && this.baseline.c === this.clientID && this.clientID !== 0, s = this.hostChangeAt > 0 && Date.now() - this.hostChangeAt < up, o = this.beforeRemote(), r = Array.isArray(t.pkg.data?.held) ? t.pkg.data.held : [], a = /* @__PURE__ */ new Map();
    for (const h of [...r, ...this.ownTrades.keys()]) {
      if (typeof h != "string" || a.has(h)) continue;
      const d = this.slate.nodes?.one?.(h);
      a.set(h, d ? yt(d.options) : null);
    }
    this.adoptBaseline(t.stamp), this.lineStamps.clear();
    try {
      await this.handleRemotePackage(t.pkg);
    } catch (h) {
      console.warn("COLLAB_DEBUG: The room's replacement could not be applied:", h);
    }
    if (!this.collabMap || !this.slate) return;
    this.adoptBaseline(t.stamp), this.dropOlderReplacements(t);
    for (const [h, d] of a) {
      const u = this.slate.nodes?.one?.(h);
      try {
        d && !u ? await this.handleRemotePackage({ type: "onNodeAdded", data: { id: h, nodeOptions: [{ ...d, id: h }] } }) : !d && u && await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: h, isComment: !1 } });
      } catch (f) {
        console.warn("COLLAB_DEBUG: A note whose trade is on its way could not be kept:", f);
      }
    }
    await this.dropRoomCards(new Set(a.keys()));
    const c = [], l = /* @__PURE__ */ new Set();
    this.collabMap.forEach((h, d) => {
      !h || h.type === Ft || h.type === $t || (c.push({ key: d, pkg: h }), h.type === "onNodeTextChanged" && typeof h.data?.text == "string" && l.add(h.data.id));
    }), c.sort(ho), await this.applyInOrder(c, this.latestLabels(l)), await this.enforceStaleTrades(), this.afterRemote(o), this.scheduleTradeFix(), (i || s) && this.slate && this.slate.emitSlateChange?.(Ft, { action: "superseded" });
  }
  /** Run a batch now if nothing from the room is still being applied, else after it. */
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
  /** Resolves when every package received from the room so far has been applied. */
  whenApplied() {
    return this.applying ?? Promise.resolve();
  }
  /** The slate just before packages from the room are applied, for the undo history (see afterRemote). */
  beforeRemote() {
    try {
      return this.slate?.undoRedo?.beforeRemote?.() ?? null;
    } catch {
      return null;
    }
  }
  /**
   * Packages from the room have been applied. The person's undo history takes
   * them in, so a later undo of their own work does not also take away what
   * other people did, before or after that work (see UndoRedo.absorbRemote).
   */
  afterRemote(t) {
    try {
      this.slate?.undoRedo?.absorbRemote?.(t);
    } catch (e) {
      console.warn("COLLAB_DEBUG: Undo history could not take in the room's changes:", e);
    }
  }
  // ─── Trades the server decided ───────────────────────────────────
  /**
   * The host tells of the trades its server has stored (the newest per note) and the workshop
   * revision they are complete through. A trade not heard of before is drawn here at once (the
   * note leaves the canvas, or arrives as the server saved it), as a change from someone else;
   * and when the room has not been told of it (the page that made it went away first), this
   * client tells it a moment later, unless someone else has by then.
   */
  settleTrades(t, e) {
    this.absorbLoadedTrades(), this.learnTrades(t, e, !1);
  }
  /** The workshop revision this screen has every trade drawn through: what its drawing save holds. */
  tradesSettledThrough() {
    return this.absorbLoadedTrades(), this.tradesThrough;
  }
  /**
   * This person's own copy of a traded note was taken away (someone else made the same trade
   * first): the note is drawn again as the server has it, when the server's trade says it is one.
   */
  keepTrade(t) {
    this.tradeTruth.has(t) && this.run(async () => {
      await this.enforceTrade(t);
    });
  }
  /**
   * The page that made a trade heard the server took it: the room is told now. Returns false when
   * the host has told of no trade of this note, so the caller sends its packages as before.
   */
  tellRoomOfTrade(t) {
    return this.absorbLoadedTrades(), this.trades.has(t) ? (this.staleTrade(t) && this.writeTrades([t]), !0) : !1;
  }
  /**
   * A trade of this person's own, of note `id`, is on its way to the server until `answered`
   * settles. Until then this screen's copy of the note is the newest there is: an older trade the
   * server tells of meanwhile is not drawn over it, and the room is not told from it.
   */
  holdTrade(t, e) {
    this.ownTrades.set(t, (this.ownTrades.get(t) ?? 0) + 1);
    const i = () => {
      const s = (this.ownTrades.get(t) ?? 1) - 1;
      s > 0 ? this.ownTrades.set(t, s) : this.ownTrades.delete(t), this.scheduleTradeFix();
    };
    e.then(i, i);
  }
  /**
   * The slate handed its host a change (onSlateChanged), which the host saves. A whole-slate
   * replacement from someone else that this client rebuilds from soon after was not in that save:
   * the host is then handed the slate again, as rebuilt (see rebuildFrom).
   */
  noteHostChange(t) {
    co.has(t) || (this.hostChangeAt = Date.now());
  }
  /** The room has been synced with (or lost). */
  roomSynced(t) {
    this.synced = t, t && (this.authFailures = 0), t && this.scheduleTradeFix();
  }
  /**
   * The trades the loaded document records (options.collabTrades), once it is drawn: what that
   * document holds of each traded note is what the note is until the room is told.
   */
  absorbLoadedTrades(t = !1) {
    const e = this.slate?.options, i = e?.collabTrades;
    !i || typeof i != "object" || !t && this.slate.isLoading?.() || (delete e.collabTrades, this.learnTrades(i.trades, i.through, !0));
  }
  learnTrades(t, e, i) {
    if (typeof e == "number" && e > this.tradesThrough && (this.tradesThrough = e), !t || typeof t != "object") return;
    const s = [];
    for (const [o, r] of Object.entries(t)) {
      if (!r || typeof r.r != "number" || r.as !== "card" && r.as !== "note") continue;
      const a = typeof r.id == "string" && r.id ? r.id : o, c = this.trades.get(a);
      if (!(c && c.r >= r.r))
        if (this.trades.set(a, r), this.tradeLines.set(a, r.as === "note" && Array.isArray(r.lines) ? r.lines.filter((l) => l && typeof l.id == "string") : []), i) {
          const l = this.slate?.nodes?.one?.(a);
          this.tradeTruth.set(a, l ? yt(l.options) : null), l && this.fromRecord.add(a);
        } else {
          const l = r.as === "note" ? r.note?.options : null;
          this.tradeTruth.set(a, l ? { ...l, id: a } : null), s.push(a);
        }
    }
    s.length && this.run(() => {
      const o = this.beforeRemote();
      return Promise.all(s.map((r) => this.enforceTrade(r))).then(() => this.afterRemote(o));
    }), this.scheduleTradeFix();
  }
  /** The newest trade of `id` the host told of is later than the one the room was told of. */
  staleTrade(t) {
    const e = this.trades.get(t);
    if (!e || !this.collabMap) return !1;
    const i = this.collabMap.get(Kn(t));
    return (i?.type === $t && typeof i.data?.r == "number" ? i.data.r : 0) < e.r;
  }
  staleTradesIn(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || t?.type === $t || t?.type === Ft) return [];
    const e = [];
    for (const i of this.trades.keys())
      an(t, i) !== t && this.staleTrade(i) && e.push(i);
    return e;
  }
  /** The package less what it says about notes whose trade the room has not been told of. */
  screenTraded(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || !t) return t;
    let e = t;
    for (const i of this.trades.keys()) {
      if (!e) break;
      const s = an(e, i);
      s !== e && this.staleTrade(i) && (e = s);
    }
    return e;
  }
  /**
   * A package from the room. The room's half of a trade (an arrival marked `traded`) is the note as
   * the trader had it when the room was told: a screen that drew the note from the server's record
   * (which holds it as the play saved it) takes the half's copy instead, so a move or an edit the
   * trader made before its answer came back is not lost there. Anything else is applied as it is.
   */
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
  /**
   * Take off every note the room's trade records say became a card, unless a newer trade of it is
   * known here, or its trade is on its way (`skip`, and this person's own). A whole-slate
   * replacement is drawn from someone's undo history, which can be older than the trade: the room
   * never brings back a note the server's trade record says is a card.
   */
  async dropRoomCards(t) {
    if (!this.collabMap || !this.slate) return;
    const e = [];
    this.collabMap.forEach((i) => {
      if (i?.type !== $t) return;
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
  /** Draw note `id` as its trade says, when it is not: take it off, or put it on. */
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
  /** Draw the lines the server's record of a trade to a note joined it with (those both of whose notes are here). */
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
  /**
   * Some trade the room has not been told of: tell it in a moment (a second or two, so the page
   * that made the trade, or another screen, usually does first). Only once this client has the
   * room: before that it cannot know what the room was told.
   */
  scheduleTradeFix() {
    this.tradeFixTimer || !this.synced || !this.collabMap || !this.trades.size || [...this.trades.keys()].some((t) => this.staleTrade(t) && !this.ownTrades.has(t)) && (this.tradeFixTimer = setTimeout(() => {
      this.tradeFixTimer = null, !(!this.synced || !this.collabMap) && this.run(async () => {
        await this.enforceStaleTrades();
        const t = [...this.trades.keys()].filter((e) => this.staleTrade(e) && !this.ownTrades.has(e));
        t.length && this.writeTrades(t);
      });
    }, 1e3 + Math.floor(Math.random() * 1e3)));
  }
  /**
   * Tell the room of the trades of these notes, in one step: every package about each note goes,
   * then the note as this screen draws it (its arrival, or its removal), then the record that the
   * room has been told. A client that joins after replays the note from there on.
   */
  writeTrades(t) {
    if (!this.collabMap || !this.synced || !t.length) return;
    const e = () => {
      for (const i of t) {
        const s = this.trades.get(i);
        if (!s) continue;
        const o = [];
        this.collabMap.forEach((d, u) => {
          if (u === Kn(i)) return;
          const f = an(d, i);
          f !== d && o.push([u, f]);
        });
        for (const [d, u] of o)
          u ? this.collabMap.set(d, u) : this.collabMap.delete(d);
        const r = s.as === "card" ? null : this.slate?.nodes?.one?.(i), a = s.as === "card" ? null : this.tradeTruth.get(i), c = r ? yt(r.options) : a, l = c ? { type: "onNodeAdded", data: { id: i, nodeOptions: { ...c, id: i }, traded: s.r } } : { type: "onNodeDeleted", data: { id: i, isComment: !1, traded: s.r } };
        this.fromRecord.delete(i);
        const h = `${l.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        if (this.collabMap.set(h, { ...l, clientID: this.clientID, timestamp: this.tick() }), c)
          for (const d of this.tradeLines.get(i) ?? []) {
            const u = `addRelationship_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
            this.collabMap.set(u, { type: "addRelationship", data: { ...d }, clientID: this.clientID, timestamp: this.tick() });
          }
        this.collabMap.set(Kn(i), {
          type: $t,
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
  /**
   * An add or remove of a line from the room that is older than the latest one this
   * screen has made or applied for that line: someone else's move of the line's end
   * that lost to a later one. True means skip it; otherwise it becomes the latest.
   */
  staleLineChange(t, e) {
    const i = lo(e);
    if (!i) return !1;
    const s = De(t, e), o = this.lineStamps.get(i);
    return o && Qt(s, o) < 0 ? !0 : (this.lineStamps.set(i, s), !1);
  }
  /** Stamp for a package this client is about to write: later than all it has seen. */
  tick() {
    return this.knownBaseline(), this.clock = Math.max(Date.now(), this.clock + 1), this.clock;
  }
  sawTime(t) {
    typeof t == "number" && t > this.clock && (this.clock = t);
  }
  /**
   * The replacement this slate is built on: the one this client last applied or
   * wrote, or the one the loaded document says it already holds, whichever is
   * later. A document stored after an undo carries that undo's stamp, so the
   * client that loads it keeps the stored document and applies only what the
   * room holds beside the replacement, instead of rebuilding the slate from the
   * room's copy.
   */
  knownBaseline() {
    const t = this.slate?.options?.collabBaseline, e = t && typeof t.t == "number" && t.id === this.slate.options.id ? { t: t.t, c: typeof t.c == "number" ? t.c : 0, k: t.k } : null;
    return e && this.sawTime(e.t), this.baseline ? e ? Qt(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
  }
  /**
   * The host loaded a document into this slate (loadJSON). If the slate already
   * holds a later replacement than that document says it does (an older version
   * put back by the host), the slate keeps saying so: the next stored document
   * must not send the clients that load it back to the room's copy.
   */
  documentLoaded() {
    this.baseline && this.knownBaseline() === this.baseline && this.adoptBaseline(this.baseline), this.absorbLoadedTrades(!0);
  }
  adoptBaseline(t) {
    this.baseline = t, this.sawTime(t.t);
    const e = this.slate?.options;
    e && (e.collabBaseline = { id: e.id, t: t.t, c: t.c, k: t.k });
  }
  /** The latest whole-slate replacement the room holds. */
  newestReplacement() {
    let t = null;
    return this.collabMap?.forEach((e, i) => {
      if (e?.type !== Ft) return;
      const s = De(i, e);
      (!t || Qt(s, t.stamp) > 0) && (t = { key: i, pkg: e, stamp: s });
    }), t;
  }
  /** Take replacements that lost to a later one out of the room. */
  dropOlderReplacements(t) {
    if (!this.collabMap) return;
    const e = this.knownBaseline(), i = [];
    if (this.collabMap.forEach((o, r) => {
      o?.type !== Ft || r === t?.key || e && Qt(De(r, o), e) < 0 && i.push(r);
    }), i.length === 0) return;
    const s = () => i.forEach((o) => this.collabMap.delete(o));
    try {
      this.doc ? this.doc.transact(s) : s();
    } catch {
    }
  }
  // The room is replayed on every reload, in no fixed order, on top of the
  // stored slate. "Bring note x to front" replayed after notes were added would
  // lift x above them, and the next autosave would keep that. So the room keeps
  // one z-order entry, the whole list order of the latest change; applying it
  // (NodesManager.applyOrder) leaves notes added since in their places.
  storeNodeOrder(t) {
    const e = () => {
      this.collabMap.forEach((i, s) => {
        s !== mo && Qn.has(i.type) && this.collabMap.delete(s);
      }), this.collabMap.set(mo, t);
    };
    this.doc ? this.doc.transact(e) : e();
  }
  // Y.Map chooses one convergent label per node, including simultaneous
  // edits. Random keys retain every old label and replay them in varying order.
  storeNodeText(t, e) {
    const { id: i, text: s, ...o } = e.data, r = "node-text:" + i, a = () => {
      this.collabMap.forEach((c, l) => {
        if (l === r || c.type !== "onNodeTextChanged" || c.data?.id !== i || c.data.text === void 0) return;
        const { text: h, ...d } = c.data;
        Object.keys(d).some((u) => u !== "id") ? this.collabMap.set(l, { ...c, data: d }) : this.collabMap.delete(l);
      }), Object.keys(o).length && this.collabMap.set(t, { ...e, data: { id: i, ...o } }), this.collabMap.set(r, { ...e, data: { id: i, text: s } });
    };
    this.doc ? this.doc.transact(a) : a();
  }
  /**
   * Remove a node's accumulated packages (onNodeAdded + onNodeXXXChanged) from
   * the shared collab doc so a reload/sync replay can't recreate a deleted node.
   * Keeps onNodeDeleted tombstones (harmless no-ops on replay). Node packages
   * carry data.id; move/batch packages use array data and are left alone.
   */
  pruneNodePackages(t) {
    if (this.collabMap)
      try {
        const e = [];
        this.collabMap.forEach((i, s) => {
          const o = i?.data;
          (o && !Array.isArray(o) ? o.id : void 0) === t && i?.type !== "onNodeDeleted" && e.push(s);
        });
        for (const i of e) this.collabMap.delete(i);
      } catch {
      }
  }
  /** Remove the mutation replay log before installing a full-state baseline. */
  pruneBeforeSlateReplacement() {
    if (this.collabMap)
      try {
        const t = [];
        this.collabMap.forEach((e, i) => {
          e?.type !== $t && t.push(i);
        });
        for (const e of t) this.collabMap.delete(e);
      } catch {
      }
  }
  /**
   * Remove earlier onLinePropertiesChanged packages that target the SAME
   * property on the SAME association, so a reload/sync replay applies only the
   * latest value. Matches on (node id, associationId, prop). Guards the "the
   * Absolute/Relative (and Bezier/Orthogonal) toggle reverts after reload" bug:
   * the doc kept both the old and new value and replay order — not recency —
   * decided the winner.
   */
  pruneSupersededLineProperty(t) {
    if (!this.collabMap || !t || Array.isArray(t)) return;
    const { id: e, associationId: i, prop: s } = t;
    if (s != null)
      try {
        const o = [];
        this.collabMap.forEach((r, a) => {
          if (r?.type !== "onLinePropertiesChanged") return;
          const c = r?.data;
          !c || Array.isArray(c) || c.id === e && c.associationId === i && c.prop === s && o.push(a);
        });
        for (const r of o) this.collabMap.delete(r);
      } catch {
      }
  }
  /**
   * Execute a single collab package using the Invoker.
   */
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
  /**
   * Update local cursor position and broadcast to peers.
   */
  /**
   * Merge additional data into this client's awareness "user" state
   * (v1 parity: `collab.updateUserData(data)`), e.g. custom status the
   * host app broadcasts to other collaborators.
   */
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
  /**
   * Track this client's pointer over the canvas and broadcast its WORLD
   * position (via the SVG CTM, so it's pan/zoom-independent) to peers. Remote
   * clients render it through renderCursor(). Throttled to ~25fps.
   */
  setupCursorTracking() {
    const t = this.slate.canvas?.node;
    if (!t || typeof t.addEventListener != "function" || this._cursorMoveHandler) return;
    let e = 0;
    this._cursorMoveHandler = (i) => {
      const s = typeof performance < "u" ? performance.now() : +/* @__PURE__ */ new Date();
      if (!(s - e < 40)) {
        e = s;
        try {
          const o = this.slate.canvas.point(i.clientX, i.clientY);
          this.updateCursor(o.x, o.y);
        } catch {
        }
      }
    }, t.addEventListener("pointermove", this._cursorMoveHandler), this._cursorTrackingNode = t;
  }
  /** Remove every rendered remote cursor (drops/reconnects, disconnect). */
  clearRemoteCursors() {
    for (const [, t] of this.cursorElements)
      try {
        t.remove();
      } catch {
      }
    this.cursorElements.clear();
  }
  /**
   * Render (or update) remote collaborators' cursors and remove cursors for
   * clients that have left. Called on every awareness change.
   */
  renderRemoteCursors(t) {
    if (!this.slate.canvas) return;
    const e = this.options.cursorStaleMs ?? 45e3, i = Date.now(), s = t.filter((r) => {
      if (!r.cursor) return !1;
      const a = this._cursorLastSeen.get(r.clientID);
      return a === void 0 ? (this._cursorLastSeen.set(r.clientID, i), !0) : i - a <= e;
    }), o = new Set(s.map((r) => r.clientID));
    for (const [r, a] of this.cursorElements)
      if (!o.has(r)) {
        try {
          a.remove();
        } catch {
        }
        this.cursorElements.delete(r), this._cursorLastSeen.delete(r);
      }
    for (const r of s)
      this.renderCursor(r);
  }
  /**
   * Render a remote cursor on the canvas, reusing its group across updates so
   * frequent cursor moves don't thrash the DOM.
   */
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
        const c = 8, l = 4;
        s.rect(r + c * 2, a + l * 2).radius(6).fill("#fff").stroke({ color: t.color, width: 1 }).back(), o.move(c, l), s.transform({ translateX: 16, translateY: 6 });
      }
      e.attr("pointer-events", "none"), this.cursorElements.set(t.clientID, e);
    }
    e.transform({ translateX: t.cursor.x, translateY: t.cursor.y });
  }
  /**
   * Get all connected collaboration users.
   */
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
  /**
   * Disconnect from collaboration.
   */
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
    this.doc && (this.doc.destroy(), this.doc = null), this.collabMap = null, this.awareness = null, this.isConnected = !1, this.synced = !1, this.tradeFixTimer && clearTimeout(this.tradeFixTimer), this.tradeFixTimer = null, this.applying = null;
  }
  /** Check if collaboration is connected */
  isCollabConnected() {
    return this.isConnected;
  }
  /** Destroy the collab instance, disconnecting and cleaning up all resources */
  destroy() {
    this.disconnect(), this.slate = null, this.options = {};
  }
  /** Get client ID */
  getClientID() {
    return this.clientID;
  }
  // ─── Relay credentials ───────────────────────────────────────────
  /** The role the relay grants this screen ('write' with legacy credentials). */
  getRole() {
    return this.role;
  }
  /** True when the relay lets this screen only watch: no local edit is made or sent. */
  isReadOnlyRole() {
    return this.role === "read";
  }
  canWriteRoom() {
    return this.role === "write";
  }
  refreshFn() {
    const t = this.options?.refreshWebsocketParams ?? this.slate?.options?.events?.onRefreshCollaboration;
    return typeof t == "function" ? t : null;
  }
  /** Take these credentials as the ones in hand. True when the role changed. */
  useCredentials(t) {
    this.options.wsParams = t || void 0, this.credentials = ao(t);
    const e = this.role;
    return this.role = this.credentials.role, this.credentials.kind === "token" && "" + this.role + (this.credentials.exp ? Math.round(this.msLeft() / 1e3) + "s left" : "no expiry"), e !== this.role;
  }
  /** Milliseconds until the token in hand runs out (Infinity when it does not). */
  msLeft() {
    const t = this.credentials.exp;
    return t == null ? 1 / 0 : t * 1e3 - Date.now();
  }
  clearRenewTimer() {
    this.renewTimer && clearTimeout(this.renewTimer), this.renewTimer = null;
  }
  /**
   * Ask for a new token a little before this one runs out, so any reconnect has a good one.
   * The relay closes a socket (4401) when the token it opened with runs out; the reconnect
   * then carries the token renewed here.
   */
  scheduleRenewal(t) {
    if (this.clearRenewTimer(), this.relayGaveUp || !this.refreshFn() || this.credentials.kind !== "token") return;
    const e = this.msLeft();
    if (!Number.isFinite(e)) return;
    const i = t ?? Math.max(5e3, e - fp);
    this.renewTimer = setTimeout(() => {
      this.renewTimer = null, this.renewInPlace();
    }, Math.min(i, 24 * 60 * 60 * 1e3));
  }
  /** Ask the host for new credentials. Null when it gave none (no access); throws on failure. */
  async askHost(t) {
    const e = this.refreshFn();
    return e ? dp(await e(t)) : null;
  }
  /** The timer's renewal: new params for the next reconnect, the socket left as it is. */
  async renewInPlace() {
    if (this.renewing || !this.provider) return;
    const t = this.provider;
    let e;
    try {
      e = await this.askHost(this.msLeft() > 0 ? "expiring" : "expired");
    } catch (s) {
      console.warn("COLLAB: could not renew the collaboration token; trying again soon", s), this.provider === t && this.scheduleRenewal(po);
      return;
    }
    if (this.provider !== t) return;
    if (!e) {
      this.giveUpOnRelay("access ended");
      return;
    }
    const i = this.useCredentials(e);
    t.params = { ...this.credentials.params }, i ? this.reconnect(t) : this.renewedInPlace = !0, this.scheduleRenewal();
  }
  /** The socket closed: renew first when the relay refused it or the token is about to run out. */
  connectionClosed(t) {
    if (this.relayGaveUp || this.renewing) return;
    const e = typeof t?.code == "number" ? t.code : 0, i = this.renewedInPlace;
    if (this.renewedInPlace = !1, !(e === 4401 && i && this.credentials.kind === "token" && this.msLeft() > uo)) {
      if (cp.has(e)) {
        if (!this.refreshFn() || this.authFailures >= fo) {
          this.giveUpOnRelay("closed " + e);
          return;
        }
        this.renewAndReconnect(e === 4403 ? "refused" : "expired");
        return;
      }
      this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < uo && this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
    }
  }
  /** Close and open the provider's socket again with the params in hand. */
  reconnect(t) {
    this.renewedInPlace = !1;
    try {
      t.disconnect();
    } catch {
    }
    t.params = { ...this.credentials.params }, t.connect();
  }
  /**
   * Stop the provider's own retry (it would send the same refused token), ask the host for
   * a new token, and connect with it.
   */
  renewAndReconnect(t) {
    if (this.renewing || !this.provider) return;
    const e = this.provider;
    this.authFailures++, this.clearRenewTimer(), this.renewing = (async () => {
      if (await Promise.resolve(), this.provider !== e) return;
      try {
        e.disconnect();
      } catch {
      }
      let i = null, s = !1;
      try {
        i = await this.askHost(t);
      } catch (o) {
        s = !0, console.warn("COLLAB: could not renew the collaboration token", o);
      }
      if (this.provider === e) {
        if (this.renewing = null, !i) {
          if (s) {
            this.authFailures--, this.renewTimer = setTimeout(() => {
              this.renewTimer = null, this.renewAndReconnect(t);
            }, po);
            return;
          }
          this.giveUpOnRelay(s ? "renewal failed" : "access ended");
          return;
        }
        this.useCredentials(i), e.params = { ...this.credentials.params }, e.connect(), this.scheduleRenewal();
      }
    })().finally(() => {
      this.provider === e && (this.renewing = null);
    });
  }
  // ─── Private ─────────────────────────────────────────────────────
  handleRemotePackage(t) {
    t.type;
    const e = this.exe(t);
    return this.options.onReceive?.(t), e;
  }
}
function pa(n) {
  const { x: t, y: e, width: i, height: s } = n, o = n.rotationAngle || 0;
  if (!o) return { minX: t, minY: e, maxX: t + i, maxY: e + s };
  const r = t + i / 2, a = e + s / 2, c = o * Math.PI / 180, l = Math.cos(c), h = Math.sin(c);
  let d = 1 / 0, u = 1 / 0, f = -1 / 0, p = -1 / 0;
  for (const [g, y] of [[t, e], [t + i, e], [t + i, e + s], [t, e + s]]) {
    const b = g - r, w = y - a, v = r + b * l - w * h, x = a + b * h + w * l;
    d = Math.min(d, v), u = Math.min(u, x), f = Math.max(f, v), p = Math.max(p, x);
  }
  const m = (g) => Math.round(g * 1e6) / 1e6;
  return { minX: m(d), minY: m(u), maxX: m(f), maxY: m(p) };
}
function yp(n, t) {
  if (t.length < 2) return [];
  const e = t.map(pa), i = Math.min(...e.map((l) => l.minX)), s = Math.max(...e.map((l) => l.maxX)), o = Math.min(...e.map((l) => l.minY)), r = Math.max(...e.map((l) => l.maxY)), a = (i + s) / 2, c = (o + r) / 2;
  return t.map((l, h) => {
    const d = e[h];
    let { x: u, y: f } = l;
    return n === "left" ? u += i - d.minX : n === "right" ? u += s - d.maxX : n === "centerH" ? u += a - (d.minX + d.maxX) / 2 : n === "top" ? f += o - d.minY : n === "bottom" ? f += r - d.maxY : n === "middle" && (f += c - (d.minY + d.maxY) / 2), { id: l.id, x: u, y: f };
  });
}
function bp(n, t) {
  if (t.length < 3) return [];
  const e = t.map((u, f) => ({ box: u, index: f, b: pa(u) })), i = n === "horizontal", s = (u) => i ? u.b.minX : u.b.minY, o = (u) => i ? u.b.maxX - u.b.minX : u.b.maxY - u.b.minY, r = [...e].sort((u, f) => s(u) - s(f) || u.index - f.index), a = s(r[0]), l = (r.reduce((u, f) => Math.max(u, s(f) + o(f)), -1 / 0) - a - r.reduce((u, f) => u + o(f), 0)) / (r.length - 1), h = /* @__PURE__ */ new Map();
  let d = a;
  for (const u of r) {
    const f = d - s(u);
    h.set(u.index, {
      id: u.box.id,
      x: i ? u.box.x + f : u.box.x,
      y: i ? u.box.y : u.box.y + f
    }), d += o(u) + l;
  }
  return e.map((u) => h.get(u.index));
}
function Ei(n, t, e) {
  const i = Math.min(n.x + n.width + e - t.x, t.x + t.width + e - n.x), s = Math.min(n.y + n.height + e - t.y, t.y + t.height + e - n.y);
  return i > 0 && s > 0 ? { x: i, y: s } : null;
}
const wp = 4e6;
function vp(n, t, { gap: e = 20 } = {}) {
  const i = n.map((h) => ({ ...h })), s = t.map((h) => ({ ...h })), o = (h, d, u, f, p) => {
    const m = h.x + h.width / 2 - (d.x + d.width / 2), g = h.y + h.height / 2 - (d.y + d.height / 2);
    u.y <= u.x ? h.y += (g > 0 || g === 0 && p > 0 ? 1 : -1) * u.y * f : h.x += (m > 0 || m === 0 && p > 0 ? 1 : -1) * u.x * f;
  }, r = Math.max(1, i.length * (s.length + i.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(wp / r)));
  let c = !1;
  for (let h = 0; h < a; h += 1) {
    let d = !1;
    for (let u = 0; u < i.length; u += 1) {
      for (const f of s) {
        const p = Ei(i[u], f, e);
        p && (o(i[u], f, p, 1, 1), d = !0);
      }
      for (let f = u + 1; f < i.length; f += 1) {
        const p = Ei(i[u], i[f], e);
        p && (o(i[u], i[f], p, 0.5, -1), o(i[f], i[u], p, 0.5, 1), d = !0);
      }
    }
    if (!d) {
      c = !0;
      break;
    }
  }
  const l = (h) => Math.round(h * 100) / 100;
  for (const h of i)
    h.x = l(h.x), h.y = l(h.y);
  return c || xp(i, s, e), i.map(({ id: h, x: d, y: u }) => ({ id: h, x: d, y: u }));
}
function xp(n, t, e) {
  const i = [...t], s = [];
  for (const f of n)
    i.some((p) => Ei(f, p, e)) ? s.push(f) : i.push(f);
  if (!s.length) return;
  const o = Math.min(...n.map((f) => f.x)), r = i.length ? Math.max(...i.map((f) => f.y + f.height)) + e : Math.min(...n.map((f) => f.y)), a = i.length ? Math.max(...i.map((f) => f.x + f.width)) : o, c = s.reduce((f, p) => f + (p.width + e) * (p.height + e), 0), l = Math.max(a - o, Math.sqrt(c) * 1.5, ...s.map((f) => f.width));
  let h = o, d = r, u = 0;
  for (const f of s)
    h > o && h + f.width > o + l && (h = o, d += u + e, u = 0), f.x = h, f.y = d, h += f.width + e, u = Math.max(u, f.height);
}
function _p(n, t = 20) {
  const e = n.nodes.allNodes, s = (n.freeNodes?.() ?? e).filter((l) => !l.options.isLocked);
  if (s.length < 1 || e.length < 2) return;
  const o = (l) => ({
    id: l.id ?? l.options.id,
    x: l.options.x || 0,
    y: l.options.y || 0,
    width: l.options.width || 100,
    height: l.options.height || 60
  }), r = new Set(s), c = vp(s.map(o), e.filter((l) => !r.has(l)).map(o), { gap: t }).filter((l, h) => {
    const d = s[h];
    return l.x !== (d.options.x || 0) || l.y !== (d.options.y || 0);
  });
  c.length && (c.forEach((l) => {
    s.find((d) => (d.id ?? d.options.id) === l.id).position(l.x, l.y);
  }), n.broadcast?.("onNodesMove", { nodes: c }));
}
function Cp(n, t, e, i = !1) {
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
function Sp(n) {
  return (n.freeNodes?.() ?? n.nodes.allNodes).map((t) => ({
    id: t.id,
    x: t.options.x || 0,
    y: t.options.y || 0
  }));
}
class Ap {
  constructor(t, e = {}) {
    this.container = null, this.slider = null, this.label = null, this._viewObserver = null, this._sizeObserver = null, this.fitButton = null, this.zoomInButton = null, this.zoomOutButton = null, this.rule = null, this.compact = null, this.slate = t, this.options = {
      enabled: !1,
      position: "bottom-right",
      minZoom: 0.1,
      maxZoom: 10,
      ...e
    }, this.options.enabled && this.create();
  }
  /** Show the zoom slider */
  show() {
    this.container || this.create(), this.container && (this.container.style.display = "flex");
  }
  /** Hide the zoom slider */
  hide() {
    this.container && (this.container.style.display = "none");
  }
  /** Destroy the zoom slider */
  destroy() {
    this._viewObserver?.disconnect(), this._viewObserver = null, this._sizeObserver?.disconnect(), this._sizeObserver = null, this.container && (this.container.remove(), this.container = null, this.slider = null, this.label = null);
  }
  /** Update the slider to reflect current zoom level */
  update() {
    if (!this.slider || !this.label) return;
    const t = this.slate.getZoom?.() || 1;
    this.slider.value = String(t), this.label.textContent = `${Math.round(t * 100)}%`;
  }
  // ─── Private ─────────────────────────────────────────────────────
  /** Lay the control out for the canvas's width now: a slim column on a phone, a short pill on a wider screen. */
  arrange() {
    const t = this.container;
    if (!t || !this.slider || !this.label || !this.rule || !this.fitButton || !this.zoomInButton || !this.zoomOutButton) return;
    const i = (this.slate.element?.clientWidth || (typeof innerWidth == "number" ? innerWidth : 1024)) < 600;
    if (i === this.compact) return;
    this.compact = i, t.toggleAttribute("data-compact", i);
    const s = this.options.position.startsWith("top"), o = i ? 12 : 16, r = i || this.options.position === "top-right" ? `right: ${o}px;` : `left: ${o}px;`, a = t.style.display === "none" ? "none" : "flex";
    t.style.cssText = `
      position: absolute;
      ${s ? "top" : "bottom"}: calc(var(--slatebox-zoom-offset, 0px) + ${o}px); ${r}
      display: ${a};
      flex-direction: ${i ? "column" : "row"};
      align-items: center;
      gap: ${i ? 0 : 2}px;
      background: var(--slatebox-zoom-bg, rgba(255, 255, 255, 0.94));
      color: var(--slatebox-zoom-ink, #1f3d33);
      border: 1px solid var(--slatebox-zoom-line, #d9ddcf);
      box-shadow: 0 2px 10px rgba(20, 40, 30, 0.10);
      padding: ${i ? "4px 0" : "2px 6px"};
      border-radius: ${i ? 14 : 999}px;
      z-index: 1000;
      font-family: var(--slatebox-board-font, system-ui, sans-serif);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      user-select: none;
    `;
    for (const l of [this.fitButton, this.zoomOutButton, this.zoomInButton])
      l.style.cssText = `background:none;border:none;color:inherit;cursor:pointer;font-size:${i ? 20 : 16}px;line-height:1;width:${i ? 40 : 28}px;height:${i ? 40 : 28}px;border-radius:999px;display:grid;place-items:center;padding:0;font-family:inherit;`;
    this.slider.style.cssText = i ? "display:none" : "width: 72px; cursor: pointer; accent-color: var(--slatebox-zoom-ink, #1f3d33);", this.label.style.cssText = i ? "font-size:11px;font-weight:600;padding:2px 0;opacity:.85" : "min-width: 38px; text-align: right; font-weight: 600; padding-right: 4px;", this.rule.style.cssText = i ? "width:20px;height:1px;background:var(--slatebox-zoom-line,#d9ddcf);margin:2px 0" : "width:1px;height:16px;background:var(--slatebox-zoom-line,#d9ddcf);margin:0 2px";
    const c = i ? [this.zoomInButton, this.label, this.zoomOutButton, this.rule, this.fitButton] : [this.fitButton, this.rule, this.zoomOutButton, this.slider, this.zoomInButton, this.label];
    for (const l of c) t.appendChild(l);
    i && this.slider.remove();
  }
  create() {
    if (!this.slate.element) return;
    this.slate.element.style.position = this.slate.element.style.position || "relative", this.container = document.createElement("div"), this.container.className = "slatebox-zoom-slider";
    const t = (i, s, o) => {
      const r = document.createElement("button");
      return r.type = "button", r.textContent = i, r.title = s, r.setAttribute("aria-label", s), r.onclick = o, r;
    };
    this.fitButton = t("⤢", "Fit to screen", () => this.slate.fitToContent?.()), this.zoomOutButton = t("−", "Zoom out", () => this.slate.zoomOut?.()), this.zoomInButton = t("+", "Zoom in", () => this.slate.zoomIn?.()), this.slider = document.createElement("input"), this.slider.type = "range", this.slider.min = String(this.options.minZoom), this.slider.max = String(this.options.maxZoom), this.slider.step = "0.1", this.slider.value = "1", this.slider.setAttribute("aria-label", "Zoom"), this.slider.oninput = () => {
      const i = parseFloat(this.slider.value);
      this.slate.zoom?.(i), this.update();
    }, this.label = document.createElement("span"), this.label.className = "slatebox-zoom-label", this.label.textContent = "100%", this.rule = document.createElement("div"), this.rule.setAttribute("aria-hidden", "true"), this.arrange(), typeof ResizeObserver < "u" && (this._sizeObserver = new ResizeObserver(() => this.arrange()), this._sizeObserver.observe(this.slate.element)), this.slate.element.appendChild(this.container), this.update();
    const e = this.slate.canvas?.node;
    e && typeof MutationObserver < "u" && (this._viewObserver = new MutationObserver(() => this.update()), this._viewObserver.observe(e, { attributes: !0, attributeFilter: ["viewBox"] }));
  }
}
const ma = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, ga = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, Mp = 0.8;
function Ep(n) {
  return `url("${n.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function ya(n, t) {
  const e = typeof n == "string" && ma.test(n.trim()) ? n.trim().slice(1) : "000000", i = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [s, o, r] = [0, 2, 4].map((a) => parseInt(i.slice(a, a + 2), 16));
  return `rgba(${s}, ${o}, ${r}, ${Math.round(t * 100) / 100})`;
}
function Tp(n) {
  if (!Array.isArray(n)) return [];
  const t = [];
  for (const e of n) {
    if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
    const i = e.color.trim(), s = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${s < 1 && ma.test(i) ? ya(i, s) : i} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
    ga.test(r) && t.push(r);
  }
  return t;
}
const ue = 240;
function kp(n) {
  if (!n || typeof n != "object") return "";
  const t = n, e = (a, c, l, h) => typeof a == "number" && Number.isFinite(a) ? Math.min(Math.max(a, c), l) : h, i = e(t.opacity, 0, 0.3, 0);
  if (!i) return "";
  const s = e(t.frequency, 0.2, 2, 0.9), o = Math.round(e(t.seed, 0, 9999, 1)), r = `<svg xmlns="http://www.w3.org/2000/svg" width="${ue}" height="${ue}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${s}" numOctaves="2" seed="${o}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${i}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(r)}")`;
}
function Rp(n) {
  let t = 0, e = 1;
  for (const i of n)
    i === "(" ? t++ : i === ")" ? t = Math.max(0, t - 1) : i === "," && t === 0 && e++;
  return e;
}
function Np(n, t) {
  const e = kp(t);
  if (!e) return n;
  if (!n.image) return { image: e, size: `${ue}px ${ue}px`, repeat: "repeat", position: "0 0" };
  const i = Rp(n.image), s = (o, r) => o || Array(i).fill(r).join(", ");
  return {
    image: `${e}, ${n.image}`,
    size: `${ue}px ${ue}px, ${s(n.size, "auto")}`,
    repeat: `repeat, ${s(n.repeat, "repeat")}`,
    position: `0 0, ${s(n.position, "0% 0%")}`
  };
}
function Pp(n) {
  return Np(Op(n), n?.backgroundGrain);
}
function Op(n) {
  const t = { image: "", size: "", repeat: "", position: "" };
  if (!n) return t;
  const e = Array.isArray(n.backgroundGradientColors) ? n.backgroundGradientColors.filter((s) => typeof s == "string" && ga.test(s.trim())).map((s) => s.trim()) : [], i = Tp(n.backgroundGradientStops);
  if (n.backgroundColorAsGradient && (i.length > 1 || e.length > 1)) {
    const s = (i.length > 1 ? i : e).join(", ");
    if (n.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${s})` };
    const o = Number(n.backgroundGradientAngle), r = Number.isFinite(o) && n.backgroundGradientAngle !== null && n.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((o % 360 + 360) % 360)}deg, ${s})` : `linear-gradient(${s})`;
    return { ...t, image: r };
  }
  if (typeof n.backgroundImage == "string" && n.backgroundImage && n.backgroundImage !== "none") {
    const s = n.backgroundSize === "contain" || n.backgroundSize === "repeat" ? n.backgroundSize : "cover", o = Math.min(Math.max(Number(n.backgroundDim) || 0, 0), Mp), r = {
      image: Ep(n.backgroundImage),
      size: s === "repeat" ? "auto" : s,
      repeat: s === "repeat" ? "repeat" : "no-repeat",
      position: "center"
    };
    if (!o) return r;
    const a = ya(n.backgroundColor, o);
    return {
      image: `linear-gradient(${a}, ${a}), ${r.image}`,
      size: `100% 100%, ${r.size}`,
      repeat: `no-repeat, ${r.repeat}`,
      position: `center, ${r.position}`
    };
  }
  return t;
}
const Dp = (n, t) => !!n.groupId && t.groupId === n.groupId && !t.linked, Ip = (n, t) => n !== t && !Dp(n, t) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function Lp(n) {
  for (let t = 0; t < n.length; t++) {
    let e = !1;
    for (let i = t + 1; i < n.length && !e; i++) e = Ip(n[t], n[i]);
    if (!e) return n[t];
  }
  return null;
}
function zp(n, t, e) {
  if (t.parentNode !== n) return !1;
  const i = /* @__PURE__ */ new Map();
  for (const u of e) u.element.parentNode === n && i.set(u.element, u);
  const s = [];
  for (const u of Array.from(n.children)) {
    const f = i.get(u);
    f && s.push(f);
  }
  const o = Lp(s), r = o ? s.slice(0, s.indexOf(o)) : s, a = r[r.length - 1] ?? null, c = (u) => Array.prototype.indexOf.call(n.children, u), l = c(t), h = !a || c(a.element) < l, d = !o || l < c(o.element);
  return h && d ? !1 : (o ? n.insertBefore(t, o.element) : n.insertBefore(t, a ? a.element.nextSibling : n.firstChild), !0);
}
const Gp = (n) => n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2, ba = (n) => Math.min(1, Math.max(0, n));
function Bp(n, t, e = {}) {
  const i = Math.max(1, n.width), s = Math.max(1, n.height), o = e.top ?? 0, r = e.bottom ?? 0, a = e.fill ?? 0.9, c = Math.max(1, t.h - o - r), l = Math.abs(e.roll ?? 0) * Math.PI / 180, h = Math.abs(Math.cos(l)), d = Math.abs(Math.sin(l)), u = e.cover ? i : i * h + s * d, f = e.cover ? s : i * d + s * h;
  let p = e.cover ? Math.max(t.w / i, t.h / s) : Math.min(t.w * a / u, c * a / f);
  return e.maxScale && p > e.maxScale && (p = e.maxScale), {
    cx: n.x + n.width / 2,
    cy: n.y + n.height / 2,
    scale: p,
    roll: e.roll ?? 0,
    dy: e.cover ? 0 : (o - r) / 2
  };
}
function Hp(n, t, e, i, s = "prezi", o = Gp) {
  if (e >= 1 || s === "cut") return { ...t };
  if (e <= 0) return { ...n };
  const r = o(e), a = Math.log(n.scale), c = Math.log(t.scale);
  let l = a + (c - a) * r, h = r;
  if (s === "prezi") {
    const d = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(i.w, i.h)), u = Math.min(2.2, 0.9 * Math.log(1 + d + Math.abs(c - a) * 0.4));
    l -= u * Math.sin(Math.PI * r), h = o(ba((e - 0.12) / 0.76));
  }
  return {
    cx: n.cx + (t.cx - n.cx) * h,
    cy: n.cy + (t.cy - n.cy) * h,
    scale: Math.exp(l),
    roll: n.roll + (t.roll - n.roll) * r,
    dy: n.dy + (t.dy - n.dy) * r
  };
}
function Fp(n, t, e) {
  const i = -n.roll * Math.PI / 180, s = -Math.sin(i) * n.dy, o = Math.cos(i) * n.dy, r = (e ?? t.w) / n.scale, a = (e ?? t.h) / n.scale, c = n.cx - s / n.scale, l = n.cy - o / n.scale;
  return { x: c - r / 2, y: l - a / 2, width: r, height: a };
}
function $p(n, t, e) {
  const i = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), s = Math.abs(Math.log(t.scale / n.scale));
  return Math.round(Math.min(2e3, 900 + i * 260 + s * 180));
}
const Jn = () => {
  const n = new Error("The camera flight was aborted.");
  return n.name = "AbortError", n;
};
class Up {
  constructor(t) {
    this.state = null, this.rollHost = null, this.viewportFn = null, this.raf = null, this.cancelCurrent = null, this.slate = t;
  }
  /**
   * Where the camera looks from: `viewport` is the visible stage's size (it
   * defaults to the canvas element's), `rollHost` the element rotated for roll,
   * and `hostSide` the canvas's side when it sits in a square roll host.
   */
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
  /** The camera now: the last one set, else read from the viewbox. */
  current() {
    if (this.state) return { ...this.state };
    const t = this.slate?.canvas?.viewbox?.();
    if (!t?.width) return null;
    const e = this.viewport();
    return { cx: t.x + t.width / 2, cy: t.y + t.height / 2, scale: (this.hostSide ?? e.w) / t.width, roll: 0, dy: 0 };
  }
  /** The box the given notes cover, from their options. */
  boxOf(t) {
    let e = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0;
    for (const r of t) {
      const c = this.slate?.nodes?.one?.(r)?.options;
      c && (e = Math.min(e, c.x ?? 0), i = Math.min(i, c.y ?? 0), s = Math.max(s, (c.x ?? 0) + (c.width ?? 0)), o = Math.max(o, (c.y ?? 0) + (c.height ?? 0)));
    }
    return Number.isFinite(e) ? { x: e, y: i, width: s - e, height: o - i } : null;
  }
  /** The camera that frames `target`, or null when it frames nothing. */
  resolve(t, e = !1) {
    const i = e ? 0 : t.roll ?? 0;
    if (t.state)
      return { cx: 0, cy: 0, scale: 1, dy: 0, ...this.current(), ...t.state, roll: e ? 0 : t.state.roll ?? i };
    const s = t.bbox ?? (t.nodeIds ? this.boxOf(t.nodeIds) : null);
    return s ? Bp(s, this.viewport(), { ...t, roll: i }) : null;
  }
  /** Show `cam` at once. */
  apply(t) {
    const e = Fp(t, this.viewport(), this.hostSide);
    try {
      this.slate.canvas.viewbox(e.x, e.y, e.width, e.height);
    } catch {
    }
    this.rollHost && (this.rollHost.style.transform = `rotate(${Math.round(t.roll * 100) / 100}deg)`), this.state = { ...t };
  }
  /** Stop the flight in progress (its promise rejects with an AbortError). */
  stop() {
    this.cancelCurrent?.();
  }
  /**
   * Fly to `target`. Resolves when the camera lands; rejects with an AbortError
   * when `signal` aborts or a newer flight starts.
   */
  flyTo(t, e = {}) {
    this.stop();
    const i = !!e.reduced, s = this.resolve(t, i);
    if (!s) return Promise.resolve(this.current());
    const o = this.current(), r = i || !o ? "cut" : e.arc ?? "prezi", a = this.viewport(), c = e.duration ?? (o ? $p(o, s, a) : 0);
    if (r === "cut" || c <= 0 || typeof requestAnimationFrame > "u")
      return e.signal?.aborted ? Promise.reject(Jn()) : (this.apply(s), e.onFrame?.(s, 1), Promise.resolve({ ...s }));
    const l = new Promise((h, d) => {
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
      }, m = () => p(Jn());
      if (e.signal?.aborted) {
        p(Jn());
        return;
      }
      e.signal?.addEventListener?.("abort", m), this.cancelCurrent = m;
      const g = (y) => {
        if (f) return;
        u === null && (u = y);
        const b = ba((y - u) / c), w = Hp(o, s, b, a, r, e.ease);
        this.apply(w), e.onFrame?.(w, b), b < 1 ? this.raf = requestAnimationFrame(g) : p();
      };
      this.raf = requestAnimationFrame(g);
    });
    return l.catch(() => {
    }), l;
  }
  destroy() {
    this.stop(), this.rollHost = null, this.slate = null;
  }
}
const go = Rn + wn / 2 + 4;
function Yp(n) {
  return { left: n.left, top: n.top, right: n.right, bottom: n.bottom, width: n.right - n.left, height: n.bottom - n.top };
}
const _n = class _n {
  /**
   * Creates a new Slate — the main orchestrator for a diagramming canvas.
   *
   * Initializes the SVG canvas, sets up all sub-modules (nodes manager,
   * pan/zoom, selection, grid, keyboard shortcuts, undo/redo, etc.),
   * and attaches event handlers.
   *
   * @param element - CSS selector string or HTMLElement to mount the canvas on
   * @param options - Full slate configuration (see SlateOptions interface)
   * @throws If element is a selector string and no matching element is found
   *
   * @example
   * ```ts
   * import { Slate } from 'slateboxjs';
   * const slate = new Slate('#canvas', {
   *   viewPort: { originalWidth: 1200, originalHeight: 800 },
   *   panZoom: { enabled: true }
   * });
   * ```
   */
  constructor(t, e = {}) {
    if (this._undoListenersWaiting = /* @__PURE__ */ new Map(), this._lineTool = null, this.selectedNodes = [], this.groupResizeRotate = null, this.enteredGroupId = null, this._coordinateIntervalId = null, this._lastPointerDown = null, this._windowPointerDownHandler = null, this._othersChange = 0, this._undoPointers = /* @__PURE__ */ new Set(), this._undoGestureHandlers = [], this._destroyed = !1, this._applyingRemote = 0, this._onlyHere = 0, this._held = /* @__PURE__ */ new Set(), this._loadsInFlight = /* @__PURE__ */ new Set(), this._hadGroupSelection = !1, this._emitDeferred = !1, this._emitQueue = [], this._birdsEyeTimeoutId = null, this._coordDisplayTimeoutId = null, this._nodeNotifyTimeoutId = null, this._liveRegion = null, this._announcementsHeld = 0, this._resizeObserver = null, this._dragPolicies = [], this._selectionListeners = [], this._selectionNoticeQueued = !1, this._selectedLine = null, this._frameGestures = /* @__PURE__ */ new Set(), this._frameMovingSent = !1, this._frameQueued = !1, this._frameLastKey = "", this._frameViewTimer = null, this._frameSettleTimer = null, this._frameRecheck = null, this._policyAuthority = 0, this._governedDragNode = null, this._viewSizeW = 0, this._viewSizeH = 0, this._decoRefreshQueued = !1, typeof t == "string") {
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
        // Disable wheel zoom - use pinch to zoom, scroll to pan
        zoomFactor: 0.3,
        zoomMin: 0.1,
        zoomMax: 10
      },
      ...e
    }, this.init();
  }
  /**
   * v1-parity `slate.filters.availableFilters` — the node Effects pane reads
   * `node.slate.filters.availableFilters` (keyed by name, each with `types`) to
   * decide which effects to offer. Per-node application lives on `node.filters`.
   */
  get filters() {
    return {
      availableFilters: Ku(),
      availableAnimations: yu()
    };
  }
  init() {
    this.canvas = ji().addTo(this.element), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
    const t = this.canvas.node;
    t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
    const e = this.element.getBoundingClientRect();
    this.options.viewPort = this.options.viewPort || {};
    const i = this.options.viewPort.originalWidth || Math.round(e.width) || 800, s = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
    this.options.viewPort.originalWidth = i, this.options.viewPort.originalHeight = s;
    const o = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
    this.canvas.viewbox(o, r, i, s), this._setupResizeObserver(), this.nodes = new Rf(this), this.invoker = new Yf(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new jf(this, this.options.panZoom);
    const a = Od();
    if (a && (this.birdsEye = new a.BirdsEye(this, this.options.birdsEye)), this.options.birdsEye?.enabled) {
      const b = () => {
        this._birdsEyeTimeoutId = setTimeout(() => {
          this._destroyed || this.birdsEye.enable();
        }, 200);
      };
      this.birdsEye ? b() : Dd().then((w) => {
        this._destroyed || (this.birdsEye = new w.BirdsEye(this, this.options.birdsEye), b());
      }).catch((w) => console.warn("SLATE: the bird's-eye view could not load", w));
    }
    const c = (b) => {
      this.undoRedo = new b.UndoRedo(this, {
        enabled: this.options.showUndoRedo !== !1
      });
      for (const [w, v] of this._undoListenersWaiting) v(this.undoRedo.subscribe?.(w) ?? (() => {
      }));
      this._undoListenersWaiting.clear(), this.undoRedo.snap?.(!0);
    }, l = Id();
    l ? c(l) : Ld().then((b) => {
      this._destroyed || c(b);
    }).catch((b) => console.warn("SLATE: the undo history could not load", b)), this.setupUndoGestures(), this.multiSelection = new Zf(this, {
      enabled: this.options.showMultiSelect !== !1
    }), this.grid = new Vf(this, {
      enabled: this.options.viewPort?.showGrid || !1,
      gridSize: this.options.viewPort?.gridSize || 20,
      // Re-apply the persisted snap-to-grid setting so it survives reload.
      snapToGrid: this.options.viewPort?.snapToGrid || !1
    }), this.options.viewPort?.showGrid && this.grid.show();
    const h = (b) => {
      this.keyboard = new b.Keyboard(this), this.options.enabled !== !1 && this.keyboard.bindGlobal();
    }, d = Fd();
    d ? h(d) : $d().then((b) => {
      !this._destroyed && !this.keyboard && h(b);
    }).catch((b) => console.warn("SLATE: the keyboard could not load", b));
    const u = (b) => {
      this.mediaInput = new b.MediaInput(this), this.options.enabled !== !1 && this.mediaInput.enable();
    }, f = zd();
    f ? u(f) : this.options.enabled !== !1 && Gd().then((b) => {
      !this._destroyed && !this.mediaInput && u(b);
    }).catch((b) => console.warn("SLATE: the video-address paste could not load", b));
    const p = (b) => {
      this.contextMenu = new b.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
    }, m = Bd();
    m ? p(m) : this.options.enabled !== !1 && Hd().then((b) => {
      !this._destroyed && !this.contextMenu && p(b);
    }).catch((b) => console.warn("SLATE: the right-click menu could not load", b)), this.collab = new gp(this), this.zoomSlider = new Ap(this, {
      enabled: this.options.showZoom || !1
    });
    const g = (b) => {
      this.presentation = new b.Presentation(this);
    }, y = Ud();
    y ? g(y) : Yd().then((b) => {
      !this._destroyed && !this.presentation && g(b);
    }).catch((b) => console.warn("SLATE: the presentation mode could not load", b)), this.camera = new Up(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
      this._destroyed || this.addCoordinateDisplay();
    }, 150));
  }
  /**
   * Destroy the Slate, cleaning up all sub-modules, timers, and event listeners.
   * Follows the PanZoom.ts pattern: clear timers → remove listeners → chain to owned objects.
   */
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
    this._undoGestureHandlers = [], this._undoPointers.clear(), this.undoRedo && this.undoRedo.clear(), this.collab && this.collab.disconnect(), this.camera?.destroy(), this.presentation && this.presentation.stop(), this.grid && this.grid.hide(), this.nodes && this.nodes.clear(), this.selectedNodes = [], this._hadGroupSelection = !1, this.canvas && this.canvas.remove(), this._liveRegion && (this._liveRegion.remove(), this._liveRegion = null);
  }
  /**
   * Announce a message to screen readers via the hidden aria-live region.
   * Used for state changes: node add/remove, selection changes, zoom changes.
   */
  announce(t) {
    this._announcementsHeld > 0 || this._liveRegion && (this._liveRegion.textContent = "", setTimeout(() => {
      this._liveRegion && (this._liveRegion.textContent = t);
    }, 50));
  }
  /**
   * Run `fn` without live-region announcements, for a caller that will describe the
   * whole action in one announcement of its own.
   */
  withoutAnnouncements(t) {
    this._announcementsHeld++;
    try {
      return t();
    } finally {
      this._announcementsHeld--;
    }
  }
  /**
   * Emit a v1-compatible change package to the host application via
   * `options.events.onSlateChanged(pkg, collabUsers)`.
   *
   * Suppressed while a remote package is being applied (see
   * {@link beginRemoteApply}) so remote changes are never echoed back to the
   * host as local ones — mirroring v1's clientID filtering.
   *
   * @param type - v1 package type (e.g. "onNodeAdded", "onNodesMove")
   * @param data - v1-shaped package data
   */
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
  /**
   * Broadcast a library-originated change to collaborators AND surface it to
   * the host (collab.send emits onSlateChanged — v1 echo semantics). This is
   * what interactive mutations (drag, resize, rotate, z-order, delete…) call:
   * in v1 every one of them went out through collab.send. Suppressed while a
   * remote package is being applied so remote changes never re-broadcast.
   */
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
  /**
   * Make a change on this screen only: nothing it broadcasts reaches collaborators or the
   * host's save, and nothing is recorded for undo (a host step records itself, see
   * {@link beginHostStep}). A host uses it for a step that only its own save makes real (a
   * note and a card trading places): the person sees it at once, and the host sends it with
   * {@link sendHeld} once saved. Until then nobody else, and no one who joins, has seen it.
   */
  onlyHere(t) {
    this._onlyHere++;
    try {
      return t();
    } finally {
      this._onlyHere--;
    }
  }
  /**
   * Send packages for a change made with {@link onlyHere}, once the host has saved it: to
   * collaborators (and so to the host's save), or to the host alone without collaboration.
   * Sent even while a package from the room is being applied: it is this person's own change.
   */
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
  /**
   * The note and card trades the host's server has stored (the newest trade of each note) and
   * the workshop revision they are complete through. A trade this screen has not drawn is drawn
   * now, and the room is told of any it has not been (see Collab.settleTrades). Call it before
   * telling the slate a trade of this person's own was saved.
   */
  settleTrades(t, e) {
    this._destroyed || this.collab?.settleTrades?.(t, e);
  }
  /** The workshop revision through which this screen draws every trade: for the drawing save. */
  tradesThrough() {
    return this.collab?.tradesSettledThrough?.() ?? 0;
  }
  /**
   * A trade of this person's own, of note `id`, waits for the host's answer: until then a trade the
   * server tells of is not drawn over this screen's copy of the note (see Collab.holdTrade).
   */
  holdTrade(t, e) {
    this._destroyed || !e || typeof e.then != "function" || this.collab?.holdTrade?.(t, e);
  }
  /** Draw a traded note as the server's trade has it again (this person's own copy was taken away). */
  keepTrade(t) {
    this._destroyed || this.collab?.keepTrade?.(t);
  }
  /**
   * A host step made with {@link onlyHere} waits for `saved`, the host's own save of it. The
   * host's drawing save can wait for every such step with {@link whenHeldSettled}, so it never
   * stores a step its own save has not made real.
   */
  holdUntil(t) {
    const e = t.then(
      () => {
      },
      () => {
      }
    );
    this._held.add(e), e.then(() => this._held.delete(e));
  }
  /** True while a host step made on this screen waits for its save. */
  hasHeldChanges() {
    return this._held.size > 0;
  }
  /** Resolves once no host step waits for its save (saved, refused or failed). */
  async whenHeldSettled() {
    for (; this._held.size; ) await Promise.all([...this._held]);
  }
  /** Record a debounced undo checkpoint for a document-mutating package. */
  recordUndoFor(t) {
    this._othersChange > 0 || this.undoRedo && !_n.NON_UNDOABLE.has(t) && (t === "onNodeDeleted" && typeof this.undoRedo.snapAfterGesture == "function" ? this.undoRedo.snapAfterGesture() : t === "onNodeTextChanged" && this.undoRedo.inGesture?.() ? this.undoRedo.forceSnapshot?.() : this.undoRedo.snap?.());
  }
  /**
   * A press on this canvas (a drag, a resize, a rotation, a line drawn, a marquee) is one
   * undo step, whatever it changes and however many packages it sends: the step is
   * recorded when the last pointer pressed on the canvas is let go.
   */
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
      const c = a.target;
      !c || !this.element?.contains(c) || this._undoPointers.has(a.pointerId) || (this._undoPointers.size || this.undoRedo?.beginGesture?.(), this._undoPointers.add(a.pointerId));
    }, i = (a) => t(a.pointerId), r = [
      ["pointerdown", e, window],
      ["pointerup", i, window],
      ["pointercancel", i, window],
      ["blur", () => t(), window],
      ["visibilitychange", () => {
        document.visibilityState === "hidden" && t();
      }, document]
    ];
    for (const [a, c, l] of r) l.addEventListener(a, c, !0);
    this._undoGestureHandlers = r;
  }
  /** Undo this person's last step on this slate. False when there was nothing to undo. */
  undo() {
    return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.undo?.() ?? !1;
  }
  /** Redo the step this person last undid. False when there was nothing to redo. */
  redo() {
    return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.redo?.() ?? !1;
  }
  /** Whether this person has a step to undo. */
  canUndo() {
    return !!this.undoRedo?.canUndo?.();
  }
  /** Whether this person has an undone step to redo. */
  canRedo() {
    return !!this.undoRedo?.canRedo?.();
  }
  /** Whether there is something to undo and to redo, with the steps' names when their hosts gave them. */
  undoRedoState() {
    return this.undoRedo?.state?.() ?? { canUndo: !1, canRedo: !1, undoLabel: null, redoLabel: null };
  }
  /**
   * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
   * undo or redo did (for a host's Undo and Redo controls). Returns a function that stops it.
   */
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
  /**
   * Record a step the host made in its own state (a board's cards on its server) as the next
   * step of this person's undo history, undone and redone by the host (see HostStep).
   */
  recordHostStep(t) {
    this._destroyed || this.undoRedo?.recordHostStep?.(t);
  }
  /**
   * Draw a change someone else made (an agent's saved run, another page's import) on this
   * canvas: it is not a step of this person's own, and their undo history takes it in so
   * that no undo of theirs takes it away (see UndoRedo.absorbRemote). `change` may return
   * a promise: the history takes it in once it has settled.
   */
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
  /**
   * Draw a change of this person's own that their server already holds (a Keep in Ask
   * Slatebox, an import into this slate) as one step of their undo history: everything it
   * draws is recorded together once it has settled. Changes drawn one after another this
   * way, with no pause between them, are one step.
   */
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
  /** True while {@link othersChange} draws someone else's change: nothing it sends is this person's step. */
  drawingOthersChange() {
    return this._othersChange > 0;
  }
  /** Queue onSlateChanged packages until flushEmits() (v1 collab-init timing). */
  deferEmits() {
    this._emitDeferred = !0;
  }
  /** Deliver queued packages and resume synchronous emission. */
  flushEmits() {
    this._emitDeferred = !1;
    const t = this._emitQueue.splice(0);
    for (const e of t)
      this.emitSlateChange(e.type, e.data);
  }
  /**
   * Apply `options.containerStyle` (background color / gradient / image) to
   * the container element. v1's canvas.refreshBackground equivalent — called
   * during init and again after loadJSON replaces the options.
   */
  applyContainerStyle() {
    const t = this.options.containerStyle;
    if (!t || !this.element) return;
    const e = Pp(t), i = this.element;
    i.style.backgroundImage = e.image, i.style.backgroundSize = e.size, i.style.backgroundRepeat = e.repeat, i.style.backgroundPosition = e.position, t.backgroundColor && (i.style.backgroundColor = t.backgroundColor), qu(this.canvas, t.backgroundGlows);
  }
  /**
   * v1: host-supplied permission check — true when the viewer cannot edit. Also true
   * when the collaboration relay granted this screen only a read role (its room token):
   * every edit guard then holds, so a viewer never makes a change it could not send.
   */
  isReadOnly() {
    return !!this.options.events?.isReadOnly?.() || this.collab?.isReadOnlyRole?.() === !0;
  }
  /** v1: host-supplied permission check — true when only comments are allowed. */
  isCommentOnly() {
    return !!this.options.events?.isCommentOnly?.();
  }
  /** v1: host-supplied permission check for removing comment nodes. */
  canRemoveComments() {
    return !!this.options.events?.canRemoveComments?.();
  }
  /**
   * Suppress emitSlateChange while applying a remote package (v1 echo semantics).
   * Calls nest: a package that loads a whole document holds its own begin until
   * the load has finished, long after the caller that applied the package ended
   * its own. Emission resumes when every begin has ended.
   */
  beginRemoteApply() {
    this._applyingRemote++;
  }
  /** Re-enable emitSlateChange after a remote package has been applied. */
  endRemoteApply() {
    this._applyingRemote > 0 && this._applyingRemote--;
  }
  /** True while a document load is in flight (see holdUntilLoaded). */
  isLoading() {
    return this._loadsInFlight.size > 0;
  }
  /** A document load started: nothing from the room is applied until it has finished. */
  holdUntilLoaded(t) {
    const e = t.then(
      () => {
      },
      () => {
      }
    );
    return this._loadsInFlight.add(e), e.then(() => this._loadsInFlight.delete(e)), t;
  }
  /**
   * Resolves once every note is drawn and no document load is in flight, or
   * `null` when that is already so. A note is built a moment after it is added,
   * and a whole document takes longer: a package applied before then (a name for
   * a note not yet drawn, a second replacement of a slate still loading) is lost
   * or lands on the wrong notes. Collab waits on this between packages.
   */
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
  /** Tell a host's bar over the selection when the view pans or zooms. */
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
  /**
   * Add a new node to the slate.
   *
   * @param options - Node options including position, size, text, shape, colors, etc.
   * @returns The newly created Node instance
   *
   * @example
   * ```ts
   * slate.addNode({
   *   id: 'my-node', x: 200, y: 150,
   *   width: 120, height: 80, text: 'Hello',
   *   shape: 'rectangle', backgroundColor: '#4ecdc4'
   * });
   * ```
   */
  addNode(t = {}) {
    const e = this.nodes.add(t);
    return this._nodeNotifyTimeoutId = setTimeout(() => {
      this._destroyed || this.notifyNodeChanged(), e.announcedByCreator || this.announce(`Node added: ${e.options.text || "(unnamed)"}`);
    }, 100), this.broadcast("onNodeAdded", {
      id: e.id,
      nodeOptions: yt(e.options)
    }), e;
  }
  /** Remove a node by ID. */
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
  /**
   * Notify that a node has changed (position, rotation, added, removed)
   * This triggers BirdsEye refresh if enabled
   */
  notifyNodeChanged(t) {
    this.birdsEye?.isEnabled() && this.birdsEye.scheduleRefresh();
  }
  /** @returns The node with the given ID, or undefined if not found. */
  getNode(t) {
    return this.nodes.one(t);
  }
  /** @returns All nodes currently on the slate. */
  getAllNodes() {
    return this.nodes.allNodes;
  }
  /**
   * Keep the lines under the notes (core/lineLayer.ts): the lines group goes after the frames at the
   * back and before every other note, whatever order the notes and lines were drawn in. Cheap when
   * nothing moved; called after anything that draws a line, adds a note or changes the notes' order.
   */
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
      const c = r.options;
      o.push({
        element: a,
        x: c.x ?? 0,
        y: c.y ?? 0,
        width: c.width ?? 0,
        height: c.height ?? 0,
        groupId: c.groupId || void 0,
        linked: s.has(c.id)
      });
    }
    try {
      zp(t, e, o);
    } catch {
    }
  }
  // Get the pan/zoom viewport for adding content that should pan/zoom
  /** @returns The SVG root canvas (used as the viewport for pan/zoom). */
  getViewport() {
    return this.canvas;
  }
  // Get viewport with retry logic for proper initialization
  /** @returns Promise resolving to the SVG root canvas. */
  getViewportAsync() {
    return Promise.resolve(this.canvas);
  }
  // Pan/Zoom API methods
  /** Enable pan and zoom interactions. */
  enablePanZoom() {
    this.panZoom.enable();
  }
  /** Disable pan and zoom interactions. */
  disablePanZoom() {
    this.panZoom.disable();
  }
  /** Enable canvas panning. */
  enablePan() {
    this.panZoom.enablePan();
  }
  /** Disable canvas panning. */
  disablePan() {
    this.panZoom.disablePan();
  }
  /** Enable canvas zoom. */
  enableZoom() {
    this.panZoom.enableZoom();
  }
  /** Disable canvas zoom. */
  disableZoom() {
    this.panZoom.disableZoom();
  }
  /**
   * Pan to a specific position.
   * @param point - { x, y } target position
   */
  pan(t) {
    this.panZoom.pan(t), this.frameViewChanged();
  }
  /**
   * Pan by a relative delta.
   * @param delta - { dx, dy } distance to pan
   */
  panBy(t) {
    this.panZoom.panBy(t), this.frameViewChanged();
  }
  /**
   * Set the zoom level.
   * @param level - Zoom factor (1 = 100%)
   */
  zoom(t) {
    this.panZoom.zoom(t), this.frameViewChanged(), this.announce(`Zoom: ${Math.round(t * 100)}%`), this.broadcast("onZoom", { zoomLevel: t });
  }
  /**
   * Zoom by a relative factor.
   * @param factor - Multiplier applied to current zoom
   */
  zoomBy(t) {
    this.panZoom.zoomBy(t), this.frameViewChanged();
  }
  /** Zoom in one step. */
  zoomIn() {
    this.panZoom.zoomIn();
  }
  /** Zoom out one step. */
  zoomOut() {
    this.panZoom.zoomOut();
  }
  /**
   * Zoom centered on a point.
   * @param level - Target zoom level
   * @param point - { x, y } focus point
   */
  zoomAtPoint(t, e) {
    this.panZoom.zoomAtPoint(t, e);
  }
  /** Reset both pan and zoom to defaults. */
  resetPanZoom() {
    this.panZoom.reset();
  }
  /** Reset zoom to 100%. */
  resetZoom() {
    this.panZoom.resetZoom();
  }
  /** Reset pan position to origin. */
  resetPan() {
    this.panZoom.resetPan();
  }
  /** Zoom/pan to fit all nodes in the viewport. */
  fitToContent() {
    this.panZoom.fit();
  }
  /**
   * Show a region of the world (a workshop's `bounds`, say) as large as its width
   * allows, up to `maxZoom`. Taller than the canvas, it starts at the top and the
   * rest is reached by panning: the fit for a board on a phone.
   *
   * @param region  world coordinates
   * @param padding room left at each side, in world units
   * @param maxZoom the largest scale to use (1 = 100%, the default)
   */
  fitToWidth(t, e = 16, i = 1) {
    this.panZoom.fitWidth(t, e, i);
  }
  /** Pan to center all nodes in the viewport. */
  centerContent() {
    this.panZoom.center();
  }
  /** @returns Current zoom level (1 = 100%). */
  getZoom() {
    return this.panZoom.getZoom();
  }
  /** @returns Current pan position as { x, y }. */
  getPan() {
    return this.panZoom.getPan();
  }
  /**
   * Notify pan/zoom that the viewport was resized: the view box takes the element's size now,
   * keeping the zoom and the view's centre, as the ResizeObserver would on its next turn. A host
   * that changes the canvas's size itself (a panel beside or under it opening or closing) calls
   * this in the same task, so nothing reads or paints a view box shaped for the old size: with
   * preserveAspectRatio "slice", a taller element would otherwise crop the view's sides.
   */
  resizePanZoom() {
    this.panZoom.resize(), this._syncViewBoxToElement();
  }
  /**
   * Keep the viewBox 1:1 with the container pixel size across resizes so the
   * infinite canvas always fills its element and never distorts. Preserves
   * the current zoom level and the world-point at the viewBox center.
   */
  _setupResizeObserver() {
    typeof ResizeObserver > "u" || (this._resizeObserver = new ResizeObserver(() => this._syncViewBoxToElement()), this._resizeObserver.observe(this.element));
  }
  /**
   * Shape the view box to the element's pixel size, keeping the zoom and the world point at the
   * view's centre. Does nothing when the size is the one already taken. Shared by the
   * ResizeObserver and resizePanZoom, so a size taken by one is not taken again by the other.
   */
  _syncViewBoxToElement() {
    if (this._destroyed || !this.element?.getBoundingClientRect) return;
    const t = this.element.getBoundingClientRect(), e = Math.max(1, Math.round(t.width)), i = Math.max(1, Math.round(t.height));
    if (e === this._viewSizeW && i === this._viewSizeH) return;
    const s = this.canvas.viewbox();
    if (!s || ![s.x, s.y, s.width, s.height].every(Number.isFinite)) return;
    const o = s.width / (this._viewSizeW || e);
    this._viewSizeW = e, this._viewSizeH = i;
    const r = s.x + s.width / 2, a = s.y + s.height / 2, c = e * o, l = i * o;
    this.canvas.viewbox(r - c / 2, a - l / 2, c, l), this.options.viewPort = this.options.viewPort || {}, this.options.viewPort.originalWidth = e, this.options.viewPort.originalHeight = i, this.frameViewChanged();
  }
  /**
   * Bounding-box orientation of the current content (v1 contract):
   * `{orientation, width, height, left, top}` computed over all nodes with
   * 10px padding, falling back to the viewport dimensions when empty.
   */
  getOrientation() {
    const t = this.nodes?.allNodes ?? [], e = this.options.viewPort || {};
    let i = e.width ?? e.originalWidth ?? 800, s = e.height ?? e.originalHeight ?? 600, o = 0, r = 0, a = "landscape";
    if (t.length > 0) {
      let l = 1 / 0, h = 1 / 0, d = -1 / 0, u = -1 / 0;
      t.forEach((p) => {
        const m = p.options.x ?? 0, g = p.options.y ?? 0, y = p.options.width ?? 0, b = p.options.height ?? 0;
        l = Math.min(l, m - 10), h = Math.min(h, g - 10), d = Math.max(d, m + y + 10), u = Math.max(u, g + b + 10);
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
        !m || ![m.x, m.y, m.width, m.height].every(Number.isFinite) || (l = Math.min(l, m.x - 10), h = Math.min(h, m.y - 10), d = Math.max(d, m.x + m.width + 10), u = Math.max(u, m.y + m.height + 10));
      }
      o = Math.abs(l), r = Math.abs(h), i = d - l, s = u - h, s > i && (a = "portrait");
    }
    return { orientation: a, width: i, height: s, left: o, top: r };
  }
  // Selection Management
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
      e.target, this.canvas.node;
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
  /**
   * Select one or more nodes on the slate.
   *
   * This is the SINGLE ORCHESTRATOR for selection. It:
   * 1. Clears current selection unless addToSelection is true
   * 2. Adds the specified nodes to the selection set
   * 3. Calls updateSelectionResizeRotate() to enable handles on selected nodes
   * 4. Tells onSelectionChange listeners and the host's events.onSelectionFrame
   *
   * @param nodes - Array of nodes to select
   * @param addToSelection - If true, adds to existing selection instead of replacing it
   *
   * @example
   * ```ts
   * // Select a single node
   * slate.selectNodes([node]);
   * // Add to existing selection
   * slate.selectNodes([node2, node3], true);
   * ```
   */
  selectNodes(t, e = !1) {
    if (t.map((s) => s.id), this.clearLineCog(), t.some((s) => s?.isRemoved) && (t = t.filter((s) => !s.isRemoved), t.length === 0 && e))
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
  /**
   * Coalesce decoration-refresh storms (group rotate, collab bursts, paste +
   * rotate) into ONE overlay rebuild per animation frame. Idempotent and
   * cheap: the rebuild disables/re-enables handles for the whole selection,
   * so per-node calls must not each trigger a full pipeline pass.
   */
  queueSelectionDecorationRefresh() {
    if (this._decoRefreshQueued) return;
    this._decoRefreshQueued = !0;
    const t = () => {
      this._decoRefreshQueued = !1, this.updateSelectionResizeRotate();
    };
    typeof requestAnimationFrame < "u" ? requestAnimationFrame(t) : t();
  }
  updateSelectionResizeRotate() {
    if (this.selectedNodes.length, this.nodes.allNodes.forEach((t) => {
      t.resizeRotate?.isEnabled?.() && (t.resizeRotate.disable(), t.id), t.isConnectionHandlesEnabled?.() && (t.disableConnectionHandles(), t.id), t.hideNodeCog?.();
    }), this.disableGroupResizeRotate(), this.selectedNodes.length !== 0 && !this.isReadOnly())
      if (this.selectedNodes.length === 1) {
        const t = this.selectedNodes[0];
        t.resizeRotate?.enable?.(), t.enableConnectionHandles?.(), t.showNodeCog?.(), t.id;
      } else
        this.selectedNodes.length, this.createGroupResizeRotate();
  }
  // Node-level resize/rotate control (called by Node methods)
  /** Request resize/rotate enable for a specific node (checked against selection). */
  enableNodeResizeRotate(t) {
    this.selectedNodes.includes(t) ? t.id : (t.id, this.selectNodes([t], !1));
  }
  /** Disable resize/rotate for a specific node. */
  disableNodeResizeRotate(t) {
    t.id, t.resizeRotate?.isEnabled?.() && t.resizeRotate?.disable?.(), t.isConnectionHandlesEnabled() && t.disableConnectionHandles();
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
    this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((i) => i.options.isLocked) || this.addGroupRotateHandle(t);
  }
  /**
   * Attach an interactive rotate knob to the group-selection outline. Dragging it
   * rotates every selected node about the group centre: each member's centre is
   * revolved around the group centre and the same delta is added to the member's
   * own rotationAngle, so the whole selection turns rigidly (Miro group rotate).
   *
   * Angle math is done in SCREEN space (invariant to the uniform viewBox zoom/pan),
   * then the delta is applied in world space to positions + per-node angles.
   */
  addGroupRotateHandle(t) {
    const e = this.groupResizeRotate;
    if (e)
      try {
        const i = t.x + t.width / 2, s = t.y + t.height / 2, o = e.group().addClass("slatebox-group-rotate");
        Rr(o);
        const r = o.node;
        r.setAttribute("aria-label", "Rotate selection"), r.style.touchAction = "none";
        const { x: a, y: c, width: l, height: h } = t, d = [
          [a, c],
          [i, c],
          [a + l, c],
          [a + l, s],
          [a + l, c + h],
          [i, c + h],
          [a, c + h],
          [a, s]
        ], u = () => {
          const S = e.node.getScreenCTM?.(), E = S ? Math.hypot(S.a, S.b) : 1;
          return E > 0 && Number.isFinite(E) ? E : 1;
        }, f = () => Pr(o, d, u());
        o.__relayout = f, r.__relayout = f, f();
        const p = new Or();
        let m = !1, g = 0, y = { x: 0, y: 0 }, b = [];
        const w = () => {
          const S = e.node.getScreenCTM();
          return S ? { x: S.a * i + S.c * s + S.e, y: S.b * i + S.d * s + S.f } : { x: 0, y: 0 };
        }, v = (S) => {
          const E = S * Math.PI / 180, N = Math.cos(E), P = Math.sin(E);
          b.forEach((O) => {
            const R = O.cx - i, $ = O.cy - s, K = i + R * N - $ * P, T = s + R * P + $ * N, B = O.node.options.width || 0, H = O.node.options.height || 0, F = O.node.options.rotate = O.node.options.rotate || {};
            F.rotationAngle = S ? de(O.angle + S) : O.angle, O.node.position(K - B / 2, T - H / 2);
          });
        };
        let x = 0;
        const _ = (S) => {
          if (!m) return;
          this.frameGestureStart("group-rotate");
          const E = Math.atan2(S.clientY - y.y, S.clientX - y.x), N = S.pointerType === "touch";
          x = ts((E - g) * 180 / Math.PI, { shift: S.shiftKey, coarse: N }), v(x);
          const P = Ci(S);
          P && p.show(x, P.x, P.y, N);
        }, A = () => {
          m = !1, p.hide(), document.documentElement.style.cursor = "", r.removeAttribute("data-state"), r.__paintKnob?.(), window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), window.removeEventListener("keydown", M, !0);
        }, C = () => {
          m && (A(), this.broadcast("onNodesMove", {
            nodeOptions: this.selectedNodes.map((S) => yt(S.options))
          }), this.announce(`Rotated the selection by ${Math.round(x)} degrees`), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        }, M = (S) => {
          S.key !== "Escape" || !m || (S.preventDefault(), S.stopImmediatePropagation(), A(), v(0), this.announce("Rotate cancelled"), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        };
        o.on("pointerdown", (S) => {
          S.preventDefault?.(), S.stopPropagation?.(), m = !0, x = 0, y = w(), g = Math.atan2(S.clientY - y.y, S.clientX - y.x), b = this.selectedNodes.map((E) => ({
            node: E,
            cx: (E.options.x || 0) + (E.options.width || 0) / 2,
            cy: (E.options.y || 0) + (E.options.height || 0) / 2,
            angle: E.options.rotate?.rotationAngle || 0
          })), r.setAttribute("data-state", "active"), r.__paintKnob?.(), f(), document.documentElement.style.cursor = Ji, window.addEventListener("pointermove", _), window.addEventListener("pointerup", C), window.addEventListener("pointercancel", C), window.addEventListener("keydown", M, !0);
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
  createGroupHandle(t, e, i, s) {
    t.circle(8).fill("#4a90e2").stroke("#ffffff").attr("stroke-width", 2);
  }
  updateGroupHandle(t, e, i, s) {
    t.center(e[0], e[1]);
  }
  handleGroupResize(t) {
    const { box: e } = t.detail, i = this.calculateGroupBoundingBox(), s = e.width / i.width, o = e.height / i.height;
    this.selectedNodes.forEach((r) => {
      const a = r.svgGroup.bbox(), c = (a.x - i.x) * s, l = (a.y - i.y) * o, h = a.width * s, d = a.height * o;
      r.setSize(h, d), r.position(e.x + c, e.y + l);
    });
  }
  handleGroupRotate(t) {
    const { angle: e } = t.detail, i = this.calculateGroupBoundingBox();
    i.x + i.width / 2, i.y + i.height / 2, this.selectedNodes.forEach((s) => {
      const o = s.getRotation();
      s.setRotation(o + e);
    });
  }
  /** Select a single node (convenience wrapper for selectNodes). */
  selectNode(t) {
    this.selectNodes([t], !1);
  }
  /**
   * Hear about changes to the selection. The listener is called with the notes now
   * selected, once per turn of the event loop in which the selection changed (a
   * click that replaces one selection with another is one call, not two). Returns a
   * function that stops listening.
   */
  onSelectionChange(t) {
    return this._selectionListeners.push(t), () => {
      this._selectionListeners = this._selectionListeners.filter((e) => e !== t);
    };
  }
  /** The selection changed; tell the listeners once the change has settled. */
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
  // ─── Selection frame (for a host's own context toolbar) ─────────────
  /**
   * Delete the selected notes, as the Delete key does: not for a viewer, not a
   * note the host governs, and a comment only where comments may be removed.
   */
  deleteSelection() {
    const t = this.getSelectedNodes().slice();
    if (!(!t.length || this.isReadOnly() || this.isCommentOnly())) {
      for (const e of t)
        this.capabilitiesOf(e).canDelete !== !1 && (e.options?.isComment && !this.canRemoveComments() || this.removeNode(e.id));
      this.clearSelection();
    }
  }
  /** Duplicate the selected notes, as the right-click menu does, and select the copies. */
  duplicateSelection() {
    const t = this.getSelectedNodes().filter((e) => this.capabilitiesOf(e).canDuplicate !== !1);
    !t.length || this.isReadOnly() || this.isCommentOnly() || this.contextMenu?.duplicate?.(t);
  }
  /** True when the host draws the context toolbar and the engine draws no pill. */
  hostDrawsToolbar() {
    return this.options.contextToolbar === "host";
  }
  /**
   * What is selected and where it is on screen now (see `onSelectionFrame`).
   * `moving` is true while a drag, resize, rotate, pan or zoom is under way.
   */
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
        o?.isConnected && (s = Yp(o.getBoundingClientRect()));
      } catch {
        s = null;
      }
      if (s)
        return {
          kind: "line",
          avoid: [i.node, this.getNode?.(i.childId)].filter(Boolean).map((a) => this.screenRectOfNodes([a])).filter((a) => !!a),
          ids: [i.associationId],
          rect: s,
          // The endpoint handles stand a little proud of the line.
          topClearance: 10,
          moving: t,
          line: { nodeId: i.node.id, associationId: i.associationId, childId: i.childId }
        };
    }
    return { kind: "none", ids: [], rect: null, topClearance: 0, moving: !1 };
  }
  /** The line selected on the canvas, with its association, or null. */
  getSelectedLine() {
    const t = this._selectedLine;
    if (!t) return null;
    const e = t.node.relationships, i = e?.associations?.find((s) => s.id === t.associationId) ?? e?.getAssociation?.(t.childId) ?? null;
    return !i || t.node.isRemoved ? null : { node: t.node, association: i };
  }
  /**
   * Remove the selected line, the same way the engine's own pill does (the change
   * is broadcast, saved and undoable like any removed connection). False when no
   * line is selected or the line may not be removed.
   */
  removeSelectedLine() {
    const t = this._selectedLine;
    if (!t || this.isReadOnly()) return !1;
    const i = t.node.relationships?.removeAssociation?.(t.associationId);
    return this.clearLineCog(), i !== !1;
  }
  /**
   * Select a line, as clicking it does: its end handles show (each marking
   * whether it follows its note, is pinned or is free) and the host hears of it
   * through onSelectionFrame. False when the note holds no such line.
   */
  selectLine(t, e) {
    return !!this.nodes.one(t)?.connector?.selectConnection?.(e);
  }
  /**
   * Where an end of a line is on its note now, as a normalized anchor {x, y}
   * (pinning it there keeps it exactly where it is), or null for a free end.
   */
  lineEndAnchor(t, e, i) {
    return this.nodes.one(t)?.connector?.currentAnchor?.(e, i) ?? null;
  }
  /** Whether an end of a line follows its note, is pinned to a spot on its edge, or is free. */
  lineEndState(t, e, i) {
    return this.nodes.one(t)?.connector?.endState?.(e, i) ?? null;
  }
  /**
   * Pin an end of a line where it is now ("pinned"), at a spot on its note's
   * edge ({x, y}), or let it follow its note ("follow"). Saved, shared and
   * undoable. False for a free end, or when the slate cannot be edited.
   */
  setLineEnd(t, e, i, s) {
    return this.isReadOnly() || this.isCommentOnly() ? !1 : !!this.nodes.one(t)?.connector?.setEnd?.(e, i, s);
  }
  /**
   * The line tool: a line follows the pointer from the note; a click or tap on
   * another note connects to it, on empty canvas leaves its end free there;
   * Escape cancels. Resolves with what happened (see LineTool.ts).
   */
  startLineFrom(t) {
    const e = typeof t == "string" ? this.nodes.one(t) : t, i = Nd();
    return i ? i.startLineTool(this, e) : Pd().then((s) => s.startLineTool(this, e));
  }
  /** Stop the line tool, if it is drawing. */
  cancelLineTool() {
    this._lineTool?.cancel();
  }
  /** True while the line tool is drawing a line. */
  isDrawingLine() {
    return !!this._lineTool;
  }
  /** Called by the connector when a line is selected on the canvas. */
  setSelectedLine(t, e, i, s) {
    this.selectedNodes.length && this.clearSelection(), this._selectedLine = { node: t, associationId: e, childId: i, connectable: s }, this.scheduleSelectionFrame();
  }
  /** A gesture of the selection started (drag, resize, rotate, pan). See onSelectionFrame. */
  frameGestureStart(t) {
    this._frameGestures.has(t) || (this._frameGestures.add(t), this._frameSettleTimer && (clearTimeout(this._frameSettleTimer), this._frameSettleTimer = null), this.sendMovingFrame());
  }
  /** That gesture ended: once nothing else is moving, the frame is sent again, still. */
  frameGestureEnd(t) {
    this._frameGestures.delete(t) && (this.keepLinesUnderNotes(), this.settleFrameSoon());
  }
  /**
   * The view changed (a pan or zoom step, or the canvas was resized). Each step
   * restarts a short wait; the frame is still again once the steps stop.
   */
  frameViewChanged() {
    this._destroyed || (Cd(this.element), this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameViewTimer = setTimeout(() => {
      this._frameViewTimer = null, this.settleFrameSoon();
    }, 180), this.sendMovingFrame());
  }
  /** A note's place or size changed outside a gesture: the frame may have moved. */
  nodeGeometryChanged(t) {
    if (this._frameGestures.size || this._frameViewTimer) return;
    this.keepLinesUnderNotes();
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
  /** Send the frame once the current change has settled (coalesced, and only when it changed). */
  scheduleSelectionFrame() {
    this._frameQueued || this._destroyed || (this._frameQueued = !0, queueMicrotask(() => {
      this._frameQueued = !1, !this._destroyed && (this._frameGestures.size || this._frameViewTimer || this._frameSettleTimer || (this.emitSelectionFrame(this.getSelectionFrame()), typeof requestAnimationFrame < "u" && this._frameRecheck === null && (this._frameRecheck = requestAnimationFrame(() => {
        this._frameRecheck = null, !(this._destroyed || this._frameGestures.size || this._frameViewTimer) && this.emitSelectionFrame(this.getSelectionFrame());
      }))));
    }));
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
  /** The notes' (rotated) boxes, together, on screen. */
  screenRectOfNodes(t) {
    let e = 1 / 0, i = 1 / 0, s = -1 / 0, o = -1 / 0;
    for (const r of t) {
      const a = this.rotatedBounds(r);
      for (const [c, l] of [
        [a.minX, a.minY],
        [a.maxX, a.minY],
        [a.maxX, a.maxY],
        [a.minX, a.maxY]
      ]) {
        const h = this.worldToClient({ x: c, y: l });
        e = Math.min(e, h.x), i = Math.min(i, h.y), s = Math.max(s, h.x), o = Math.max(o, h.y);
      }
    }
    return [e, i, s, o].every(Number.isFinite) ? { left: e, top: i, right: s, bottom: o, width: s - e, height: o - i } : null;
  }
  /**
   * Room above the frame taken by the engine's handles: the top connect dot and
   * the rotate handle of one note, or the group's rotate knob. Read from what is
   * drawn when it is there, otherwise from the handles' known offsets.
   */
  measureTopClearance(t, e) {
    const i = this.getZoom?.() || 1;
    let s = 1 / 0;
    const o = (r) => {
      if (!r || !r.isConnected) return;
      const a = r.getBoundingClientRect();
      a.width > 0 && a.height > 0 && (a.right < e.left - go || a.left > e.right + go || a.top < e.top - 120 * Math.max(1, i) || a.top > e.bottom || (s = Math.min(s, a.top)));
    };
    if (t.length === 1) {
      const r = t[0];
      o(r.connectionHandles?.top?.node), this.element?.querySelectorAll?.(".svg_select_handle_rot").forEach((a) => o(a));
    } else if (this.groupResizeRotate)
      try {
        this.groupResizeRotate.node.querySelectorAll("circle").forEach((r) => o(r));
      } catch {
      }
    return Number.isFinite(s) && s < e.top ? Math.ceil(e.top - s) : t.length === 1 ? Math.ceil(35 * i + 9) : Rn + Qi / 2 + 4;
  }
  /** Deselect a single node. */
  deselectNode(t) {
    this.selectedNodes.includes(t) && (t.id, this.selectedNodes = this.selectedNodes.filter((e) => e !== t), t.onDeselected(), this.putAwaySelectionUi(t), this.selectionChanged(), this.selectedNodes.length === 0 ? this.disableGroupResizeRotate() : this.updateSelectionResizeRotate());
  }
  /**
   * A note's outline, handles, plugs and cog live outside the note, in an overlay
   * the selection pass reaches only through the notes still on the slate. A note
   * leaving the selection (deselected, removed, or replaced by an undo) puts them
   * away itself, or they stay round empty canvas. NodesManager.clear() calls it for a
   * selected note a whole-slate replace takes away (the selection itself is dropped by
   * notifyNotesReplaced, once hosts have read it).
   * @internal
   */
  putAwaySelectionUi(t) {
    try {
      t.resizeRotate?.isEnabled?.() && t.resizeRotate.disable(), t.isConnectionHandlesEnabled?.() && t.disableConnectionHandles(), t.hideNodeCog?.();
    } catch {
    }
  }
  /** Deselect all currently selected nodes. */
  /** Remove the active line cog + endpoint handles (M1/L1), if any. */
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
  /** @returns Array of currently selected nodes. */
  getSelectedNodes() {
    return this.selectedNodes;
  }
  // Backward compatibility
  /** @returns The first selected node, or null if none selected. */
  getSelectedNode() {
    return this.selectedNodes.length > 0 ? this.selectedNodes[0] : null;
  }
  /**
   * Align the selected (or given) nodes to their shared bounding box (Miro-style).
   * mode: left | centerH | right | top | middle | bottom. Broadcasts onNodesMove
   * so the change persists + syncs to collab. No-op for < 2 nodes.
   */
  /**
   * Axis-aligned bounding box of a node in WORLD coords, accounting for its
   * rotation (the four corners rotated about the node's center). Un-rotated → the
   * option box; rotated → the tight box enclosing the visually-rotated shape. This
   * is what alignment, distribution and the group-selection outline must use so
   * rotated nodes line up by what you SEE, not by their un-rotated option box.
   */
  rotatedBounds(t) {
    const e = t.options, i = e.x || 0, s = e.y || 0, o = e.width || 0, r = e.height || 0, a = e.rotate?.rotationAngle || 0;
    if (!a) return { minX: i, minY: s, maxX: i + o, maxY: s + r };
    const c = i + o / 2, l = s + r / 2, h = a * Math.PI / 180, d = Math.cos(h), u = Math.sin(h);
    let f = 1 / 0, p = 1 / 0, m = -1 / 0, g = -1 / 0;
    const y = [
      [i, s],
      [i + o, s],
      [i + o, s + r],
      [i, s + r]
    ];
    for (const [b, w] of y) {
      const v = b - c, x = w - l, _ = c + v * d - x * u, A = l + v * u + x * d;
      f = Math.min(f, _), p = Math.min(p, A), m = Math.max(m, _), g = Math.max(g, A);
    }
    return { minX: f, minY: p, maxX: m, maxY: g };
  }
  alignNodes(t, e) {
    const i = this.freeNodes(e || this.getSelectedNodes());
    !i || i.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(i, yp(t, i.map((s) => this.layoutBoxOf(s))));
  }
  /**
   * Evenly distribute the selected (or given) nodes along an axis so the gaps
   * between them are equal; the outermost two stay put. axis: horizontal |
   * vertical. Broadcasts onNodesMove. No-op for < 3 nodes.
   */
  distributeNodes(t, e) {
    const i = this.freeNodes(e || this.getSelectedNodes());
    !i || i.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(i, bp(t, i.map((s) => this.layoutBoxOf(s))));
  }
  layoutBoxOf(t) {
    const e = t.options;
    return { id: t.id, x: e.x || 0, y: e.y || 0, width: e.width || 0, height: e.height || 0, rotationAngle: e.rotate?.rotationAngle || 0 };
  }
  moveToPositions(t, e) {
    e.forEach((i, s) => t[s].position(i.x, i.y)), this.broadcast("onNodesMove", {
      nodeOptions: t.map((i) => yt(i.options))
    }), this.updateSelectionResizeRotate();
  }
  // ─── Grouping (Miro-style) ──────────────────────────────────────────
  //
  // A group is simply a set of nodes sharing a `groupId`. There is NO reparenting:
  // nodes stay in the canvas, so connectors/serialization are untouched. Group
  // behaviour is layered on the existing multi-selection machinery — selecting a
  // member selects all members, and drag/rotate/lock then act on the whole set.
  /** All nodes belonging to the given groupId (empty if none/falsy). */
  getGroupMembers(t) {
    return t ? this.nodes.allNodes.filter(
      (e) => e.options.groupId === t
    ) : [];
  }
  /** The groupId of a node, or null if it isn't grouped. */
  getGroupIdOf(t) {
    return t?.options?.groupId || null;
  }
  /** True if the node is a member of any group. */
  isGrouped(t) {
    return !!this.getGroupIdOf(t);
  }
  /** The groupId currently entered for member editing, or null. */
  getEnteredGroupId() {
    return this.enteredGroupId;
  }
  /**
   * Expand a node list to include every group-mate of any grouped node in it
   * (deduped, order-stable). Used so lock/rotate/etc. apply to whole groups.
   */
  expandToGroups(t) {
    const e = /* @__PURE__ */ new Map();
    return t.forEach((i) => {
      e.set(i.id, i);
      const s = this.getGroupIdOf(i);
      s && this.getGroupMembers(s).forEach((o) => e.set(o.id, o));
    }), [...e.values()];
  }
  /**
   * Group the selected (or given) nodes into ONE group so they select/move/rotate/
   * lock as a unit. Assigns a fresh groupId to every member (flattening any prior
   * groups in the selection into the new one, Miro-style). Persists via onNodesMove
   * and re-selects the whole new group. No-op for < 2 nodes.
   * @returns the new groupId, or null if nothing was grouped.
   */
  groupNodes(t) {
    const e = this.freeNodes(t || this.getSelectedNodes()).slice();
    if (e.length < 2) return null;
    const i = "grp-" + lu(8);
    return e.forEach((s) => {
      s.options.groupId = i;
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      nodeOptions: e.map((s) => yt(s.options))
    }), this.selectNodes(e), i;
  }
  /**
   * Ungroup: dissolve every group represented in the selected (or given) nodes by
   * clearing each member's groupId. Persists and keeps the nodes multi-selected.
   */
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
      // Use an explicit null tombstone in the collaboration package. JSON/Yjs
      // transports may omit `undefined`, which would leave peers in the old
      // group forever instead of clearing it.
      nodeOptions: s.map((o) => ({
        ...yt(o.options),
        groupId: null
      }))
    }), this.selectNodes(s);
  }
  /**
   * Lock the selected (or given) nodes — and, for any grouped node, its whole
   * group — disabling drag/resize. Persists via onNodesMove.
   */
  lockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((i) => i.lock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((i) => yt(i.options))
    }), this.updateSelectionResizeRotate());
  }
  /** Unlock the selected (or given) nodes and their groups. */
  unlockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((i) => i.unlock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((i) => yt(i.options))
    }), this.updateSelectionResizeRotate());
  }
  /** True if every given (or selected) node is locked. */
  isSelectionLocked(t) {
    const e = t || this.getSelectedNodes();
    return e.length > 0 && e.every((i) => !!i.options.isLocked);
  }
  /**
   * Enter a group for individual-member editing (Miro double-click-into-group).
   * Selects `member` if given, else the first member. While entered, clicking a
   * member selects just that member instead of the whole group.
   */
  enterGroup(t, e) {
    const i = this.getGroupMembers(t);
    i.length && (this.enteredGroupId = t, this.selectNodes([e && i.includes(e) ? e : i[0]]));
  }
  /** Exit the currently-entered group and re-select it as a whole. */
  exitGroup() {
    const t = this.enteredGroupId;
    if (this.enteredGroupId = null, !t) return;
    const e = this.getGroupMembers(t);
    e.length && this.selectNodes(e);
  }
  // ─── Governed notes (host drag policies) ─────────────────────────────
  /**
   * Register a host policy for some notes (see {@link DragPolicy}). The policy says
   * which notes it governs and what a person may do to each; it is asked before a
   * governed note is dragged, while it moves, and when it is released.
   *
   * @returns a function that removes the policy and returns its notes to ordinary behaviour.
   */
  setDragPolicy(t) {
    if (!t || typeof t.governs != "function" || typeof t.onEnd != "function")
      throw new Error("A drag policy needs governs() and onEnd().");
    this._dragPolicies.includes(t) || this._dragPolicies.push(t), this.refreshGovernance();
    let e = !1;
    return () => {
      e || (e = !0, this._governedDragNode && this.governanceOf(this._governedDragNode)?.policy === t && this.cancelGovernedDrag("host"), this._dragPolicies = this._dragPolicies.filter((i) => i !== t), this.refreshGovernance());
    };
  }
  /** The policy governing `node` and the note's capabilities, or null for an ordinary note. */
  governanceOf(t) {
    return !t || this._dragPolicies.length === 0 ? null : cf(this._dragPolicies, t);
  }
  /**
   * What may be done to `node` right now. Ordinary notes can do everything; so can
   * governed notes while their host is changing them (withPolicyAuthority).
   */
  capabilitiesOf(t) {
    return this._dragPolicies.length === 0 || this._policyAuthority > 0 ? to : this.governanceOf(t)?.capabilities ?? to;
  }
  /** True for a governed note that is a drawing of host state (left out of saves and undo). */
  isDerivedNode(t) {
    const e = this.governanceOf(t);
    return !!e && !e.capabilities.persist;
  }
  /** The notes among `nodes` (default: all) that no policy governs. */
  freeNodes(t) {
    const e = t ?? this.nodes.allNodes;
    return this._dragPolicies.length === 0 ? e : e.filter((i) => !this.governanceOf(i));
  }
  /**
   * Run `fn` as the host that owns the governed notes: capability checks pass
   * (the host may remove or connect its own notes) and nothing is broadcast.
   */
  withPolicyAuthority(t) {
    this._policyAuthority++;
    try {
      return t();
    } finally {
      this._policyAuthority--;
    }
  }
  /** End a governed drag in progress as a refusal. Returns whether there was one. */
  cancelGovernedDrag(t = "host") {
    const e = this._governedDragNode;
    return !e || typeof e.cancelGovernedDrag != "function" ? !1 : e.cancelGovernedDrag(t);
  }
  /**
   * Re-apply what governance shows on each note (cursor, focusability, pointer
   * input). Call it after a policy starts or stops claiming notes.
   */
  refreshGovernance() {
    this.nodes?.allNodes.forEach((e) => e.applyGovernance?.());
    const t = this.selectedNodes.filter((e) => this.capabilitiesOf(e).canSelect);
    t.length !== this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = t, this.selectedNodes.length && this.updateSelectionResizeRotate();
  }
  /**
   * Take the inline edit in progress, if any, before a load replaces every note
   * (loadJSON, or an undo or redo, this person's or someone else's): the load
   * destroys the note being edited and its editor with it. Give the result to
   * {@link resumeInlineDraft} once the load has finished.
   */
  takeInlineDraft() {
    for (const t of this.nodes?.allNodes ?? []) {
      const e = t.editor?.draft?.();
      if (e) return { id: t.id, draft: e };
    }
    return null;
  }
  /**
   * Open the edit taken by {@link takeInlineDraft} again on the note's new copy,
   * with the text typed so far and the caret where it was, so the person goes on
   * typing as if nothing had happened. Nothing is opened when the note is gone,
   * or when an edit is already open elsewhere.
   */
  resumeInlineDraft(t) {
    if (!t || this._destroyed) return !1;
    const e = this.nodes?.one?.(t.id);
    if (!e?.editor || e.editor.isInlineEditing?.() || this.nodes.allNodes.some((r) => r.editor?.isInlineEditing?.())) return !1;
    const { text: i, selection: s, returnFocus: o } = t.draft;
    return e.editor.startInline({ text: i, selection: s ?? { start: i.length, end: i.length }, returnFocus: o, preventScroll: !0 }) === !0;
  }
  /**
   * Show the policies an ordinary note on the move (see DragPolicy.onFreeMove). Only a
   * single ordinary note is offered; a group drag and a governed note are not.
   */
  offerFreeMove(t, e) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const i of this._dragPolicies.slice())
        try {
          i.onFreeMove?.(t, e);
        } catch (s) {
          console.warn("DRAG_POLICY: onFreeMove threw", s);
        }
  }
  /**
   * Offer a dropped ordinary note to the policies (see DragPolicy.onFreeDrop). The first
   * that takes or refuses it decides; with none, the drop is an ordinary move.
   */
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
  /**
   * Offer several ordinary notes dropped together to the policies (see
   * DragPolicy.onFreeGroupDrop). The first that takes or refuses them decides; with none,
   * the drop is an ordinary move.
   */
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
  /** Tell the policies an ordinary note's words were committed (see DragPolicy.onFreeTextCommit). */
  offerFreeTextCommit(t) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const e of this._dragPolicies.slice())
        try {
          e.onFreeTextCommit?.(t);
        } catch (i) {
          console.warn("DRAG_POLICY: onFreeTextCommit threw", i);
        }
  }
  /** What each policy keeps with an undo record (see DragPolicy.undoState). Null when none keeps anything. */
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
  /** This person's undo or redo went back to a record: hand each policy what it kept with it. */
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
  /**
   * A host is about to change its own state and the drawing together as one step (a
   * note becoming one of its governed notes, or the other way round). Records any edit
   * still waiting to be recorded as its own step, and brings what the host keeps with
   * the current record up to date, so an undo goes back to exactly this moment.
   */
  beginHostStep() {
    this.undoRedo?.flushPending?.(), this.undoRedo?.refreshHostState?.();
  }
  /** Record the step begun with {@link beginHostStep} once its changes are made. */
  endHostStep() {
    this.undoRedo?.snapAfterGesture?.();
  }
  /** Tell each policy that loadJSON / undo / redo replaced the slate's notes. */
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
  /**
   * loadJSON, undo and redo replace every note by a new one, even where the id
   * stays the same. A selection kept across that holds notes that are no longer
   * on the slate: nothing shows as selected, yet Delete still acts on them, and
   * the next selection change tries to draw connectors for a note that is gone
   * ("Cannot read properties of null (reading 'screenCTM')"). Notes that were
   * replaced leave the selection.
   */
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
  /**
   * Remove governed notes from a change package, or return null when nothing is
   * left of it. Used for packages leaving this slate (broadcast) and arriving from
   * collaborators, so a governed note is changed only by its host.
   */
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
        const a = r.filter((c) => !i(c?.id));
        if (a.length === r.length) continue;
        if (!a.length) return null;
        s = { ...s, [o]: a };
      } else if (r && typeof r == "object" && i(r.id))
        return null;
    }
    return /^onNode|^onLine/.test(t) && i(s.id) ? null : s;
  }
  /** A note arrived and is drawn: each policy hears of it (DragPolicy.onNodeAdded). */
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
  /** Hand a line change that touches a governed note to the policy that governs it (once per policy). */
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
  /** Keep governed and decoration notes out of selections they may not join. */
  screenSelection(t, e) {
    if (t = t.filter((s) => this.capabilitiesOf(s).canSelect), this._policyAuthority > 0) return { nodes: t, addToSelection: e };
    const i = (s) => !!this.governanceOf(s);
    return t.length > 1 ? t = t.filter((s) => !i(s)) : t.length === 1 && i(t[0]) && (e = !1), e && this.selectedNodes.some(i) && (e = !1), { nodes: t, addToSelection: e };
  }
  // ─── Coordinates and hit testing ────────────────────────────────────
  /** Convert a point on screen (clientX/clientY) to world coordinates. */
  clientToWorld(t) {
    const e = this.canvas.point(t.x, t.y);
    return { x: e.x, y: e.y };
  }
  /** Convert a world point to screen (client) coordinates, through the current pan and zoom. */
  worldToClient(t) {
    const i = this.canvas.node.getScreenCTM?.();
    return i ? {
      x: i.a * t.x + i.c * t.y + i.e,
      y: i.b * t.x + i.d * t.y + i.f
    } : { x: t.x, y: t.y };
  }
  /**
   * The topmost note under a world point, by each note's (rotated) box.
   *
   * @param point  world coordinates (see clientToWorld)
   * @param nodes  the notes to consider; defaults to every note on the slate
   * @param options.padding  extra world units around each box that still count
   * @param options.exclude  a note to ignore (for example the one being dragged)
   */
  hitTestNodes(t, e, i = {}) {
    const s = (e ?? this.nodes.allNodes).filter((o) => o && o !== i.exclude);
    return lf(t, s, i.padding ?? 0);
  }
  // ─── Serialization API ──────────────────────────────────────────────
  /**
   * Export the slate to a JSON string in v1-compatible format.
   *
   * @param nodes - Optional subset of nodes to include
   * @param asPresentation - If true, includes presentation ordering
   * @returns JSON string
   */
  exportJSON(t, e) {
    const i = ha(this, t, e);
    return JSON.stringify(i);
  }
  /**
   * Load a v1-compatible JSON string or object into this slate.
   *
   * @param json - JSON string or SlateJSON object
   * @param preserve - If true, merge with existing nodes instead of replacing
   * @param skipZoom - If true, don't adjust zoom/pan after load
   * @param useMainCanvas - Reserved for future use
   */
  async loadJSON(t, e = !1, i = !1, s) {
    await da(t, this, e, i), this.collab?.documentLoaded?.(), this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0);
  }
  /**
   * Take a snapshot of the current slate state.
   * Used by undo/redo system.
   *
   * @returns SlateJSON object (not stringified)
   */
  snapshot() {
    return If(this);
  }
  // ─── Export API ─────────────────────────────────────────────────
  /**
   * Export the slate as an SVG string.
   */
  svg(t, e) {
    return fa(this, t, e);
  }
  /**
   * Export the slate as a PNG (async).
   */
  async png(t, e) {
    return ap(this, t, e);
  }
  /**
   * Synchronous-style PNG export (returns a Promise).
   * Alias for png() for v1 compatibility.
   */
  pngSync(t) {
    return this.png(t);
  }
  // ─── Layout API ─────────────────────────────────────────────────
  /** Remove overlapping nodes by pushing them apart */
  /** Optimize Layout: the shared tidy layout over the slate's notes, saved as one move. */
  removeLayoutOverlaps(t) {
    _p(this, t);
  }
  /** Apply pre-computed layout moves */
  applyLayout(t, e, i) {
    Cp(this, t, e, i);
  }
  /** Package current node positions for layout transfer */
  packageLayout() {
    return Sp(this);
  }
  // ─── Lock display API ───────────────────────────────────────────
  /** Show lock icons on all locked nodes */
  displayLocks() {
    this.nodes.allNodes.forEach((t) => {
      t.options.isLocked && t.id;
    });
  }
  /** Hide all lock icons */
  hideLocks() {
  }
  // ─── Font loading ───────────────────────────────────────────────
  /** Load all fonts used by nodes in this slate */
  async loadAllFonts() {
    await Jd(this);
  }
};
_n.NON_UNDOABLE = /* @__PURE__ */ new Set([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onSlateChanged",
  // UndoRedo already moved the history pointer before broadcasting this
  // authoritative state; recording it again would create a duplicate step.
  "onSlateReplaced"
]);
let yo = _n;
const om = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), Xp = 6e3, Wp = 600, qp = 6, jp = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function ce(n) {
  if (n == null) return null;
  const t = n instanceof Date ? n.getTime() : typeof n == "number" ? n : Date.parse(n);
  return Number.isFinite(t) ? t : null;
}
const dn = (n) => String(n ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), Zp = (n) => (n.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), bo = "Suggesting…", Vp = "Waiting for you";
function rm(n, { landing: t = !1 } = {}) {
  const e = n.plan?.steps ?? [], i = e.findIndex((o) => o.status === "stopped");
  if (i >= 0) return "Stopped: " + dn(e[i].text);
  if (t) return bo;
  if (n.waiting) return Vp;
  if (n.status === "live" && ce(n.endedAt ?? null) === null && Zp(n)) return bo;
  if (e.length) {
    const o = e.findIndex((a) => a.status === "doing");
    if (e.every((a) => a.status === "done" || a.status === "skipped")) return "Done";
    const r = o >= 0 ? o : Math.min(Math.max(n.plan.current ?? 0, 0), e.length - 1);
    return dn(e[r].text);
  }
  return dn(n.message ?? "") || null;
}
function am(n) {
  return (n.plan?.steps ?? []).map((t) => jp[t.status] + " " + (t.status === "stopped" ? "Stopped: " : "") + dn(t.text));
}
function cm(n, t, { holdMs: e = Xp, fadeMs: i = Wp, max: s = qp } = {}) {
  const o = [];
  for (const r of n) {
    if (!r || typeof r.agentKey != "string") continue;
    const a = ce(r.expiresAt), c = ce(r.endedAt);
    if (r.status === "live" && c === null) {
      if (a === null || t >= a) continue;
      o.push({ record: r, opacity: 1, until: a });
      continue;
    }
    const h = (c ?? ce(r.updatedAt) ?? t) + e;
    t >= h + i || o.push({ record: r, opacity: t <= h ? 1 : 1 - (t - h) / i, until: h + i });
  }
  return o.sort((r, a) => (ce(a.record.updatedAt) ?? 0) - (ce(r.record.updatedAt) ?? 0)), o.slice(0, s);
}
export {
  nm as A,
  $r as E,
  Ur as F,
  ji as S,
  Qp as a,
  Jp as b,
  Vi as c,
  ha as d,
  da as e,
  im as f,
  lu as g,
  tm as h,
  em as i,
  yo as j,
  om as k,
  rm as l,
  am as m,
  yn as n,
  cm as o,
  zr as p,
  Wn as r,
  Xn as s,
  au as t,
  yt as v
};
