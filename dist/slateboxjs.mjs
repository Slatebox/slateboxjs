var xu = Object.create, Oo = Object.defineProperty, _u = Object.getOwnPropertyDescriptor, Su = Object.getOwnPropertyNames, Au = Object.getPrototypeOf, ku = Object.prototype.hasOwnProperty, L = (n, t) => () => (t || (n((t = { exports: {} }).exports, t), n = null), t.exports), cn = (n, t) => {
  let e = {};
  for (var o in n)
    Oo(e, o, {
      get: n[o],
      enumerable: !0
    });
  return Oo(e, Symbol.toStringTag, { value: "Module" }), e;
}, Cu = (n, t, e, o) => {
  if (t && typeof t == "object" || typeof t == "function")
    for (var i = Su(t), s = 0, r = i.length, a; s < r; s++)
      a = i[s], !ku.call(n, a) && a !== e && Oo(n, a, {
        get: ((c) => t[c]).bind(null, a),
        enumerable: !(o = _u(t, a)) || o.enumerable
      });
  return n;
}, Eu = (n, t, e) => (e = n != null ? xu(Au(n)) : {}, Cu(Oo(e, "default", {
  value: n,
  enumerable: !0
}), n));
const Qi = {}, zc = [];
function Y(n, t) {
  if (Array.isArray(n)) {
    for (const e of n) Y(e, t);
    return;
  }
  if (typeof n == "object") {
    for (const e in n) Y(e, n[e]);
    return;
  }
  Bc(Object.getOwnPropertyNames(t)), Qi[n] = Object.assign(Qi[n] || {}, t);
}
function Mt(n) {
  return Qi[n] || {};
}
function Mu() {
  return [...new Set(zc)];
}
function Bc(n) {
  zc.push(...n);
}
var we = /* @__PURE__ */ L((n, t) => {
  t.exports = function(e) {
    try {
      return !!e();
    } catch {
      return !0;
    }
  };
}), ti = /* @__PURE__ */ L((n, t) => {
  var e = we();
  t.exports = !e(function() {
    var o = function() {
    }.bind();
    return typeof o != "function" || o.hasOwnProperty("prototype");
  });
}), Ie = /* @__PURE__ */ L((n, t) => {
  var e = ti(), o = Function.prototype, i = o.call, s = e && o.bind.bind(i, i);
  t.exports = e ? s : function(r) {
    return function() {
      return i.apply(r, arguments);
    };
  };
}), Gc = /* @__PURE__ */ L((n, t) => {
  var e = Ie();
  t.exports = e({}.isPrototypeOf);
}), Qt = /* @__PURE__ */ L((n, t) => {
  var e = function(o) {
    return o && o.Math === Math && o;
  };
  t.exports = e(typeof globalThis == "object" && globalThis) || e(typeof window == "object" && window) || e(typeof self == "object" && self) || e(typeof global == "object" && global) || e(typeof n == "object" && n) || /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")();
}), Tu = /* @__PURE__ */ L((n, t) => {
  var e = ti(), o = Function.prototype, i = o.apply, s = o.call;
  t.exports = typeof Reflect == "object" && Reflect.apply || (e ? s.bind(i) : function() {
    return s.apply(i, arguments);
  });
}), ei = /* @__PURE__ */ L((n, t) => {
  var e = Ie(), o = e({}.toString), i = e("".slice);
  t.exports = function(s) {
    return i(o(s), 8, -1);
  };
}), Fc = /* @__PURE__ */ L((n, t) => {
  var e = ei(), o = Ie();
  t.exports = function(i) {
    if (e(i) === "Function") return o(i);
  };
}), ve = /* @__PURE__ */ L((n, t) => {
  var e = typeof document == "object" && document.all;
  t.exports = typeof e > "u" && e !== void 0 ? function(o) {
    return typeof o == "function" || o === e;
  } : function(o) {
    return typeof o == "function";
  };
}), Jn = /* @__PURE__ */ L((n, t) => {
  var e = we();
  t.exports = !e(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] !== 7;
  });
}), qs = /* @__PURE__ */ L((n, t) => {
  var e = ti(), o = Function.prototype.call;
  t.exports = e ? o.bind(o) : function() {
    return o.apply(o, arguments);
  };
}), Nu = /* @__PURE__ */ L((n) => {
  var t = {}.propertyIsEnumerable, e = Object.getOwnPropertyDescriptor, o = e && !t.call({ 1: 2 }, 1);
  n.f = o ? function(s) {
    var r = e(this, s);
    return !!r && r.enumerable;
  } : t;
}), Hc = /* @__PURE__ */ L((n, t) => {
  t.exports = function(e, o) {
    return {
      enumerable: !(e & 1),
      configurable: !(e & 2),
      writable: !(e & 4),
      value: o
    };
  };
}), Ou = /* @__PURE__ */ L((n, t) => {
  var e = Ie(), o = we(), i = ei(), s = Object, r = e("".split);
  t.exports = o(function() {
    return !s("z").propertyIsEnumerable(0);
  }) ? function(a) {
    return i(a) === "String" ? r(a, "") : s(a);
  } : s;
}), jc = /* @__PURE__ */ L((n, t) => {
  t.exports = function(e) {
    return e == null;
  };
}), Xs = /* @__PURE__ */ L((n, t) => {
  var e = jc(), o = TypeError;
  t.exports = function(i) {
    if (e(i)) throw new o("Can't call method on " + i);
    return i;
  };
}), Uc = /* @__PURE__ */ L((n, t) => {
  var e = Ou(), o = Xs();
  t.exports = function(i) {
    return e(o(i));
  };
}), Qn = /* @__PURE__ */ L((n, t) => {
  var e = ve();
  t.exports = function(o) {
    return typeof o == "object" ? o !== null : e(o);
  };
}), Vs = /* @__PURE__ */ L((n, t) => {
  t.exports = {};
}), Ru = /* @__PURE__ */ L((n, t) => {
  var e = Vs(), o = Qt(), i = ve(), s = function(r) {
    return i(r) ? r : void 0;
  };
  t.exports = function(r, a) {
    return arguments.length < 2 ? s(e[r]) || s(o[r]) : e[r] && e[r][a] || o[r] && o[r][a];
  };
}), Iu = /* @__PURE__ */ L((n, t) => {
  var e = Qt().navigator, o = e && e.userAgent;
  t.exports = o ? String(o) : "";
}), Pu = /* @__PURE__ */ L((n, t) => {
  var e = Qt(), o = Iu(), i = e.process, s = e.Deno, r = i && i.versions || s && s.version, a = r && r.v8, c, l;
  a && (c = a.split("."), l = c[0] > 0 && c[0] < 4 ? 1 : +(c[0] + c[1])), !l && o && (c = o.match(/Edge\/(\d+)/), (!c || c[1] >= 74) && (c = o.match(/Chrome\/(\d+)/), c && (l = +c[1]))), t.exports = l;
}), Yc = /* @__PURE__ */ L((n, t) => {
  var e = Pu(), o = we(), i = Qt().String;
  t.exports = !!Object.getOwnPropertySymbols && !o(function() {
    var s = Symbol("symbol detection");
    return !i(s) || !(Object(s) instanceof Symbol) || !Symbol.sham && e && e < 41;
  });
}), Wc = /* @__PURE__ */ L((n, t) => {
  var e = Yc();
  t.exports = e && !Symbol.sham && typeof Symbol.iterator == "symbol";
}), qc = /* @__PURE__ */ L((n, t) => {
  var e = Ru(), o = ve(), i = Gc(), s = Wc(), r = Object;
  t.exports = s ? function(a) {
    return typeof a == "symbol";
  } : function(a) {
    var c = e("Symbol");
    return o(c) && i(c.prototype, r(a));
  };
}), Du = /* @__PURE__ */ L((n, t) => {
  var e = String;
  t.exports = function(o) {
    try {
      return e(o);
    } catch {
      return "Object";
    }
  };
}), Xc = /* @__PURE__ */ L((n, t) => {
  var e = ve(), o = Du(), i = TypeError;
  t.exports = function(s) {
    if (e(s)) return s;
    throw new i(o(s) + " is not a function");
  };
}), Lu = /* @__PURE__ */ L((n, t) => {
  var e = Xc(), o = jc();
  t.exports = function(i, s) {
    var r = i[s];
    return o(r) ? void 0 : e(r);
  };
}), $u = /* @__PURE__ */ L((n, t) => {
  var e = qs(), o = ve(), i = Qn(), s = TypeError;
  t.exports = function(r, a) {
    var c, l;
    if (a === "string" && o(c = r.toString) && !i(l = e(c, r)) || o(c = r.valueOf) && !i(l = e(c, r)) || a !== "string" && o(c = r.toString) && !i(l = e(c, r))) return l;
    throw new s("Can't convert object to primitive value");
  };
}), zu = /* @__PURE__ */ L((n, t) => {
  t.exports = !0;
}), Bu = /* @__PURE__ */ L((n, t) => {
  var e = Qt(), o = Object.defineProperty;
  t.exports = function(i, s) {
    try {
      o(e, i, {
        value: s,
        configurable: !0,
        writable: !0
      });
    } catch {
      e[i] = s;
    }
    return s;
  };
}), Vc = /* @__PURE__ */ L((n, t) => {
  var e = zu(), o = Qt(), i = Bu(), s = "__core-js_shared__", r = t.exports = o[s] || i(s, {});
  (r.versions || (r.versions = [])).push({
    version: "3.49.0",
    mode: e ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
}), Gu = /* @__PURE__ */ L((n, t) => {
  var e = Vc();
  t.exports = function(o, i) {
    return e[o] || (e[o] = i || {});
  };
}), Fu = /* @__PURE__ */ L((n, t) => {
  var e = Xs(), o = Object;
  t.exports = function(i) {
    return o(e(i));
  };
}), Zs = /* @__PURE__ */ L((n, t) => {
  var e = Ie(), o = Fu(), i = e({}.hasOwnProperty);
  t.exports = Object.hasOwn || function(r, a) {
    return i(o(r), a);
  };
}), Hu = /* @__PURE__ */ L((n, t) => {
  var e = Ie(), o = 0, i = Math.random(), s = e(1.1.toString);
  t.exports = function(r) {
    return "Symbol(" + (r === void 0 ? "" : r) + ")_" + s(++o + i, 36);
  };
}), to = /* @__PURE__ */ L((n, t) => {
  var e = Qt(), o = Gu(), i = Zs(), s = Hu(), r = Yc(), a = Wc(), c = e.Symbol, l = o("wks"), d = a ? c.for || c : c && c.withoutSetter || s;
  t.exports = function(h) {
    return i(l, h) || (l[h] = r && i(c, h) ? c[h] : d("Symbol." + h)), l[h];
  };
}), ju = /* @__PURE__ */ L((n, t) => {
  var e = qs(), o = Qn(), i = qc(), s = Lu(), r = $u(), a = to(), c = TypeError, l = a("toPrimitive");
  t.exports = function(d, h) {
    if (!o(d) || i(d)) return d;
    var u = s(d, l), f;
    if (u) {
      if (h === void 0 && (h = "default"), f = e(u, d, h), !o(f) || i(f)) return f;
      throw new c("Can't convert object to primitive value");
    }
    return h === void 0 && (h = "number"), r(d, h);
  };
}), Zc = /* @__PURE__ */ L((n, t) => {
  var e = ju(), o = qc();
  t.exports = function(i) {
    var s = e(i, "string");
    return o(s) ? s : s + "";
  };
}), Uu = /* @__PURE__ */ L((n, t) => {
  var e = Qt(), o = Qn(), i = e.document, s = o(i) && o(i.createElement);
  t.exports = function(r) {
    return s ? i.createElement(r) : {};
  };
}), Kc = /* @__PURE__ */ L((n, t) => {
  var e = Jn(), o = we(), i = Uu();
  t.exports = !e && !o(function() {
    return Object.defineProperty(i("div"), "a", { get: function() {
      return 7;
    } }).a !== 7;
  });
}), Yu = /* @__PURE__ */ L((n) => {
  var t = Jn(), e = qs(), o = Nu(), i = Hc(), s = Uc(), r = Zc(), a = Zs(), c = Kc(), l = Object.getOwnPropertyDescriptor;
  n.f = t ? l : function(h, u) {
    if (h = s(h), u = r(u), c) try {
      return l(h, u);
    } catch {
    }
    if (a(h, u)) return i(!e(o.f, h, u), h[u]);
  };
}), Wu = /* @__PURE__ */ L((n, t) => {
  var e = we(), o = ve(), i = /#|\.prototype\./, s = function(d, h) {
    var u = a[r(d)];
    return u === l ? !0 : u === c ? !1 : o(h) ? e(h) : !!h;
  }, r = s.normalize = function(d) {
    return String(d).replace(i, ".").toLowerCase();
  }, a = s.data = {}, c = s.NATIVE = "N", l = s.POLYFILL = "P";
  t.exports = s;
}), qu = /* @__PURE__ */ L((n, t) => {
  var e = Fc(), o = Xc(), i = ti(), s = e(e.bind);
  t.exports = function(r, a) {
    return o(r), a === void 0 ? r : i ? s(r, a) : function() {
      return r.apply(a, arguments);
    };
  };
}), Xu = /* @__PURE__ */ L((n, t) => {
  var e = Jn(), o = we();
  t.exports = e && o(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
}), Vu = /* @__PURE__ */ L((n, t) => {
  var e = Qn(), o = String, i = TypeError;
  t.exports = function(s) {
    if (e(s)) return s;
    throw new i(o(s) + " is not an object");
  };
}), Zu = /* @__PURE__ */ L((n) => {
  var t = Jn(), e = Kc(), o = Xu(), i = Vu(), s = Zc(), r = TypeError, a = Object.defineProperty, c = Object.getOwnPropertyDescriptor, l = "enumerable", d = "configurable", h = "writable";
  n.f = t ? o ? function(f, p, m) {
    if (i(f), p = s(p), i(m), typeof f == "function" && p === "prototype" && "value" in m && h in m && !m[h]) {
      var g = c(f, p);
      g && g[h] && (f[p] = m.value, m = {
        configurable: d in m ? m[d] : g[d],
        enumerable: l in m ? m[l] : g[l],
        writable: !1
      });
    }
    return a(f, p, m);
  } : a : function(f, p, m) {
    if (i(f), p = s(p), i(m), e) try {
      return a(f, p, m);
    } catch {
    }
    if ("get" in m || "set" in m) throw new r("Accessors not supported");
    return "value" in m && (f[p] = m.value), f;
  };
}), Ku = /* @__PURE__ */ L((n, t) => {
  var e = Jn(), o = Zu(), i = Hc();
  t.exports = e ? function(s, r, a) {
    return o.f(s, r, i(1, a));
  } : function(s, r, a) {
    return s[r] = a, s;
  };
}), Jc = /* @__PURE__ */ L((n, t) => {
  var e = Qt(), o = Tu(), i = Fc(), s = ve(), r = Yu().f, a = Wu(), c = Vs(), l = qu(), d = Ku(), h = Zs();
  Vc();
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
      return o(f, this, arguments);
    };
    return p.prototype = f.prototype, p;
  };
  t.exports = function(f, p) {
    var m = f.target, g = f.global, y = f.stat, b = f.proto, _ = g ? e : y ? e[m] : e[m] && e[m].prototype, A = g ? c : c[m] || d(c, m, {})[m], w = A.prototype, v, x, S, k, C, M, O, I, R;
    for (k in p)
      v = a(g ? k : m + (y ? "." : "#") + k, f.forced), x = !v && _ && h(_, k), M = A[k], x && (f.dontCallGetSet ? (R = r(_, k), O = R && R.value) : O = _[k]), C = x && O ? O : p[k], !(!v && !b && typeof M == typeof C) && (f.bind && x ? I = l(C, e) : f.wrap && x ? I = u(C) : b && s(C) ? I = i(C) : I = C, (f.sham || C && C.sham || M && M.sham) && d(I, "sham", !0), d(A, k, I), b && (S = m + "Prototype", h(c, S) || d(c, S, {}), d(c[S], k, C), f.real && w && (v || !w[k]) && d(w, k, C)));
  };
}), Ju = /* @__PURE__ */ L((n, t) => {
  var e = Math.ceil, o = Math.floor;
  t.exports = Math.trunc || function(s) {
    var r = +s;
    return (r > 0 ? o : e)(r);
  };
}), Qc = /* @__PURE__ */ L((n, t) => {
  var e = Ju();
  t.exports = function(o) {
    var i = +o;
    return i !== i || i === 0 ? 0 : e(i);
  };
}), Qu = /* @__PURE__ */ L((n, t) => {
  var e = Qc(), o = Math.max, i = Math.min;
  t.exports = function(s, r) {
    var a = e(s);
    return a < 0 ? o(a + r, 0) : i(a, r);
  };
}), tf = /* @__PURE__ */ L((n, t) => {
  var e = Qc(), o = Math.min;
  t.exports = function(i) {
    var s = e(i);
    return s > 0 ? o(s, 9007199254740991) : 0;
  };
}), ef = /* @__PURE__ */ L((n, t) => {
  var e = tf();
  t.exports = function(o) {
    return e(o.length);
  };
}), nf = /* @__PURE__ */ L((n, t) => {
  var e = Uc(), o = Qu(), i = ef(), s = function(r) {
    return function(a, c, l) {
      var d = e(a), h = i(d);
      if (h === 0) return !r && -1;
      var u = o(l, h), f;
      if (r && c !== c) {
        for (; h > u; )
          if (f = d[u++], f !== f) return !0;
      } else for (; h > u; u++) if ((r || u in d) && d[u] === c) return r || u || 0;
      return !r && -1;
    };
  };
  t.exports = {
    includes: s(!0),
    indexOf: s(!1)
  };
}), of = /* @__PURE__ */ L((n, t) => {
  t.exports = function() {
  };
}), sf = /* @__PURE__ */ L(() => {
  var n = Jc(), t = nf().includes, e = we(), o = of(), i = e(function() {
    return !Array(1).includes();
  }), s = e(function() {
    return [, 1].includes(void 0, 1);
  });
  n({
    target: "Array",
    proto: !0,
    forced: i || s
  }, { includes: function(a) {
    return t(this, a, arguments.length > 1 ? arguments[1] : void 0);
  } }), o("includes");
}), tl = /* @__PURE__ */ L((n, t) => {
  var e = Qt(), o = Vs();
  t.exports = function(i, s) {
    var r = o[i + "Prototype"], a = r && r[s];
    if (a) return a;
    var c = e[i], l = c && c.prototype;
    return l && l[s];
  };
}), rf = /* @__PURE__ */ L((n, t) => {
  sf();
  var e = tl();
  t.exports = e("Array", "includes");
}), af = /* @__PURE__ */ L((n, t) => {
  var e = Qn(), o = ei(), i = to()("match");
  t.exports = function(s) {
    var r;
    return e(s) && ((r = s[i]) !== void 0 ? !!r : o(s) === "RegExp");
  };
}), cf = /* @__PURE__ */ L((n, t) => {
  var e = af(), o = TypeError;
  t.exports = function(i) {
    if (e(i)) throw new o("The method doesn't accept regular expressions");
    return i;
  };
}), lf = /* @__PURE__ */ L((n, t) => {
  var e = to()("toStringTag"), o = {};
  o[e] = "z", t.exports = String(o) === "[object z]";
}), hf = /* @__PURE__ */ L((n, t) => {
  var e = lf(), o = ve(), i = ei(), s = to()("toStringTag"), r = Object, a = i(/* @__PURE__ */ function() {
    return arguments;
  }()) === "Arguments", c = function(l, d) {
    try {
      return l[d];
    } catch {
    }
  };
  t.exports = e ? i : function(l) {
    var d, h, u;
    return l === void 0 ? "Undefined" : l === null ? "Null" : typeof (h = c(d = r(l), s)) == "string" ? h : a ? i(d) : (u = i(d)) === "Object" && o(d.callee) ? "Arguments" : u;
  };
}), df = /* @__PURE__ */ L((n, t) => {
  var e = hf(), o = String;
  t.exports = function(i) {
    if (e(i) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return o(i);
  };
}), uf = /* @__PURE__ */ L((n, t) => {
  var e = to()("match");
  t.exports = function(o) {
    var i = /./;
    try {
      "/./"[o](i);
    } catch {
      try {
        return i[e] = !1, "/./"[o](i);
      } catch {
      }
    }
    return !1;
  };
}), ff = /* @__PURE__ */ L(() => {
  var n = Jc(), t = Ie(), e = cf(), o = Xs(), i = df(), s = uf(), r = t("".indexOf);
  n({
    target: "String",
    proto: !0,
    forced: !s("includes")
  }, { includes: function(c) {
    return !!~r(i(o(this)), i(e(c)), arguments.length > 1 ? arguments[1] : void 0);
  } });
}), pf = /* @__PURE__ */ L((n, t) => {
  ff();
  var e = tl();
  t.exports = e("String", "includes");
}), mf = /* @__PURE__ */ L((n, t) => {
  var e = Gc(), o = rf(), i = pf(), s = Array.prototype, r = String.prototype;
  t.exports = function(a) {
    var c = a.includes;
    return a === s || e(s, a) && c === s.includes ? o : typeof a == "string" || a === r || e(r, a) && c === r.includes ? i : c;
  };
}), gf = /* @__PURE__ */ L((n, t) => {
  var e = mf();
  t.exports = e;
}), Me = /* @__PURE__ */ Eu(gf());
function Ks(n, t) {
  let e;
  const o = n.length, i = [];
  for (e = 0; e < o; e++) i.push(t(n[e]));
  return i;
}
function yf(n, t) {
  let e;
  const o = n.length, i = [];
  for (e = 0; e < o; e++) t(n[e]) && i.push(n[e]);
  return i;
}
function _i(n) {
  return n % 360 * Math.PI / 180;
}
function el(n) {
  return n.replace(/([A-Z])/g, function(t, e) {
    return "-" + e.toLowerCase();
  });
}
function nl(n) {
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function Pe(n, t, e, o) {
  return (t == null || e == null) && (o = o || n.bbox(), t == null ? t = o.width / o.height * e : e == null && (e = o.height / o.width * t)), {
    width: t,
    height: e
  };
}
function ts(n, t) {
  const e = n.origin;
  let o = n.ox != null ? n.ox : n.originX != null ? n.originX : "center", i = n.oy != null ? n.oy : n.originY != null ? n.originY : "center";
  e != null && ([o, i] = Array.isArray(e) ? e : typeof e == "object" ? [e.x, e.y] : [e, e]);
  const s = typeof o == "string", r = typeof i == "string";
  if (s || r) {
    const { height: a, width: c, x: l, y: d } = t.bbox();
    s && (o = (0, Me.default)(o).call(o, "left") ? l : (0, Me.default)(o).call(o, "right") ? l + c : l + c / 2), r && (i = (0, Me.default)(i).call(i, "top") ? d : (0, Me.default)(i).call(i, "bottom") ? d + a : d + a / 2);
  }
  return [o, i];
}
const bf = /* @__PURE__ */ new Set([
  "desc",
  "metadata",
  "title"
]), es = (n) => bf.has(n.nodeName), wf = (n, t, e = {}) => {
  const o = { ...t };
  for (const i in o) o[i].valueOf() === e[i] && delete o[i];
  Object.keys(o).length ? n.node.setAttribute("data-svgjs", JSON.stringify(o)) : (n.node.removeAttribute("data-svgjs"), n.node.removeAttribute("svgjs:data"));
}, Js = "http://www.w3.org/2000/svg", vf = "http://www.w3.org/1999/xhtml", Si = "http://www.w3.org/2000/xmlns/", eo = "http://www.w3.org/1999/xlink", X = {
  window: typeof window > "u" ? null : window,
  document: typeof document > "u" ? null : document
};
function Qs() {
  return X.window;
}
var tr = class {
};
const Ne = {}, er = "___SYMBOL___ROOT___";
function Bn(n, t = Js) {
  return X.document.createElementNS(t, n);
}
function St(n, t = !1) {
  if (n instanceof tr) return n;
  if (typeof n == "object") return Ai(n);
  if (n == null) return new Ne[er]();
  if (typeof n == "string" && n.trim().charAt(0) !== "<") return Ai(X.document.querySelector(n));
  const e = t ? X.document.createElement("div") : Bn("svg");
  return e.innerHTML = n.trim(), n = Ai(e.firstElementChild), e.removeChild(e.firstElementChild), n;
}
function it(n, t) {
  return t && (t instanceof X.window.Node || t.ownerDocument && t instanceof t.ownerDocument.defaultView.Node) ? t : Bn(n);
}
function kt(n) {
  if (!n) return null;
  if (n.instance instanceof tr) return n.instance;
  if (n.nodeName === "#document-fragment") return new Ne.Fragment(n);
  let t = nl(n.nodeName || "Dom");
  return t === "LinearGradient" || t === "RadialGradient" ? t = "Gradient" : Ne[t] || (t = "Dom"), new Ne[t](n);
}
let Ai = kt;
function V(n, t = n.name, e = !1) {
  return Ne[t] = n, e && (Ne[er] = n), Bc(Object.getOwnPropertyNames(n.prototype)), n;
}
function xf(n) {
  return Ne[n];
}
let _f = 1e3;
function ol(n) {
  return "Svgjs" + nl(n) + _f++;
}
function il(n) {
  for (let t = n.children.length - 1; t >= 0; t--) il(n.children[t]);
  return n.id && (n.id = ol(n.nodeName)), n;
}
function U(n, t) {
  let e, o;
  for (n = Array.isArray(n) ? n : [n], o = n.length - 1; o >= 0; o--) for (e in t) n[o].prototype[e] = t[e];
}
function ot(n) {
  return function(...t) {
    const e = t[t.length - 1];
    return e && e.constructor === Object && !(e instanceof Array) ? n.apply(this, t.slice(0, -1)).attr(e) : n.apply(this, t);
  };
}
function Sf() {
  return this.parent().children();
}
function Af() {
  return this.parent().index(this);
}
function kf() {
  return this.siblings()[this.position() + 1];
}
function Cf() {
  return this.siblings()[this.position() - 1];
}
function Ef() {
  const n = this.position();
  return this.parent().add(this.remove(), n + 1), this;
}
function Mf() {
  const n = this.position();
  return this.parent().add(this.remove(), n ? n - 1 : 0), this;
}
function Tf() {
  return this.parent().add(this.remove()), this;
}
function Nf() {
  return this.parent().add(this.remove(), 0), this;
}
function Of(n) {
  n = St(n), n.remove();
  const t = this.position();
  return this.parent().add(n, t), this;
}
function Rf(n) {
  n = St(n), n.remove();
  const t = this.position();
  return this.parent().add(n, t + 1), this;
}
function If(n) {
  return n = St(n), n.before(this), this;
}
function Pf(n) {
  return n = St(n), n.after(this), this;
}
Y("Dom", {
  siblings: Sf,
  position: Af,
  next: kf,
  prev: Cf,
  forward: Ef,
  backward: Mf,
  front: Tf,
  back: Nf,
  before: Of,
  after: Rf,
  insertBefore: If,
  insertAfter: Pf
});
const sl = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i, Df = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i, Lf = /rgb\((\d+),(\d+),(\d+)\)/, $f = /^(#[^\s]+)$/, zf = /\)\s*,?\s*/, Bf = /\s/g, Qr = /^#[a-f0-9]{3}$|^#[a-f0-9]{6}$/i, ta = /^rgb\(/, ea = /^(\s+)?$/, na = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, Gf = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i, ce = /[\s,]+/, nr = /[MLHVCSQTAZ]/i;
function Ff() {
  const n = this.attr("class");
  return n == null ? [] : n.trim().split(ce);
}
function Hf(n) {
  return this.classes().indexOf(n) !== -1;
}
function jf(n) {
  if (!this.hasClass(n)) {
    const t = this.classes();
    t.push(n), this.attr("class", t.join(" "));
  }
  return this;
}
function Uf(n) {
  return this.hasClass(n) && this.attr("class", this.classes().filter(function(t) {
    return t !== n;
  }).join(" ")), this;
}
function Yf(n) {
  return this.hasClass(n) ? this.removeClass(n) : this.addClass(n);
}
Y("Dom", {
  classes: Ff,
  hasClass: Hf,
  addClass: jf,
  removeClass: Uf,
  toggleClass: Yf
});
const co = (n) => n.startsWith("--") ? n : el(n);
function Wf(n, t) {
  const e = {};
  if (arguments.length === 0) {
    const o = this.node.style;
    for (let i = 0; i < o.length; i++) {
      const s = o.item(i), r = o.getPropertyValue(s), a = o.getPropertyPriority(s);
      e[s] = a ? `${r} !${a}` : r;
    }
    return e;
  }
  if (arguments.length < 2) {
    if (Array.isArray(n)) {
      for (const o of n) {
        const i = co(o);
        e[o] = this.node.style.getPropertyValue(i);
      }
      return e;
    }
    if (typeof n == "string") return this.node.style.getPropertyValue(co(n));
    if (typeof n == "object") for (const o in n) this.node.style.setProperty(co(o), n[o] == null || ea.test(n[o]) ? "" : n[o]);
  }
  return arguments.length === 2 && this.node.style.setProperty(co(n), t == null || ea.test(t) ? "" : t), this;
}
function qf() {
  return this.css("display", "");
}
function Xf() {
  return this.css("display", "none");
}
function Vf() {
  return this.css("display") !== "none";
}
Y("Dom", {
  css: Wf,
  show: qf,
  hide: Xf,
  visible: Vf
});
function Zf(n, t, e) {
  if (n == null) return this.data(Ks(yf(this.node.attributes, (o) => o.nodeName.indexOf("data-") === 0), (o) => o.nodeName.slice(5)));
  if (n instanceof Array) {
    const o = {};
    for (const i of n) o[i] = this.data(i);
    return o;
  } else if (typeof n == "object") for (t in n) this.data(t, n[t]);
  else if (arguments.length < 2) try {
    return JSON.parse(this.attr("data-" + n));
  } catch {
    return this.attr("data-" + n);
  }
  else this.attr("data-" + n, t === null ? null : e === !0 || typeof t == "string" || typeof t == "number" ? t : JSON.stringify(t));
  return this;
}
Y("Dom", { data: Zf });
function Kf(n, t) {
  if (typeof arguments[0] == "object") for (const e in n) this.remember(e, n[e]);
  else {
    if (arguments.length === 1) return this.memory()[n];
    this.memory()[n] = t;
  }
  return this;
}
function Jf() {
  if (arguments.length === 0) this._memory = {};
  else for (let n = arguments.length - 1; n >= 0; n--) delete this.memory()[arguments[n]];
  return this;
}
function Qf() {
  return this._memory = this._memory || {};
}
Y("Dom", {
  remember: Kf,
  forget: Jf,
  memory: Qf
});
function tp(n) {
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
function ep(n) {
  const t = Math.max(0, Math.min(255, Math.round(n))).toString(16);
  return t.length === 1 ? "0" + t : t;
}
function $e(n, t) {
  for (let e = t.length; e--; ) if (n[t[e]] == null) return !1;
  return !0;
}
function np(n, t) {
  const e = $e(n, "rgb") ? {
    _a: n.r,
    _b: n.g,
    _c: n.b,
    _d: 0,
    space: "rgb"
  } : $e(n, "xyz") ? {
    _a: n.x,
    _b: n.y,
    _c: n.z,
    _d: 0,
    space: "xyz"
  } : $e(n, "hsl") ? {
    _a: n.h,
    _b: n.s,
    _c: n.l,
    _d: 0,
    space: "hsl"
  } : $e(n, "lab") ? {
    _a: n.l,
    _b: n.a,
    _c: n.b,
    _d: 0,
    space: "lab"
  } : $e(n, "lch") ? {
    _a: n.l,
    _b: n.c,
    _c: n.h,
    _d: 0,
    space: "lch"
  } : $e(n, "cmyk") ? {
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
function op(n) {
  return n === "lab" || n === "xyz" || n === "lch";
}
function ki(n, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? n + (t - n) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? n + (t - n) * (2 / 3 - e) * 6 : n;
}
var Jt = class pt {
  constructor(...t) {
    this.init(...t);
  }
  static isColor(t) {
    return t && (t instanceof pt || this.isRgb(t) || this.test(t));
  }
  static isRgb(t) {
    return t && typeof t.r == "number" && typeof t.g == "number" && typeof t.b == "number";
  }
  static random(t = "vibrant", e) {
    const { random: o, round: i, sin: s, PI: r } = Math;
    if (t === "vibrant") {
      const a = 24 * o() + 57, c = 38 * o() + 45, l = 360 * o();
      return new pt(a, c, l, "lch");
    } else if (t === "sine") {
      e = e ?? o();
      const a = i(80 * s(2 * r * e / 0.5 + 0.01) + 150), c = i(50 * s(2 * r * e / 0.5 + 4.6) + 200), l = i(100 * s(2 * r * e / 0.5 + 2.3) + 150);
      return new pt(a, c, l);
    } else if (t === "pastel") {
      const a = 8 * o() + 86, c = 17 * o() + 9, l = 360 * o();
      return new pt(a, c, l, "lch");
    } else if (t === "dark") {
      const a = 10 + 10 * o(), c = 50 * o() + 86, l = 360 * o();
      return new pt(a, c, l, "lch");
    } else if (t === "rgb") {
      const a = 255 * o(), c = 255 * o(), l = 255 * o();
      return new pt(a, c, l);
    } else if (t === "lab") {
      const a = 100 * o(), c = 256 * o() - 128, l = 256 * o() - 128;
      return new pt(a, c, l, "lab");
    } else if (t === "grey") {
      const a = 255 * o();
      return new pt(a, a, a);
    } else throw new Error("Unsupported random color mode");
  }
  static test(t) {
    return typeof t == "string" && (Qr.test(t) || ta.test(t));
  }
  cmyk() {
    const { _a: t, _b: e, _c: o } = this.rgb(), [i, s, r] = [
      t,
      e,
      o
    ].map((h) => h / 255), a = Math.min(1 - i, 1 - s, 1 - r);
    if (a === 1) return new pt(0, 0, 0, 1, "cmyk");
    const c = (1 - i - a) / (1 - a), l = (1 - s - a) / (1 - a), d = (1 - r - a) / (1 - a);
    return new pt(c, l, d, a, "cmyk");
  }
  hsl() {
    const { _a: t, _b: e, _c: o } = this.rgb(), [i, s, r] = [
      t,
      e,
      o
    ].map((p) => p / 255), a = Math.max(i, s, r), c = Math.min(i, s, r), l = (a + c) / 2, d = a === c, h = a - c, u = d ? 0 : l > 0.5 ? h / (2 - a - c) : h / (a + c), f = d ? 0 : a === i ? ((s - r) / h + (s < r ? 6 : 0)) / 6 : a === s ? ((r - i) / h + 2) / 6 : a === r ? ((i - s) / h + 4) / 6 : 0;
    return new pt(360 * f, 100 * u, 100 * l, "hsl");
  }
  init(t = 0, e = 0, o = 0, i = 0, s = "rgb") {
    if (t = t || 0, this.space) for (const h in this.space) delete this[this.space[h]];
    if (typeof t == "number")
      s = typeof i == "string" ? i : s, i = typeof i == "string" ? 0 : i, Object.assign(this, {
        _a: t,
        _b: e,
        _c: o,
        _d: i,
        space: s
      });
    else if (t instanceof Array)
      this.space = e || (typeof t[3] == "string" ? t[3] : t[4]) || "rgb", Object.assign(this, {
        _a: t[0],
        _b: t[1],
        _c: t[2],
        _d: t[3] || 0
      });
    else if (t instanceof Object) {
      const h = np(t, e);
      Object.assign(this, h);
    } else if (typeof t == "string") if (ta.test(t)) {
      const h = t.replace(Bf, ""), [u, f, p] = Lf.exec(h).slice(1, 4).map((m) => parseInt(m));
      Object.assign(this, {
        _a: u,
        _b: f,
        _c: p,
        _d: 0,
        space: "rgb"
      });
    } else if (Qr.test(t)) {
      const h = (m) => parseInt(m, 16), [, u, f, p] = Df.exec(tp(t)).map(h);
      Object.assign(this, {
        _a: u,
        _b: f,
        _c: p,
        _d: 0,
        space: "rgb"
      });
    } else throw Error("Unsupported string format, can't construct Color");
    const { _a: r, _b: a, _c: c, _d: l } = this, d = this.space === "rgb" ? {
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
    Object.assign(this, d);
  }
  lab() {
    const { x: t, y: e, z: o } = this.xyz(), i = 116 * e - 16, s = 500 * (t - e), r = 200 * (e - o);
    return new pt(i, s, r, "lab");
  }
  lch() {
    const { l: t, a: e, b: o } = this.lab(), i = Math.sqrt(e ** 2 + o ** 2);
    let s = 180 * Math.atan2(o, e) / Math.PI;
    return s < 0 && (s *= -1, s = 360 - s), new pt(t, i, s, "lch");
  }
  rgb() {
    if (this.space === "rgb") return this;
    if (op(this.space)) {
      let { x: t, y: e, z: o } = this;
      if (this.space === "lab" || this.space === "lch") {
        let { l: u, a: f, b: p } = this;
        if (this.space === "lch") {
          const { c: w, h: v } = this, x = Math.PI / 180;
          f = w * Math.cos(x * v), p = w * Math.sin(x * v);
        }
        const m = (u + 16) / 116, g = f / 500 + m, y = m - p / 200, b = 16 / 116, _ = 8856e-6, A = 7.787;
        t = 0.95047 * (g ** 3 > _ ? g ** 3 : (g - b) / A), e = 1 * (m ** 3 > _ ? m ** 3 : (m - b) / A), o = 1.08883 * (y ** 3 > _ ? y ** 3 : (y - b) / A);
      }
      const i = t * 3.2406 + e * -1.5372 + o * -0.4986, s = t * -0.9689 + e * 1.8758 + o * 0.0415, r = t * 0.0557 + e * -0.204 + o * 1.057, a = Math.pow, c = 31308e-7, l = i > c ? 1.055 * a(i, 1 / 2.4) - 0.055 : 12.92 * i, d = s > c ? 1.055 * a(s, 1 / 2.4) - 0.055 : 12.92 * s, h = r > c ? 1.055 * a(r, 1 / 2.4) - 0.055 : 12.92 * r;
      return new pt(255 * l, 255 * d, 255 * h);
    } else if (this.space === "hsl") {
      let { h: t, s: e, l: o } = this;
      if (t /= 360, e /= 100, o /= 100, e === 0)
        return o *= 255, new pt(o, o, o);
      const i = o < 0.5 ? o * (1 + e) : o + e - o * e, s = 2 * o - i, r = 255 * ki(s, i, t + 1 / 3), a = 255 * ki(s, i, t), c = 255 * ki(s, i, t - 1 / 3);
      return new pt(r, a, c);
    } else if (this.space === "cmyk") {
      const { c: t, m: e, y: o, k: i } = this, s = 255 * (1 - Math.min(1, t * (1 - i) + i)), r = 255 * (1 - Math.min(1, e * (1 - i) + i)), a = 255 * (1 - Math.min(1, o * (1 - i) + i));
      return new pt(s, r, a);
    } else return this;
  }
  toArray() {
    const { _a: t, _b: e, _c: o, _d: i, space: s } = this;
    return [
      t,
      e,
      o,
      i,
      s
    ];
  }
  toHex() {
    const [t, e, o] = this._clamped().map(ep);
    return `#${t}${e}${o}`;
  }
  toRgb() {
    const [t, e, o] = this._clamped();
    return `rgb(${t},${e},${o})`;
  }
  toString() {
    return this.toHex();
  }
  xyz() {
    const { _a: t, _b: e, _c: o } = this.rgb(), [i, s, r] = [
      t,
      e,
      o
    ].map((g) => g / 255), a = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92, c = s > 0.04045 ? Math.pow((s + 0.055) / 1.055, 2.4) : s / 12.92, l = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92, d = (a * 0.4124 + c * 0.3576 + l * 0.1805) / 0.95047, h = (a * 0.2126 + c * 0.7152 + l * 0.0722) / 1, u = (a * 0.0193 + c * 0.1192 + l * 0.9505) / 1.08883, f = d > 8856e-6 ? Math.pow(d, 1 / 3) : 7.787 * d + 16 / 116, p = h > 8856e-6 ? Math.pow(h, 1 / 3) : 7.787 * h + 16 / 116, m = u > 8856e-6 ? Math.pow(u, 1 / 3) : 7.787 * u + 16 / 116;
    return new pt(f, p, m, "xyz");
  }
  _clamped() {
    const { _a: t, _b: e, _c: o } = this.rgb(), { max: i, min: s, round: r } = Math, a = (c) => i(0, s(r(c), 255));
    return [
      t,
      e,
      o
    ].map(a);
  }
}, lt = class rl {
  constructor(...t) {
    this.init(...t);
  }
  clone() {
    return new rl(this);
  }
  init(t, e) {
    const o = {
      x: 0,
      y: 0
    }, i = Array.isArray(t) ? {
      x: t[0],
      y: t[1]
    } : typeof t == "object" ? {
      x: t.x,
      y: t.y
    } : {
      x: t,
      y: e
    };
    return this.x = i.x == null ? o.x : i.x, this.y = i.y == null ? o.y : i.y, this;
  }
  toArray() {
    return [this.x, this.y];
  }
  transform(t) {
    return this.clone().transformO(t);
  }
  transformO(t) {
    j.isMatrixLike(t) || (t = new j(t));
    const { x: e, y: o } = this;
    return this.x = t.a * e + t.c * o + t.e, this.y = t.b * e + t.d * o + t.f, this;
  }
};
function ip(n, t) {
  return new lt(n, t).transformO(this.screenCTM().inverseO());
}
function ze(n, t, e) {
  return Math.abs(t - n) < 1e-6;
}
var j = class mt {
  constructor(...t) {
    this.init(...t);
  }
  static formatTransforms(t) {
    const e = t.flip === "both" || t.flip === !0, o = t.flip && (e || t.flip === "x") ? -1 : 1, i = t.flip && (e || t.flip === "y") ? -1 : 1, s = t.skew && t.skew.length ? t.skew[0] : isFinite(t.skew) ? t.skew : isFinite(t.skewX) ? t.skewX : 0, r = t.skew && t.skew.length ? t.skew[1] : isFinite(t.skew) ? t.skew : isFinite(t.skewY) ? t.skewY : 0, a = t.scale && t.scale.length ? t.scale[0] * o : isFinite(t.scale) ? t.scale * o : isFinite(t.scaleX) ? t.scaleX * o : o, c = t.scale && t.scale.length ? t.scale[1] * i : isFinite(t.scale) ? t.scale * i : isFinite(t.scaleY) ? t.scaleY * i : i, l = t.shear || 0, d = t.rotate || t.theta || 0, h = new lt(t.origin || t.around || t.ox || t.originX, t.oy || t.originY), u = h.x, f = h.y, p = new lt(t.position ?? t.px ?? t.positionX ?? NaN, t.py ?? t.positionY ?? NaN), m = p.x, g = p.y, y = new lt(t.translate || t.tx || t.translateX, t.ty || t.translateY), b = y.x, _ = y.y, A = new lt(t.relative || t.rx || t.relativeX, t.ry || t.relativeY);
    return {
      scaleX: a,
      scaleY: c,
      skewX: s,
      skewY: r,
      shear: l,
      theta: d,
      rx: A.x,
      ry: A.y,
      tx: b,
      ty: _,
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
  static matrixMultiply(t, e, o) {
    const i = t.a * e.a + t.c * e.b, s = t.b * e.a + t.d * e.b, r = t.a * e.c + t.c * e.d, a = t.b * e.c + t.d * e.d, c = t.e + t.a * e.e + t.c * e.f, l = t.f + t.b * e.e + t.d * e.f;
    return o.a = i, o.b = s, o.c = r, o.d = a, o.e = c, o.f = l, o;
  }
  around(t, e, o) {
    return this.clone().aroundO(t, e, o);
  }
  aroundO(t, e, o) {
    const i = t || 0, s = e || 0;
    return this.translateO(-i, -s).lmultiplyO(o).translateO(i, s);
  }
  clone() {
    return new mt(this);
  }
  decompose(t = 0, e = 0) {
    const o = this.a, i = this.b, s = this.c, r = this.d, a = this.e, c = this.f, l = o * r - i * s, d = l > 0 ? 1 : -1, h = d * Math.sqrt(o * o + i * i), u = Math.atan2(d * i, d * o), f = 180 / Math.PI * u, p = (o * s + i * r) / l;
    return {
      scaleX: h,
      scaleY: s * h / (p * o - i) || r * h / (p * i + o),
      shear: p,
      rotate: f,
      translateX: a - t + t * o + e * s,
      translateY: c - e + t * i + e * r,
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
    const e = new mt(t);
    return ze(this.a, e.a) && ze(this.b, e.b) && ze(this.c, e.c) && ze(this.d, e.d) && ze(this.e, e.e) && ze(this.f, e.f);
  }
  flip(t, e) {
    return this.clone().flipO(t, e);
  }
  flipO(t, e) {
    return t === "x" ? this.scaleO(-1, 1, e, 0) : t === "y" ? this.scaleO(1, -1, 0, e) : this.scaleO(-1, -1, t, e || t);
  }
  init(t) {
    const e = mt.fromArray([
      1,
      0,
      0,
      1,
      0,
      0
    ]);
    return t = t instanceof Tt ? t.matrixify() : typeof t == "string" ? mt.fromArray(t.split(ce).map(parseFloat)) : Array.isArray(t) ? mt.fromArray(t) : typeof t == "object" && mt.isMatrixLike(t) ? t : typeof t == "object" ? new mt().transform(t) : arguments.length === 6 ? mt.fromArray([].slice.call(arguments)) : e, this.a = t.a != null ? t.a : e.a, this.b = t.b != null ? t.b : e.b, this.c = t.c != null ? t.c : e.c, this.d = t.d != null ? t.d : e.d, this.e = t.e != null ? t.e : e.e, this.f = t.f != null ? t.f : e.f, this;
  }
  inverse() {
    return this.clone().inverseO();
  }
  inverseO() {
    const t = this.a, e = this.b, o = this.c, i = this.d, s = this.e, r = this.f, a = t * i - e * o;
    if (!a) throw new Error("Cannot invert " + this);
    const c = i / a, l = -e / a, d = -o / a, h = t / a, u = -(c * s + d * r), f = -(l * s + h * r);
    return this.a = c, this.b = l, this.c = d, this.d = h, this.e = u, this.f = f, this;
  }
  lmultiply(t) {
    return this.clone().lmultiplyO(t);
  }
  lmultiplyO(t) {
    const e = this, o = t instanceof mt ? t : new mt(t);
    return mt.matrixMultiply(o, e, this);
  }
  multiply(t) {
    return this.clone().multiplyO(t);
  }
  multiplyO(t) {
    const e = this, o = t instanceof mt ? t : new mt(t);
    return mt.matrixMultiply(e, o, this);
  }
  rotate(t, e, o) {
    return this.clone().rotateO(t, e, o);
  }
  rotateO(t, e = 0, o = 0) {
    t = _i(t);
    const i = Math.cos(t), s = Math.sin(t), { a: r, b: a, c, d: l, e: d, f: h } = this;
    return this.a = r * i - a * s, this.b = a * i + r * s, this.c = c * i - l * s, this.d = l * i + c * s, this.e = d * i - h * s + o * s - e * i + e, this.f = h * i + d * s - e * s - o * i + o, this;
  }
  scale() {
    return this.clone().scaleO(...arguments);
  }
  scaleO(t, e = t, o = 0, i = 0) {
    arguments.length === 3 && (i = o, o = e, e = t);
    const { a: s, b: r, c: a, d: c, e: l, f: d } = this;
    return this.a = s * t, this.b = r * e, this.c = a * t, this.d = c * e, this.e = l * t - o * t + o, this.f = d * e - i * e + i, this;
  }
  shear(t, e, o) {
    return this.clone().shearO(t, e, o);
  }
  shearO(t, e = 0, o = 0) {
    const { a: i, b: s, c: r, d: a, e: c, f: l } = this;
    return this.a = i + s * t, this.c = r + a * t, this.e = c + l * t - o * t, this;
  }
  skew() {
    return this.clone().skewO(...arguments);
  }
  skewO(t, e = t, o = 0, i = 0) {
    arguments.length === 3 && (i = o, o = e, e = t), t = _i(t), e = _i(e);
    const s = Math.tan(t), r = Math.tan(e), { a, b: c, c: l, d, e: h, f: u } = this;
    return this.a = a + c * s, this.b = c + a * r, this.c = l + d * s, this.d = d + l * r, this.e = h + u * s - i * s, this.f = u + h * r - o * r, this;
  }
  skewX(t, e, o) {
    return this.skew(t, 0, e, o);
  }
  skewY(t, e, o) {
    return this.skew(0, t, e, o);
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
    if (mt.isMatrixLike(t)) return new mt(t).multiplyO(this);
    const e = mt.formatTransforms(t), o = this, { x: i, y: s } = new lt(e.ox, e.oy).transform(o), r = new mt().translateO(e.rx, e.ry).lmultiplyO(o).translateO(-i, -s).scaleO(e.scaleX, e.scaleY).skewO(e.skewX, e.skewY).shearO(e.shear).rotateO(e.theta).translateO(i, s);
    if (isFinite(e.px) || isFinite(e.py)) {
      const a = new lt(i, s).transform(r), c = isFinite(e.px) ? e.px - a.x : 0, l = isFinite(e.py) ? e.py - a.y : 0;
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
function sp() {
  return new j(this.node.getCTM());
}
function rp() {
  try {
    if (typeof this.isRoot == "function" && !this.isRoot()) {
      const n = this.rect(1, 1), t = n.node.getScreenCTM();
      return n.remove(), new j(t);
    }
    return new j(this.node.getScreenCTM());
  } catch {
    return console.warn(`Cannot get CTM from SVG node ${this.node.nodeName}. Is the element rendered?`), new j();
  }
}
V(j, "Matrix");
function ie() {
  if (!ie.nodes || ie.nodes.svg.node.ownerDocument !== X.document) {
    const n = St().size(2, 0);
    n.node.style.cssText = [
      "opacity: 0",
      "position: absolute",
      "left: -100%",
      "top: -100%",
      "overflow: hidden"
    ].join(";"), n.attr("focusable", "false"), n.attr("aria-hidden", "true"), ie.nodes = {
      svg: n,
      path: n.path().node
    };
  }
  return ie.nodes.svg.node.parentNode || ie.nodes.svg.addTo(X.document.body || X.document.documentElement), ie.nodes;
}
function al(n) {
  return !n.width && !n.height && !n.x && !n.y;
}
function ap(n) {
  return n === X.document || (X.document.documentElement.contains || function(t) {
    for (; t.parentNode; ) t = t.parentNode;
    return t === X.document;
  }).call(X.document.documentElement, n);
}
var gt = class ko {
  constructor(...t) {
    this.init(...t);
  }
  addOffset() {
    return this.x += X.window.pageXOffset, this.y += X.window.pageYOffset, new ko(this);
  }
  init(t) {
    return t = typeof t == "string" ? t.split(ce).map(parseFloat) : Array.isArray(t) ? t : typeof t == "object" ? [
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
    return al(this);
  }
  merge(t) {
    const e = Math.min(this.x, t.x), o = Math.min(this.y, t.y), i = Math.max(this.x + this.width, t.x + t.width) - e, s = Math.max(this.y + this.height, t.y + t.height) - o;
    return new ko(e, o, i, s);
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
    t instanceof j || (t = new j(t));
    let e = 1 / 0, o = -1 / 0, i = 1 / 0, s = -1 / 0;
    return [
      new lt(this.x, this.y),
      new lt(this.x2, this.y),
      new lt(this.x, this.y2),
      new lt(this.x2, this.y2)
    ].forEach(function(r) {
      r = r.transform(t), e = Math.min(e, r.x), o = Math.max(o, r.x), i = Math.min(i, r.y), s = Math.max(s, r.y);
    }), new ko(e, i, o - e, s - i);
  }
};
function cl(n, t, e) {
  let o;
  try {
    if (o = t(n.node), al(o) && !ap(n.node)) throw new Error("Element not in the dom");
  } catch {
    o = e(n);
  }
  return o;
}
function cp() {
  const e = cl(this, (o) => o.getBBox(), (o) => {
    try {
      const i = o.clone().addTo(ie().svg).show(), s = i.node.getBBox();
      return i.remove(), s;
    } catch (i) {
      throw new Error(`Getting bbox of element "${o.node.nodeName}" is not possible: ${i.toString()}`);
    }
  });
  return new gt(e);
}
function lp(n) {
  const o = cl(this, (s) => s.getBoundingClientRect(), (s) => {
    throw new Error(`Getting rbox of element "${s.node.nodeName}" is not possible`);
  }), i = new gt(o);
  return n ? i.transform(n.screenCTM().inverseO()) : i.addOffset();
}
function hp(n, t) {
  const e = this.bbox();
  return n > e.x && t > e.y && n < e.x + e.width && t < e.y + e.height;
}
Y({ viewbox: {
  viewbox(n, t, e, o) {
    return n == null ? new gt(this.attr("viewBox")) : this.attr("viewBox", new gt(n, t, e, o));
  },
  zoom(n, t) {
    let { width: e, height: o } = this.attr(["width", "height"]);
    if ((!e && !o || typeof e == "string" || typeof o == "string") && (e = this.node.clientWidth, o = this.node.clientHeight), !e || !o) throw new Error("Impossible to get absolute width and height. Please provide an absolute width and height attribute on the zooming element");
    const i = this.viewbox(), s = e / i.width, r = o / i.height, a = Math.min(s, r);
    if (n == null) return a;
    let c = a / n;
    c === 1 / 0 && (c = Number.MAX_SAFE_INTEGER / 100), t = t || new lt(e / 2 / s + i.x, o / 2 / r + i.y);
    const l = new gt(i).transform(new j({
      scale: c,
      origin: t
    }));
    return this.viewbox(l);
  }
} });
V(gt, "Box");
var re = class extends Array {
  constructor(n = [], ...t) {
    if (super(n, ...t), typeof n == "number") return this;
    this.length = 0, this.push(...n);
  }
};
U([re], {
  each(n, ...t) {
    return typeof n == "function" ? this.map((e, o, i) => n.call(e, e, o, i)) : this.map((e) => e[n](...t));
  },
  toArray() {
    return Array.prototype.concat.apply([], this);
  }
});
const oa = [
  "toArray",
  "constructor",
  "each"
];
re.extend = function(n) {
  n = n.reduce((t, e) => ((0, Me.default)(oa).call(oa, e) || e[0] === "_" || (e in Array.prototype && (t["$" + e] = Array.prototype[e]), t[e] = function(...o) {
    return this.each(e, ...o);
  }), t), {}), U([re], n);
};
function ns(n) {
  let t = (n + "").trim();
  const e = t.match(/^url\((.*)\)$/i);
  if (e) {
    t = e[1].trim();
    const i = t[0];
    if (i === '"' || i === "'") {
      if (t[t.length - 1] !== i) return null;
      t = t.slice(1, -1);
    }
  }
  const o = t.match($f);
  return o ? o[1].slice(1) : null;
}
function ll(n, t) {
  const e = `#${X.window.CSS.escape(t)}`;
  return n.nodeType === 1 && n.matches(e) ? n : n.querySelector(e);
}
function dp(n, t) {
  const e = ns(t);
  return e ? ll(n.getRootNode(), e) : null;
}
function no(n, t, e = `[${t}]`) {
  const o = n.getAttribute("id"), i = n.getRootNode();
  if (!o || ll(i, o) !== n) return new re();
  const s = [];
  i.nodeType === 1 && i.matches(e) && ns(i.getAttribute(t)) === o && s.push(kt(i));
  for (const r of i.querySelectorAll(e)) ns(r.getAttribute(t)) === o && s.push(kt(r));
  return new re(s);
}
function up(n, t) {
  return new re(Ks((t || X.document).querySelectorAll(n), function(e) {
    return kt(e);
  }));
}
function fp(n) {
  return up(n, this.node);
}
function pp(n) {
  return kt(this.node.querySelector(n));
}
let mp = 0;
const os = /* @__PURE__ */ new WeakMap(), is = /* @__PURE__ */ new WeakMap(), ss = () => /* @__PURE__ */ Object.create(null);
function or(n) {
  const t = n.getEventHolder();
  let e = os.get(t);
  return e || (e = ss(), os.set(t, e)), e;
}
function ir(n) {
  return n.getEventTarget();
}
function gp(n) {
  os.delete(n.getEventHolder());
}
function It(n, t, e, o, i) {
  const s = e.bind(o || n), r = i || !1, a = St(n), c = or(a), l = ir(a);
  t = Array.isArray(t) ? t : t.split(ce);
  let d = is.get(e);
  d || (d = ++mp, is.set(e, d)), t.forEach(function(h) {
    const u = h.split(".")[0], f = h.split(".")[1] || "*";
    c[u] = c[u] || ss(), c[u][f] = c[u][f] || ss(), c[u][f][d] = c[u][f][d] || [], c[u][f][d].push({
      listener: s,
      options: r
    }), l.addEventListener(u, s, r);
  });
}
function ft(n, t, e, o) {
  const i = St(n), s = or(i), r = ir(i);
  typeof e == "function" && (e = is.get(e), !e) || (t = Array.isArray(t) ? t : (t || "").split(ce), t.forEach(function(a) {
    const c = a && a.split(".")[0], l = a && a.split(".")[1];
    let d, h;
    if (e) {
      if (s[c] && s[c][l || "*"]) {
        const u = s[c][l || "*"][e];
        if (!u) return;
        u.forEach(function(f) {
          r.removeEventListener(c, f.listener, f.options ?? o ?? !1);
        }), delete s[c][l || "*"][e];
      }
    } else if (c && l) {
      if (s[c] && s[c][l]) {
        for (h in s[c][l]) ft(r, [c, l].join("."), h);
        delete s[c][l];
      }
    } else if (l)
      for (a in s) for (d in s[a]) l === d && ft(r, [a, l].join("."));
    else if (c) {
      if (s[c]) {
        for (d in s[c]) ft(r, [c, d].join("."));
        delete s[c];
      }
    } else {
      for (a in s) ft(r, a);
      gp(i);
    }
  }));
}
function yp(n, t, e, o) {
  const i = ir(n);
  return t instanceof X.window.Event || (t = new X.window.CustomEvent(t, {
    detail: e,
    cancelable: !0,
    ...o
  })), i.dispatchEvent(t), t;
}
var oo = class extends tr {
  addEventListener() {
  }
  dispatch(n, t, e) {
    return yp(this, n, t, e);
  }
  dispatchEvent(n) {
    const t = or(this)[n.type];
    if (!t) return !0;
    for (const e in t) for (const o in t[e]) t[e][o].forEach(function(i) {
      i.listener(n);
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
    return ft(this, n, t, e), this;
  }
  on(n, t, e, o) {
    return It(this, n, t, e, o), this;
  }
  removeEventListener() {
  }
};
V(oo, "EventTarget");
function ia() {
}
const Sn = {
  duration: 400,
  ease: ">",
  delay: 0
}, bp = {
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
var Qe = class extends Array {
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
    return n instanceof Array ? n : n.trim().split(ce).map(parseFloat);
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
}, Z = class Wt {
  constructor(...t) {
    this.init(...t);
  }
  convert(t) {
    return new Wt(this.value, t);
  }
  divide(t) {
    return t = new Wt(t), new Wt(this / t, this.unit || t.unit);
  }
  init(t, e) {
    return e = Array.isArray(t) ? t[1] : e, t = Array.isArray(t) ? t[0] : t, this.value = 0, this.unit = e || "", typeof t == "number" ? this.value = isNaN(t) ? 0 : isFinite(t) ? t : t < 0 ? -34e37 : 34e37 : typeof t == "string" ? (e = t.match(sl), e && (this.value = parseFloat(e[1]), e[5] === "%" ? this.value /= 100 : e[5] === "s" && (this.value *= 1e3), this.unit = e[5])) : t instanceof Wt && (this.value = t.valueOf(), this.unit = t.unit), this;
  }
  minus(t) {
    return t = new Wt(t), new Wt(this - t, this.unit || t.unit);
  }
  plus(t) {
    return t = new Wt(t), new Wt(this + t, this.unit || t.unit);
  }
  times(t) {
    return t = new Wt(t), new Wt(this * t, this.unit || t.unit);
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
const wp = /* @__PURE__ */ new Set([
  "fill",
  "stroke",
  "color",
  "bgcolor",
  "stop-color",
  "flood-color",
  "lighting-color"
]), hl = [];
function vp(n) {
  hl.push(n);
}
function xp(n, t, e) {
  if (n == null) {
    n = {}, t = this.node.attributes;
    for (const o of t) n[o.nodeName] = na.test(o.nodeValue) ? parseFloat(o.nodeValue) : o.nodeValue;
    return n;
  } else {
    if (n instanceof Array) return n.reduce((o, i) => (o[i] = this.attr(i), o), {});
    if (typeof n == "object" && n.constructor === Object) for (t in n) this.attr(t, n[t]);
    else if (t === null) this.node.removeAttribute(n);
    else {
      if (t == null)
        return t = this.node.getAttribute(n), t == null ? bp[n] : na.test(t) ? parseFloat(t) : t;
      t = hl.reduce((o, i) => i(n, o, this), t), typeof t == "number" ? t = new Z(t) : wp.has(n) && Jt.isColor(t) ? t = new Jt(t) : t.constructor === Array && (t = new Qe(t)), n === "leading" ? this.leading && this.leading(t) : typeof e == "string" ? this.node.setAttributeNS(e, n, t.toString()) : this.node.setAttribute(n, t.toString()), this.rebuild && (n === "font-size" || n === "x") && this.rebuild();
    }
  }
  return this;
}
var tn = class dl extends oo {
  constructor(t, e) {
    super(), this.node = t, this.type = t.nodeName, e && t !== e && this.attr(e);
  }
  add(t, e) {
    return t = St(t), t.removeNamespace && this.node instanceof X.window.SVGElement && t.removeNamespace(), e == null ? this.node.appendChild(t.node) : t.node !== this.node.childNodes[e] && this.node.insertBefore(t.node, this.node.childNodes[e]), this;
  }
  addTo(t, e) {
    return St(t).put(this, e);
  }
  children() {
    return new re(Ks(this.node.children, function(t) {
      return kt(t);
    }));
  }
  clear() {
    for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
    return this;
  }
  clone(t = !0, e = !0) {
    this.writeDataToDom();
    let o = this.node.cloneNode(t);
    return e && (o = il(o)), new this.constructor(o);
  }
  each(t, e) {
    const o = this.children();
    let i, s;
    for (i = 0, s = o.length; i < s; i++)
      t.apply(o[i], [i, o]), e && o[i].each(t, e);
    return this;
  }
  element(t, e) {
    return this.put(new dl(Bn(t), e));
  }
  first() {
    return kt(this.node.firstChild);
  }
  get(t) {
    return kt(this.node.childNodes[t]);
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
    return this.xml(t, e, vf);
  }
  id(t) {
    return typeof t > "u" && !this.node.id && (this.node.id = ol(this.type)), this.attr("id", t);
  }
  index(t) {
    return [].slice.call(this.node.childNodes).indexOf(t.node);
  }
  last() {
    return kt(this.node.lastChild);
  }
  matches(t) {
    const e = this.node, o = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector || null;
    return o && o.call(e, t);
  }
  parent(t) {
    let e = this;
    if (!e.node.parentNode) return null;
    if (e = kt(e.node.parentNode), !t) return e;
    do
      if (typeof t == "string" ? e.matches(t) : e instanceof t) return e;
    while (e = kt(e.node.parentNode));
    return e;
  }
  put(t, e) {
    return t = St(t), this.add(t, e), t;
  }
  putIn(t, e) {
    return St(t).add(this, e);
  }
  remove() {
    return this.parent() && this.parent().removeElement(this), this;
  }
  removeElement(t) {
    return this.node.removeChild(t.node), this;
  }
  replace(t) {
    return t = St(t), this.node.parentNode && this.node.parentNode.replaceChild(t.node, this.node), t;
  }
  round(t = 2, e = null) {
    const o = 10 ** t, i = this.attr(e);
    for (const s in i) typeof i[s] == "number" && (i[s] = Math.round(i[s] * o) / o);
    return this.attr(i), this;
  }
  svg(t, e) {
    return this.xml(t, e, Js);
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
    const o = e.index(this);
    return e.put(t, o).put(this);
  }
  writeDataToDom() {
    return this.each(function() {
      this.writeDataToDom();
    }), this;
  }
  xml(t, e, o) {
    if (typeof t == "boolean" && (o = e, e = t, t = null), t == null || typeof t == "function") {
      e = e ?? !0, this.writeDataToDom();
      let a = this;
      if (t != null) {
        if (a = kt(a.node.cloneNode(!0)), e) {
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
    const i = Bn("wrapper", o), s = X.document.createDocumentFragment();
    i.innerHTML = t;
    for (let a = i.children.length; a--; ) s.appendChild(i.firstElementChild);
    const r = this.parent();
    return e ? this.replace(s) && r : this.add(s);
  }
};
U(tn, {
  attr: xp,
  find: fp,
  findOne: pp
});
V(tn, "Dom");
var Tt = class extends tn {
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
    return this.x(new Z(t).plus(this.x()));
  }
  dy(t = 0) {
    return this.y(new Z(t).plus(this.y()));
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
    const e = typeof t == "string", o = this.root(), i = o && o.node;
    e || (t = t && St(t).node);
    const s = new re();
    let r = this;
    for (; (r = r.parent()) && r.node !== X.document && r.node.nodeName !== "#document-fragment" && (s.push(r), !(!e && r.node === t || e && r.matches(t))); )
      if (i && r.node === i) return null;
    return s;
  }
  reference(t) {
    if (t = this.attr(t), !t) return null;
    const e = dp(this.node, t);
    return e ? St(e) : null;
  }
  root() {
    const t = this.parent(xf(er));
    return t && t.root();
  }
  setData(t) {
    return this.dom = t, this;
  }
  size(t, e) {
    const o = Pe(this, t, e);
    return this.width(new Z(o.width)).height(new Z(o.height));
  }
  width(t) {
    return this.attr("width", t);
  }
  writeDataToDom(t) {
    return wf(this, this.dom, t), super.writeDataToDom();
  }
  x(t) {
    return this.attr("x", t);
  }
  y(t) {
    return this.attr("y", t);
  }
};
U(Tt, {
  bbox: cp,
  rbox: lp,
  inside: hp,
  point: ip,
  ctm: sp,
  screenCTM: rp
});
V(Tt, "Element");
const fn = {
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
  t[n] = function(o) {
    if (typeof o > "u") return this.attr(n);
    if (typeof o == "string" || o instanceof Jt || Jt.isRgb(o) || o instanceof Tt) this.attr(n, o);
    else for (e = fn[n].length - 1; e >= 0; e--) o[fn[n][e]] != null && this.attr(fn.prefix(n, fn[n][e]), o[fn[n][e]]);
    return this;
  }, Y(["Element", "Runner"], t);
});
Y(["Element", "Runner"], {
  matrix: function(n, t, e, o, i, s) {
    return n == null ? new j(this) : this.attr("transform", new j(n, t, e, o, i, s));
  },
  rotate: function(n, t, e) {
    return this.transform({
      rotate: n,
      ox: t,
      oy: e
    }, !0);
  },
  skew: function(n, t, e, o) {
    return arguments.length === 1 || arguments.length === 3 ? this.transform({
      skew: n,
      ox: t,
      oy: e
    }, !0) : this.transform({
      skew: [n, t],
      ox: e,
      oy: o
    }, !0);
  },
  shear: function(n, t, e) {
    return this.transform({
      shear: n,
      ox: t,
      oy: e
    }, !0);
  },
  scale: function(n, t, e, o) {
    return arguments.length === 1 || arguments.length === 3 ? this.transform({
      scale: n,
      ox: t,
      oy: e
    }, !0) : this.transform({
      scale: [n, t],
      ox: e,
      oy: o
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
Y("radius", { radius: function(n, t = n) {
  return (this._element || this).type === "radialGradient" ? this.attr("r", new Z(n)) : this.rx(n).ry(t);
} });
Y("Path", {
  length: function() {
    return this.node.getTotalLength();
  },
  pointAt: function(n) {
    return new lt(this.node.getPointAtLength(n));
  }
});
Y(["Element", "Runner"], { font: function(n, t) {
  if (typeof n == "object") {
    for (t in n) this.font(t, n[t]);
    return this;
  }
  return n === "leading" ? this.leading(t) : n === "anchor" ? this.attr("text-anchor", t) : n === "size" || n === "family" || n === "weight" || n === "stretch" || n === "variant" || n === "style" ? this.attr("font-" + n, t) : this.attr(n, t);
} });
Y("Element", [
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
  const e = function(o) {
    return o === null ? this.off(t) : this.on(t, o), this;
  };
  return n[t] = e, n;
}, {}));
function _p() {
  return this.attr("transform", null);
}
function Sp() {
  return (this.attr("transform") || "").split(zf).slice(0, -1).map(function(n) {
    const t = n.trim().split("(");
    return [t[0].trim(), t[1].split(ce).map(function(e) {
      return parseFloat(e);
    })];
  }).reverse().reduce(function(n, t) {
    return t[0] === "matrix" ? n.lmultiply(j.fromArray(t[1])) : n[t[0]].apply(n, t[1]);
  }, new j());
}
function Ap(n, t) {
  if (this === n) return this;
  if (es(this.node)) return this.addTo(n, t);
  const e = this.screenCTM(), o = n.screenCTM().inverse();
  return this.addTo(n, t).untransform().transform(o.multiply(e)), this;
}
function kp(n) {
  return this.toParent(this.root(), n);
}
function Cp(n, t) {
  if (n == null || typeof n == "string") {
    const o = new j(this).decompose();
    return n == null ? o : o[n];
  }
  j.isMatrixLike(n) || (n = {
    ...n,
    origin: ts(n, this)
  });
  const e = new j(t === !0 ? this : t || !1).transform(n);
  return this.attr("transform", e);
}
Y("Element", {
  untransform: _p,
  matrixify: Sp,
  toParent: Ap,
  toRoot: kp,
  transform: Cp
});
var Ut = class ul extends Tt {
  flatten() {
    return this.each(function() {
      if (this instanceof ul) return this.flatten().ungroup();
    }), this;
  }
  ungroup(t = this.parent(), e = t.index(this)) {
    return e = e === -1 ? t.children().length : e, this.each(function(o, i) {
      return i[i.length - o - 1].toParent(t, e);
    }), this.remove();
  }
};
V(Ut, "Container");
var sr = class extends Ut {
  constructor(n, t = n) {
    super(it("defs", n), t);
  }
  flatten() {
    return this;
  }
  ungroup() {
    return this;
  }
};
V(sr, "Defs");
var Dt = class extends Tt {
};
V(Dt, "Shape");
var Ep = /* @__PURE__ */ cn({
  cx: () => ml,
  cy: () => gl,
  height: () => bl,
  rx: () => rr,
  ry: () => ar,
  width: () => yl,
  x: () => fl,
  y: () => pl
});
function rr(n) {
  return this.attr("rx", n);
}
function ar(n) {
  return this.attr("ry", n);
}
function fl(n) {
  return n == null ? this.cx() - this.rx() : this.cx(n + this.rx());
}
function pl(n) {
  return n == null ? this.cy() - this.ry() : this.cy(n + this.ry());
}
function ml(n) {
  return this.attr("cx", n);
}
function gl(n) {
  return this.attr("cy", n);
}
function yl(n) {
  return n == null ? this.rx() * 2 : this.rx(new Z(n).divide(2));
}
function bl(n) {
  return n == null ? this.ry() * 2 : this.ry(new Z(n).divide(2));
}
var io = class extends Dt {
  constructor(n, t = n) {
    super(it("ellipse", n), t);
  }
  size(n, t) {
    const e = Pe(this, n, t);
    return this.rx(new Z(e.width).divide(2)).ry(new Z(e.height).divide(2));
  }
};
U(io, Ep);
Y("Container", { ellipse: ot(function(n = 0, t = n) {
  return this.put(new io()).size(n, t).move(0, 0);
}) });
V(io, "Ellipse");
var wl = class extends tn {
  constructor(n = X.document.createDocumentFragment()) {
    super(n);
  }
  xml(n, t, e) {
    if (typeof n == "boolean" && (e = t, t = n, n = null), n == null || typeof n == "function") {
      const o = new tn(Bn("wrapper", e));
      return o.add(this.node.cloneNode(!0)), o.xml(!1, e);
    }
    return super.xml(n, !1, e);
  }
};
V(wl, "Fragment");
var Mp = /* @__PURE__ */ cn({
  from: () => vl,
  to: () => xl
});
function vl(n, t) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    fx: new Z(n),
    fy: new Z(t)
  }) : this.attr({
    x1: new Z(n),
    y1: new Z(t)
  });
}
function xl(n, t) {
  return (this._element || this).type === "radialGradient" ? this.attr({
    cx: new Z(n),
    cy: new Z(t)
  }) : this.attr({
    x2: new Z(n),
    y2: new Z(t)
  });
}
var so = class extends Ut {
  constructor(n, t) {
    super(it(n + "Gradient", typeof n == "string" ? null : n), t);
  }
  attr(n, t, e) {
    return n === "transform" && (n = "gradientTransform"), super.attr(n, t, e);
  }
  bbox() {
    return new gt();
  }
  targets() {
    return no(this.node, "fill");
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
U(so, Mp);
Y({
  Container: { gradient(...n) {
    return this.defs().gradient(...n);
  } },
  Defs: { gradient: ot(function(n, t) {
    return this.put(new so(n)).update(t);
  }) }
});
V(so, "Gradient");
var Gn = class extends Ut {
  constructor(n, t = n) {
    super(it("pattern", n), t);
  }
  attr(n, t, e) {
    return n === "transform" && (n = "patternTransform"), super.attr(n, t, e);
  }
  bbox() {
    return new gt();
  }
  targets() {
    return no(this.node, "fill");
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
Y({
  Container: { pattern(...n) {
    return this.defs().pattern(...n);
  } },
  Defs: { pattern: ot(function(n, t, e) {
    return this.put(new Gn()).update(e).attr({
      x: 0,
      y: 0,
      width: n,
      height: t,
      patternUnits: "userSpaceOnUse"
    });
  }) }
});
V(Gn, "Pattern");
var ni = class extends Dt {
  constructor(t, e = t) {
    super(it("image", t), e);
  }
  load(t, e) {
    if (!t) return this;
    const o = new X.window.Image();
    return It(o, "load", function(i) {
      const s = this.parent(Gn);
      this.width() === 0 && this.height() === 0 && this.size(o.width, o.height), s instanceof Gn && s.width() === 0 && s.height() === 0 && s.size(this.width(), this.height()), typeof e == "function" && e.call(this, i);
    }, this), It(o, "load error", function() {
      ft(o);
    }), this.attr("href", o.src = t, eo);
  }
};
vp(function(n, t, e) {
  return (n === "fill" || n === "stroke") && Gf.test(t) && (t = e.root().defs().image(t)), t instanceof ni && (t = e.root().defs().pattern(0, 0, (o) => {
    o.add(t);
  })), t;
});
Y({ Container: { image: ot(function(n, t) {
  return this.put(new ni()).size(0, 0).load(n, t);
}) } });
V(ni, "Image");
var ge = class extends Qe {
  bbox() {
    let n = -1 / 0, t = -1 / 0, e = 1 / 0, o = 1 / 0;
    return this.forEach(function(i) {
      n = Math.max(i[0], n), t = Math.max(i[1], t), e = Math.min(i[0], e), o = Math.min(i[1], o);
    }), new gt(e, o, n - e, t - o);
  }
  move(n, t) {
    const e = this.bbox();
    if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let o = this.length - 1; o >= 0; o--) this[o] = [this[o][0] + n, this[o][1] + t];
    return this;
  }
  parse(n = [0, 0]) {
    const t = [];
    n instanceof Array ? n = Array.prototype.concat.apply([], n) : n = n.trim().split(ce).map(parseFloat), n.length % 2 !== 0 && n.pop();
    for (let e = 0, o = n.length; e < o; e = e + 2) t.push([n[e], n[e + 1]]);
    return t;
  }
  size(n, t) {
    let e;
    const o = this.bbox();
    for (e = this.length - 1; e >= 0; e--)
      o.width && (this[e][0] = (this[e][0] - o.x) * n / o.width + o.x), o.height && (this[e][1] = (this[e][1] - o.y) * t / o.height + o.y);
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
    j.isMatrixLike(n) || (n = new j(n));
    for (let t = this.length; t--; ) {
      const [e, o] = this[t];
      this[t][0] = n.a * e + n.c * o + n.e, this[t][1] = n.b * e + n.d * o + n.f;
    }
    return this;
  }
}, cr = /* @__PURE__ */ cn({
  MorphArray: () => Tp,
  height: () => Ip,
  width: () => Rp,
  x: () => Np,
  y: () => Op
});
const Tp = ge;
function Np(n) {
  return n == null ? this.bbox().x : this.move(n, this.bbox().y);
}
function Op(n) {
  return n == null ? this.bbox().y : this.move(this.bbox().x, n);
}
function Rp(n) {
  const t = this.bbox();
  return n == null ? t.width : this.size(n, t.height);
}
function Ip(n) {
  const t = this.bbox();
  return n == null ? t.height : this.size(t.width, n);
}
var en = class extends Dt {
  constructor(n, t = n) {
    super(it("line", n), t);
  }
  array() {
    return new ge([[this.attr("x1"), this.attr("y1")], [this.attr("x2"), this.attr("y2")]]);
  }
  move(n, t) {
    return this.attr(this.array().move(n, t).toLine());
  }
  plot(n, t, e, o) {
    return n == null ? this.array() : (typeof t < "u" ? n = {
      x1: n,
      y1: t,
      x2: e,
      y2: o
    } : n = new ge(n).toLine(), this.attr(n));
  }
  size(n, t) {
    const e = Pe(this, n, t);
    return this.attr(this.array().size(e.width, e.height).toLine());
  }
};
U(en, cr);
Y({ Container: { line: ot(function(...n) {
  return en.prototype.plot.apply(this.put(new en()), n[0] != null ? n : [
    0,
    0,
    0,
    0
  ]);
}) } });
V(en, "Line");
var Ro = class extends Ut {
  constructor(n, t = n) {
    super(it("marker", n), t);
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
Y({
  Container: { marker(...n) {
    return this.defs().marker(...n);
  } },
  Defs: { marker: ot(function(n, t, e) {
    return this.put(new Ro()).size(n, t).ref(n / 2, t / 2).viewbox(0, 0, n, t).attr("orient", "auto").update(e);
  }) },
  marker: { marker(n, t, e, o) {
    let i = ["marker"];
    return n !== "all" && i.push(n), i = i.join("-"), n = arguments[1] instanceof Ro ? arguments[1] : this.defs().marker(t, e, o), this.attr(i, n);
  } }
});
V(Ro, "Marker");
function We(n, t) {
  return function(e) {
    return e == null ? this[n] : (this[n] = e, t && t.call(this), this);
  };
}
const Pp = {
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
  bezier: function(n, t, e, o) {
    return function(i) {
      return i < 0 ? n > 0 ? t / n * i : e > 0 ? o / e * i : 0 : i > 1 ? e < 1 ? (1 - o) / (1 - e) * i + (o - e) / (1 - e) : n < 1 ? (1 - t) / (1 - n) * i + (t - n) / (1 - n) : 1 : 3 * i * (1 - i) ** 2 * t + 3 * i ** 2 * (1 - i) * o + i ** 3;
    };
  },
  steps: function(n, t = "end") {
    t = t.split("-").reverse()[0];
    let e = n;
    return t === "none" ? --e : t === "both" && ++e, (o, i = !1) => {
      let s = Math.floor(o * n);
      const r = o * s % 1 === 0;
      return (t === "start" || t === "both") && ++s, i && r && --s, o >= 0 && s < 0 && (s = 0), o <= 1 && s > e && (s = e), s / e;
    };
  }
};
var lr = class {
  done() {
    return !1;
  }
}, rs = class extends lr {
  constructor(n = Sn.ease) {
    super(), this.ease = Pp[n] || n;
  }
  step(n, t, e) {
    return typeof n != "number" ? e < 1 ? n : t : n + (t - n) * this.ease(e);
  }
}, Io = class extends lr {
  constructor(n) {
    super(), this.stepper = n;
  }
  done(n) {
    return n.done;
  }
  step(n, t, e, o) {
    return this.stepper(n, t, e, o);
  }
};
function sa() {
  const n = (this._duration || 500) / 1e3, t = this._overshoot || 0, e = 1e-10, o = Math.PI, i = Math.log(t / 100 + e), s = -i / Math.sqrt(o * o + i * i), r = 3.9 / (s * n);
  this.d = 2 * s * r, this.k = r * r;
}
var Dp = class extends Io {
  constructor(n = 500, t = 0) {
    super(), this.duration(n).overshoot(t);
  }
  step(n, t, e, o) {
    if (typeof n == "string") return n;
    if (o.done = e === 1 / 0, e === 1 / 0) return t;
    if (e === 0) return n;
    e > 100 && (e = 16), e /= 1e3;
    const i = o.velocity || 0, s = -this.d * i - this.k * (n - t), r = n + i * e + s * e * e / 2;
    return o.velocity = i + s * e, o.done = Math.abs(t - r) + Math.abs(i) < 2e-3, o.done ? t : r;
  }
};
U(Dp, {
  duration: We("_duration", sa),
  overshoot: We("_overshoot", sa)
});
var Lp = class extends Io {
  constructor(n = 0.1, t = 0.01, e = 0, o = 1e3) {
    super(), this.p(n).i(t).d(e).windup(o);
  }
  step(n, t, e, o) {
    if (typeof n == "string") return n;
    if (o.done = e === 1 / 0, e === 1 / 0) return t;
    if (e === 0) return n;
    const i = t - n;
    let s = (o.integral || 0) + i * e;
    const r = (i - (o.error || 0)) / e, a = this._windup;
    return a !== !1 && (s = Math.max(-a, Math.min(s, a))), o.error = i, o.integral = s, o.done = Math.abs(i) < 1e-3, o.done ? t : n + (this.P * i + this.I * s + this.D * r);
  }
};
U(Lp, {
  windup: We("_windup"),
  p: We("P"),
  i: We("I"),
  d: We("D")
});
const $p = {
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
}, as = {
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
}, Ci = "mlhvqtcsaz".split("");
for (let n = 0, t = Ci.length; n < t; ++n) as[Ci[n]] = /* @__PURE__ */ function(e) {
  return function(o, i, s) {
    if (e === "H") o[0] = o[0] + i.x;
    else if (e === "V") o[0] = o[0] + i.y;
    else if (e === "A")
      o[5] = o[5] + i.x, o[6] = o[6] + i.y;
    else for (let r = 0, a = o.length; r < a; ++r) o[r] = o[r] + (r % 2 ? i.y : i.x);
    return as[e](o, i, s);
  };
}(Ci[n].toUpperCase());
function zp(n) {
  return as[n.segment[0]](n.segment.slice(1), n.p, n.p0);
}
function cs(n) {
  return n.segment.length && n.segment.length - 1 === $p[n.segment[0].toUpperCase()];
}
function Bp(n, t) {
  n.inNumber && Ae(n, !1);
  const e = nr.test(t);
  if (e) n.segment = [t];
  else {
    const o = n.lastCommand, i = o.toLowerCase();
    n.segment = [i === "m" ? o === i ? "l" : "L" : o];
  }
  return n.inSegment = !0, n.lastCommand = n.segment[0], e;
}
function Ae(n, t) {
  if (!n.inNumber) throw new Error("Parser Error");
  n.number && n.segment.push(parseFloat(n.number)), n.inNumber = t, n.number = "", n.pointSeen = !1, n.hasExponent = !1, cs(n) && ls(n);
}
function ls(n) {
  n.inSegment = !1, n.absolute && (n.segment = zp(n)), n.segments.push(n.segment);
}
function Gp(n) {
  if (!n.segment.length) return !1;
  const t = n.segment[0].toUpperCase() === "A", e = n.segment.length;
  return t && (e === 4 || e === 5);
}
function Fp(n) {
  return n.lastToken.toUpperCase() === "E";
}
const Hp = /* @__PURE__ */ new Set([
  " ",
  ",",
  "	",
  `
`,
  "\r",
  "\f"
]);
function jp(n, t = !0) {
  let e = 0, o = "";
  const i = {
    segment: [],
    inNumber: !1,
    number: "",
    lastToken: "",
    inSegment: !1,
    segments: [],
    pointSeen: !1,
    hasExponent: !1,
    absolute: t,
    p0: new lt(),
    p: new lt()
  };
  for (; i.lastToken = o, o = n.charAt(e++); )
    if (!(!i.inSegment && Bp(i, o))) {
      if (o === ".") {
        if (i.pointSeen || i.hasExponent) {
          Ae(i, !1), --e;
          continue;
        }
        i.inNumber = !0, i.pointSeen = !0, i.number += o;
        continue;
      }
      if (!isNaN(parseInt(o))) {
        if (i.number === "0" || Gp(i)) {
          i.inNumber = !0, i.number = o, Ae(i, !0);
          continue;
        }
        i.inNumber = !0, i.number += o;
        continue;
      }
      if (Hp.has(o)) {
        i.inNumber && Ae(i, !1);
        continue;
      }
      if (o === "-" || o === "+") {
        if (i.inNumber && !Fp(i)) {
          Ae(i, !1), --e;
          continue;
        }
        i.number += o, i.inNumber = !0;
        continue;
      }
      if (o.toUpperCase() === "E") {
        i.number += o, i.hasExponent = !0;
        continue;
      }
      if (nr.test(o)) {
        if (i.inNumber) Ae(i, !1);
        else if (cs(i)) ls(i);
        else throw new Error("parser Error");
        --e;
      }
    }
  return i.inNumber && Ae(i, !1), i.inSegment && cs(i) && ls(i), i.segments;
}
function Up(n) {
  let t = "";
  for (let e = 0, o = n.length; e < o; e++)
    t += n[e][0], n[e][1] != null && (t += n[e][1], n[e][2] != null && (t += " ", t += n[e][2], n[e][3] != null && (t += " ", t += n[e][3], t += " ", t += n[e][4], n[e][5] != null && (t += " ", t += n[e][5], t += " ", t += n[e][6], n[e][7] != null && (t += " ", t += n[e][7])))));
  return t + " ";
}
var ye = class extends Qe {
  bbox() {
    return ie().path.setAttribute("d", this.toString()), new gt(ie.nodes.path.getBBox());
  }
  move(n, t) {
    const e = this.bbox();
    if (n -= e.x, t -= e.y, !isNaN(n) && !isNaN(t)) for (let o, i = this.length - 1; i >= 0; i--)
      o = this[i][0], o === "M" || o === "L" || o === "T" ? (this[i][1] += n, this[i][2] += t) : o === "H" ? this[i][1] += n : o === "V" ? this[i][1] += t : o === "C" || o === "S" || o === "Q" ? (this[i][1] += n, this[i][2] += t, this[i][3] += n, this[i][4] += t, o === "C" && (this[i][5] += n, this[i][6] += t)) : o === "A" && (this[i][6] += n, this[i][7] += t);
    return this;
  }
  parse(n = "M0 0") {
    return Array.isArray(n) && (n = Array.prototype.concat.apply([], n).toString()), jp(n);
  }
  size(n, t) {
    const e = this.bbox();
    let o, i;
    for (e.width = e.width === 0 ? 1 : e.width, e.height = e.height === 0 ? 1 : e.height, o = this.length - 1; o >= 0; o--)
      i = this[o][0], i === "M" || i === "L" || i === "T" ? (this[o][1] = (this[o][1] - e.x) * n / e.width + e.x, this[o][2] = (this[o][2] - e.y) * t / e.height + e.y) : i === "H" ? this[o][1] = (this[o][1] - e.x) * n / e.width + e.x : i === "V" ? this[o][1] = (this[o][1] - e.y) * t / e.height + e.y : i === "C" || i === "S" || i === "Q" ? (this[o][1] = (this[o][1] - e.x) * n / e.width + e.x, this[o][2] = (this[o][2] - e.y) * t / e.height + e.y, this[o][3] = (this[o][3] - e.x) * n / e.width + e.x, this[o][4] = (this[o][4] - e.y) * t / e.height + e.y, i === "C" && (this[o][5] = (this[o][5] - e.x) * n / e.width + e.x, this[o][6] = (this[o][6] - e.y) * t / e.height + e.y)) : i === "A" && (this[o][1] = this[o][1] * n / e.width, this[o][2] = this[o][2] * t / e.height, this[o][6] = (this[o][6] - e.x) * n / e.width + e.x, this[o][7] = (this[o][7] - e.y) * t / e.height + e.y);
    return this;
  }
  toString() {
    return Up(this);
  }
};
const _l = (n) => {
  const t = typeof n;
  return t === "number" ? Z : t === "string" ? Jt.isColor(n) ? Jt : ce.test(n) ? nr.test(n) ? ye : Qe : sl.test(n) ? Z : hs : hr.indexOf(n.constructor) > -1 ? n.constructor : Array.isArray(n) ? Qe : t === "object" ? Fn : hs;
};
var he = class {
  constructor(n) {
    this._stepper = n || new rs("-"), this._from = null, this._to = null, this._type = null, this._context = null, this._morphObj = null;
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
    this._type || this.type(_l(n));
    let t = new this._type(n);
    return this._type === Jt && (t = this._to ? t[this._to[4]]() : this._from ? t[this._from[4]]() : t), this._type === Fn && (t = this._to ? t.align(this._to) : this._from ? t.align(this._from) : t), t = t.toConsumable(), this._morphObj = this._morphObj || new this._type(), this._context = this._context || Array.apply(null, Array(t.length)).map(Object).map(function(e) {
      return e.done = !0, e;
    }), t;
  }
}, hs = class {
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
}, En = class Sl {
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
    }), Object.assign(this, Sl.defaults, t), this;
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
En.defaults = {
  scaleX: 1,
  scaleY: 1,
  shear: 0,
  rotate: 0,
  translateX: 0,
  translateY: 0,
  originX: 0,
  originY: 0
};
const Yp = (n, t) => n[0] < t[0] ? -1 : n[0] > t[0] ? 1 : 0;
var Fn = class {
  constructor(...n) {
    this.init(...n);
  }
  align(n) {
    const t = this.values;
    for (let e = 0, o = t.length; e < o; ++e) {
      if (t[e + 1] === n[e + 1]) {
        if (t[e + 1] === Jt && n[e + 7] !== t[e + 7]) {
          const r = n[e + 7], a = new Jt(this.values.splice(e + 3, 5))[r]().toArray();
          this.values.splice(e + 3, 0, ...a);
        }
        e += t[e + 2] + 2;
        continue;
      }
      if (!n[e + 1]) return this;
      const i = new n[e + 1]().toArray(), s = t[e + 2] + 3;
      t.splice(e, s, n[e], n[e + 1], n[e + 2], ...i), e += t[e + 2] + 2;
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
      const o = _l(n[e]), i = new o(n[e]).toArray();
      t.push([
        e,
        o,
        i.length,
        ...i
      ]);
    }
    return t.sort(Yp), this.values = t.reduce((e, o) => e.concat(o), []), this;
  }
  toArray() {
    return this.values;
  }
  valueOf() {
    const n = {}, t = this.values;
    for (; t.length; ) {
      const e = t.shift(), o = t.shift(), i = t.shift();
      n[e] = new o(t.splice(0, i));
    }
    return n;
  }
};
const hr = [
  hs,
  En,
  Fn
];
function Wp(n = []) {
  hr.push(...[].concat(n));
}
function qp() {
  U(hr, {
    to(n) {
      return new he().type(this.constructor).from(this.toArray()).to(n);
    },
    fromArray(n) {
      return this.init(n), this;
    },
    toConsumable() {
      return this.toArray();
    },
    morph(n, t, e, o, i) {
      const s = function(r, a) {
        return o.step(r, t[a], e, i[a], i);
      };
      return this.fromArray(n.map(s));
    }
  });
}
var ln = class extends Dt {
  constructor(n, t = n) {
    super(it("path", n), t);
  }
  array() {
    return this._array || (this._array = new ye(this.attr("d")));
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
    return n == null ? this.array() : this.clear().attr("d", typeof n == "string" ? n : this._array = new ye(n));
  }
  size(n, t) {
    const e = Pe(this, n, t);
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
ln.prototype.MorphArray = ye;
Y({ Container: { path: ot(function(n) {
  return this.put(new ln()).plot(n || new ye());
}) } });
V(ln, "Path");
var Al = /* @__PURE__ */ cn({
  array: () => Xp,
  clear: () => Vp,
  move: () => Zp,
  plot: () => Kp,
  size: () => Jp
});
function Xp() {
  return this._array || (this._array = new ge(this.attr("points")));
}
function Vp() {
  return delete this._array, this;
}
function Zp(n, t) {
  return this.attr("points", this.array().move(n, t));
}
function Kp(n) {
  return n == null ? this.array() : this.clear().attr("points", typeof n == "string" ? n : this._array = new ge(n));
}
function Jp(n, t) {
  const e = Pe(this, n, t);
  return this.attr("points", this.array().size(e.width, e.height));
}
var hn = class extends Dt {
  constructor(n, t = n) {
    super(it("polygon", n), t);
  }
};
Y({ Container: { polygon: ot(function(n) {
  return this.put(new hn()).plot(n || new ge());
}) } });
U(hn, cr);
U(hn, Al);
V(hn, "Polygon");
var dn = class extends Dt {
  constructor(n, t = n) {
    super(it("polyline", n), t);
  }
};
Y({ Container: { polyline: ot(function(n) {
  return this.put(new dn()).plot(n || new ge());
}) } });
U(dn, cr);
U(dn, Al);
V(dn, "Polyline");
var ro = class extends Dt {
  constructor(n, t = n) {
    super(it("rect", n), t);
  }
};
U(ro, {
  rx: rr,
  ry: ar
});
Y({ Container: { rect: ot(function(n, t) {
  return this.put(new ro()).size(n, t);
}) } });
V(ro, "Rect");
var Ei = class {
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
const K = {
  nextDraw: null,
  frames: new Ei(),
  timeouts: new Ei(),
  immediates: new Ei(),
  timer: () => X.window.performance || X.window.Date,
  frame(n) {
    const t = K.frames.push({ run: n });
    return K.nextDraw === null && (K.nextDraw = X.window.requestAnimationFrame(K._draw)), t;
  },
  timeout(n, t) {
    t = t || 0;
    const e = K.timer().now() + t, o = K.timeouts.push({
      run: n,
      time: e
    });
    return K.nextDraw === null && (K.nextDraw = X.window.requestAnimationFrame(K._draw)), o;
  },
  immediate(n) {
    const t = K.immediates.push(n);
    return K.nextDraw === null && (K.nextDraw = X.window.requestAnimationFrame(K._draw)), t;
  },
  cancelFrame(n) {
    n != null && K.frames.remove(n);
  },
  clearTimeout(n) {
    n != null && K.timeouts.remove(n);
  },
  cancelImmediate(n) {
    n != null && K.immediates.remove(n);
  },
  _draw(n) {
    try {
      let t = null;
      const e = K.timeouts.last();
      for (; (t = K.timeouts.shift()) && (n >= t.time ? t.run() : K.timeouts.push(t), t !== e); )
        ;
      let o = null;
      const i = K.frames.last();
      for (; o !== i && (o = K.frames.shift()); ) o.run(n);
      let s = null;
      for (; s = K.immediates.shift(); ) s();
    } finally {
      const t = K.timeouts.first() || K.frames.first() || K.immediates.first();
      K.nextDraw = t ? X.window.requestAnimationFrame(K._draw) : null;
    }
  }
}, Qp = function(n) {
  const t = n.start, e = n.runner.duration();
  return {
    start: t,
    duration: e,
    end: t + e,
    runner: n.runner
  };
}, tm = function() {
  const n = X.window;
  return (n.performance || n.Date).now();
};
var kl = class extends oo {
  constructor(n = tm) {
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
    if (n == null) return this._runners.map(Qp);
    let o = 0;
    const i = this.getEndTime();
    if (t = t || 0, e == null || e === "last" || e === "after") o = i;
    else if (e === "absolute" || e === "start")
      o = t, t = 0;
    else if (e === "now") o = this._time;
    else if (e === "relative") {
      const a = this.getRunnerInfoById(n.id);
      a && (o = a.start + t, t = 0);
    } else if (e === "with-last") {
      const a = this.getLastRunnerInfo();
      o = a ? a.start : this._time;
    } else throw new Error('Invalid value for the "when" parameter');
    n.unschedule(), n.timeline(this), n._retired = !1;
    const s = n.persist(), r = {
      persist: s === null ? this._persist : s,
      start: o + t,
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
    return K.cancelFrame(this._nextFrame), this._nextFrame = null, n ? this._stepImmediate() : this._paused ? this : (this._nextFrame = K.frame(this._step), this);
  }
  _stepFn(n = !1) {
    const t = this._generation, e = this._timeSource();
    let o = e - this._lastSourceTime;
    n && (o = 0);
    const i = this._speed * o + (this._time - this._lastStepTime);
    this._lastSourceTime = e, n || (this._time += i, this._time = this._time < 0 ? 0 : this._time), this._lastStepTime = this._time, this.fire("time", this._time);
    const s = this._runners.slice();
    for (let a = s.length; a--; ) {
      const c = s[a];
      if (c.runner._runnerInfo !== c) continue;
      const l = c.runner;
      this._time - c.start < 0 && l.reset(!0);
    }
    let r = !1;
    for (const a of this._runners.slice()) {
      if (a.runner._runnerInfo !== a) continue;
      const c = a.runner;
      let l = i;
      const d = this._time - a.start;
      if (d < 0) {
        r = !0;
        continue;
      } else if (d === 0) {
        c.reset(), r = !0;
        continue;
      } else d < l && (l = d);
      if (!c.active()) continue;
      const h = (this._finishing && c._isDeclarative ? c.finish() : c.step(l)).done;
      c._runnerInfo === a && (h ? a.persist !== !0 && c.duration() - c.time() + this._time + a.persist <= this._time && c.unschedule() : r = !0);
    }
    return t !== this._generation ? this : (r || (r = this._runners.some(({ start: a, runner: c }) => a >= this._time || c.active() && !c.done)), r && !(this._speed < 0 && this._time === 0) || this._runnerIds.length && this._speed < 0 && this._time > 0 ? this._continue() : (this.pause(), this.fire("finished")), this);
  }
  terminate() {
    K.cancelFrame(this._nextFrame), this._generation = (this._generation || 0) + 1, this._startTime = 0, this._speed = 1, this._persist = 0;
    for (const { runner: n } of this._runners || [])
      n._retired = !0, n._runnerInfo = null;
    this._nextFrame = null, this._paused = !0, this._finishing = !1, this._runners = [], this._runnerIds = [], this._lastRunnerId = -1, this._time = 0, this._lastSourceTime = 0, this._lastStepTime = 0, this._step = this._stepFn.bind(this, !1), this._stepImmediate = this._stepFn.bind(this, !0);
  }
};
Y({ Element: { timeline: function(n) {
  return n == null ? (this._timeline = this._timeline || new kl(), this._timeline) : (this._timeline = n, this);
} } });
var ae = class Co extends oo {
  constructor(t) {
    super(), this.id = Co.id++, t = t ?? Sn.duration, t = typeof t == "function" ? new Io(t) : t, this._element = null, this._timeline = null, this._runnerInfo = null, this.done = !1, this._queue = [], this._duration = typeof t == "number" && t, this._isDeclarative = t instanceof Io, this._stepper = this._isDeclarative ? t : new rs(), this._history = {}, this.enabled = !0, this._time = 0, this._lastTime = 0, this._reseted = !0, this.transforms = new j(), this._isAbsoluteTransform = !1, this._hasTransform = !1, this._transformInitialised = !1, this._transformActive = !1, this._retired = !1, this._reverse = !1, this._swing = !1, this._wait = 0, this._times = 1, this._persist = this._isDeclarative ? !0 : null;
  }
  static sanitise(t, e, o) {
    let i = 1, s = !1, r = 0;
    return t = t ?? Sn.duration, e = e ?? Sn.delay, o = o || "last", typeof t == "object" && !(t instanceof lr) && (e = t.delay ?? e, o = t.when ?? o, s = t.swing || s, i = t.times ?? i, r = t.wait ?? r, t = t.duration ?? Sn.duration), {
      duration: t,
      delay: e,
      swing: s,
      times: i,
      wait: r,
      when: o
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
  animate(t, e, o) {
    const i = Co.sanitise(t, e, o), s = new Co(i.duration);
    return this._timeline && s.timeline(this._timeline), this._element && s.element(this._element), s.loop(i).schedule(i.delay, i.when);
  }
  clearTransform() {
    return this.transforms = new j(), this;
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
    return this._stepper = new rs(t), this;
  }
  element(t) {
    return t == null ? this._element : (this._element = t, t._prepareRunner(), this);
  }
  finish() {
    if (!this._isDeclarative) return this.time(this.duration());
    const t = this._time;
    return this.step(1 / 0), this._time = t, this;
  }
  loop(t, e, o) {
    return typeof t == "object" && (e = t.swing, o = t.wait, t = t.times), this._times = t || 1 / 0, this._swing = e || !1, this._wait = o || 0, this._times === !0 && (this._times = 1 / 0), this;
  }
  loops(t) {
    const e = this._duration + this._wait;
    if (t == null) {
      const r = Math.floor(this._time / e), a = (this._time - r * e) / this._duration;
      return Math.min(r + a, this._times);
    }
    const o = Math.floor(t), i = t % 1, s = e * o + this._duration * i;
    return this.time(s);
  }
  persist(t) {
    return t == null ? this._persist : (this._persist = t, this);
  }
  position(t) {
    const e = this._time, o = this._duration, i = this._wait, s = this._times, r = this._swing, a = this._reverse;
    let c;
    if (t == null) {
      const h = function(f) {
        const p = r * Math.floor(f % (2 * (i + o)) / (i + o)), m = p && !a || !p && a, g = Math.pow(-1, m) * (f % (i + o)) / o + m;
        return Math.max(Math.min(g, 1), 0);
      }, u = s * (i + o) - i;
      return c = e <= 0 ? Math.round(h(1e-5)) : e < u ? h(e) : Math.round(h(u - 1e-5)), c;
    }
    const l = Math.floor(this.loops()), d = r && l % 2 === 0;
    return c = l + (d && !a || a && d ? t : 1 - t), this.loops(c);
  }
  progress(t) {
    return t == null ? Math.min(1, this._time / this.duration()) : this.time(t * this.duration());
  }
  queue(t, e, o, i) {
    return this._isDeclarative && (this.done = !1), this._queue.push({
      initialiser: t || ia,
      runner: e || ia,
      retarget: o,
      isTransform: i,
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
  schedule(t, e, o) {
    if (t instanceof kl || (o = e, e = t, t = this.timeline()), !t) throw Error("Runner cannot be scheduled without timeline");
    return t.schedule(this, e, o), this;
  }
  step(t) {
    if (!this.enabled) return this;
    const e = this.done;
    t = t ?? 16, this._time += t;
    const o = this.position(), i = this._lastPosition !== o && this._time >= 0;
    this._lastPosition = o;
    const s = this.duration(), r = this._lastTime <= 0 && this._time > 0;
    this._lastTime = this._time, r && this.fire("start", this);
    const a = this._isDeclarative;
    this.done = !a && this._time >= s, this._reseted = !1;
    const c = this._hasTransform && (this._time > 0 || o !== 0);
    this._transformActive = c;
    let l = !1;
    return (i || a) && (this._initialise(i), this.transforms = new j(), l = this._run(a ? t : o), this._transformActive = c, this.fire("step", this)), this.done = this.done || l && a, this.done && !e && this.fire("finished", this), this;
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
      for (let e = 0, o = this._queue.length; e < o; ++e) {
        const i = this._queue[e], s = this._isDeclarative || !i.initialised && t;
        t = !i.finished, s && t && (i.initialiser.call(this), i.initialised = !0);
      }
  }
  _rememberMorpher(t, e) {
    if (this._history[t] = {
      morpher: e,
      caller: this._queue[this._queue.length - 1]
    }, this._isDeclarative) {
      const o = this.timeline();
      o && o.play();
    }
  }
  _run(t) {
    let e = !0;
    for (let o = 0, i = this._queue.length; o < i; ++o) {
      const s = this._queue[o];
      if (this._isDeclarative && s.finished && !s.isTransform) continue;
      const r = s.runner.call(this, t);
      s.finished = s.finished || r === !0, e = e && s.finished;
    }
    return e;
  }
  _tryRetarget(t, e, o) {
    if (this._history[t]) {
      if (!this._history[t].caller.initialised) {
        const s = this._queue.indexOf(this._history[t].caller);
        return this._queue.splice(s, 1), !1;
      }
      this._history[t].caller.retarget ? this._history[t].caller.retarget.call(this, e, o) : this._history[t].morpher.to(e), this._history[t].caller.finished = !1, this._isDeclarative && (this.done = !1);
      const i = this.timeline();
      return i && i.play(), !0;
    }
    return !1;
  }
};
ae.id = 0;
var ds = class {
  constructor(n = new j(), t = -1, e = !0, o = !1) {
    this.transforms = n, this.id = t, this.done = e, this._isAbsoluteTransform = o, this._transformActive = !0, this._retired = !0;
  }
};
U([ae, ds], { mergeWith(n) {
  return new ds(this._isAbsoluteTransform ? this.transforms : n.transforms.lmultiply(this.transforms), n.id, !0, n._isAbsoluteTransform || this._isAbsoluteTransform);
} });
const Cl = (n, t) => n.lmultiplyO(t), El = (n) => n.transforms, em = (n) => n._transformActive;
function Ml(n) {
  const t = n.filter(em);
  let e = 0;
  for (let o = 0; o < t.length; ++o) t[o]._isAbsoluteTransform && (e = o);
  return t.slice(e);
}
function nm() {
  const n = Ml(this._transformationRunners.runners).map(El).reduce(Cl, new j());
  this.transform(n), this._transformationRunners.merge(), this._transformationRunners.length() === 1 && (this._frameId = null);
}
var om = class {
  constructor() {
    this.runners = [];
  }
  add(n) {
    var t;
    if (!(0, Me.default)(t = this.runners).call(t, n))
      return this.runners.push(n), this;
  }
  edit(n, t) {
    const e = this.runners.findIndex((o) => o.id === n);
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
        const o = e.mergeWith(n);
        this.edit(n.id, o), n = o, --t;
      } else n = e;
    }
    return this;
  }
  remove(n) {
    const t = this.runners.findIndex((e) => e.id === n);
    return t >= 0 && this.runners.splice(t, 1), this;
  }
};
Y({ Element: {
  animate(n, t, e) {
    const o = ae.sanitise(n, t, e), i = this.timeline();
    return new ae(o.duration).loop(o).element(this).timeline(i.play()).schedule(o.delay, o.when);
  },
  delay(n, t) {
    return this.animate(0, n, t);
  },
  _currentTransform(n) {
    const t = this._transformationRunners.runners, e = t.indexOf(n);
    return Ml(t.slice(0, e + 1)).map(El).reduce(Cl, new j());
  },
  _addRunner(n) {
    this._transformationRunners.length() === 1 && this._transformationRunners.runners[0].id === -1 && (this._transformationRunners.runners[0].transforms = new j(this)), this._transformationRunners.add(n), K.cancelImmediate(this._frameId), this._frameId = K.immediate(nm.bind(this));
  },
  _prepareRunner() {
    this._frameId == null && (this._transformationRunners = new om().add(new ds(new j(this))));
  }
} });
const im = (n, t) => n.filter((e) => !(0, Me.default)(t).call(t, e));
U(ae, {
  attr(n, t) {
    return this.styleAttr("attr", n, t);
  },
  css(n, t) {
    return this.styleAttr("css", n, t);
  },
  styleAttr(n, t, e) {
    if (typeof t == "string") return this.styleAttr(n, { [t]: e });
    const o = t, i = this._history[n];
    if (i && !i.caller.initialised && i.caller.retarget)
      return i.caller.retarget.call(this, o), this;
    if (this._tryRetarget(n, o)) return this;
    let s = new he(this._stepper).to(o), r = Object.keys(o);
    return this.queue(function() {
      s = s.from(this.element()[n](r));
    }, function(a) {
      return this.element()[n](s.at(a).valueOf()), s.done();
    }, function(a) {
      const c = im(Object.keys(a), r);
      if (c.length && s.from() != null) {
        const d = this.element()[n](c), h = new Fn(s.from()).valueOf();
        Object.assign(h, d), s.from(h);
      }
      const l = new Fn(s.to()).valueOf();
      Object.assign(l, a), s.to(l), r = Object.keys(l);
    }), this._rememberMorpher(n, s), this;
  },
  zoom(n, t) {
    if (this._tryRetarget("zoom", n, t)) return this;
    let e = new he(this._stepper).to(new Z(n));
    return this.queue(function() {
      e = e.from(this.element().zoom());
    }, function(o) {
      return this.element().zoom(e.at(o), t), e.done();
    }, function(o, i) {
      t = i, e.to(o);
    }), this._rememberMorpher("zoom", e), this;
  },
  /**
  ** absolute transformations
  **/
  transform(n, t, e) {
    if (t = n.relative || t, this._hasTransform = !0, this._isAbsoluteTransform = this._isAbsoluteTransform || !t, this._isDeclarative && !t && this._tryRetarget("transform", n)) return this;
    const o = j.isMatrixLike(n);
    e = n.affine != null ? n.affine : e ?? !o;
    const i = new he(this._stepper).type(e ? En : j), s = e ? new he(this._stepper).type(j) : i;
    let r, a, c, l, d;
    function h() {
      a = a || this.element(), r = r || ts(n, a), d = new j(t ? void 0 : a), a._addRunner(this);
    }
    function u(p) {
      t || this.clearTransform();
      const { x: m, y: g } = new lt(r).transform(a._currentTransform(this)), y = {
        ...n,
        origin: [m, g]
      };
      y.relative === !0 && delete y.relative;
      let b = new j(y), _ = this._isDeclarative && c ? c : d, A = i;
      if (e) {
        const v = b.decompose(m, g), x = _.decompose(m, g);
        if (!new En(v).toArray().concat(new En(x).toArray()).every(Number.isFinite)) A = s;
        else {
          b = v, _ = x;
          const S = b.rotate, k = _.rotate, C = [
            S - 360,
            S,
            S + 360
          ], M = C.map((R) => Math.abs(R - k)), O = Math.min(...M), I = M.indexOf(O);
          b.rotate = C[I];
        }
      }
      t && A === i && (o || (b.rotate = n.rotate || 0), this._isDeclarative && l && (_.rotate = l)), A.from(_), A.to(b);
      const w = A.at(p);
      return l = w.rotate, c = new j(w), this.addTransform(c), a._addRunner(this), A.done();
    }
    function f(p) {
      r = ts(p, a), n = { ...p };
    }
    return this.queue(h, u, f, !0), this._isDeclarative && this._rememberMorpher("transform", i), this;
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
    if (t = new Z(t), this._tryRetarget(n, t)) return this;
    const e = new he(this._stepper).to(t);
    let o = null;
    return this.queue(function() {
      o = this.element()[n](), e.from(o), e.to(o + t);
    }, function(i) {
      return this.element()[n](e.at(i)), e.done();
    }, function(i) {
      e.to(o + new Z(i));
    }), this._rememberMorpher(n, e), this;
  },
  _queueObject(n, t) {
    if (this._tryRetarget(n, t)) return this;
    const e = new he(this._stepper).to(t);
    return this.queue(function() {
      e.from(this.element()[n]());
    }, function(o) {
      return this.element()[n](e.at(o)), e.done();
    }), this._rememberMorpher(n, e), this;
  },
  _queueNumber(n, t) {
    return this._queueObject(n, new Z(t));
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
    const e = Pe(this._element, n, t);
    return this.width(e.width).height(e.height);
  },
  width(n) {
    return this._queueNumber("width", n);
  },
  height(n) {
    return this._queueNumber("height", n);
  },
  plot(n, t, e, o) {
    if (arguments.length === 4) return this.plot([
      n,
      t,
      e,
      o
    ]);
    if (this._tryRetarget("plot", n)) return this;
    const i = new he(this._stepper).type(this._element.MorphArray).to(n);
    return this.queue(function() {
      i.from(this._element.array());
    }, function(s) {
      return this._element.plot(i.at(s)), i.done();
    }), this._rememberMorpher("plot", i), this;
  },
  leading(n) {
    return this._queueNumber("leading", n);
  },
  viewbox(n, t, e, o) {
    return this._queueObject("viewbox", new gt(n, t, e, o));
  },
  update(n) {
    return typeof n != "object" ? this.update({
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }) : (n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", n.offset), this);
  }
});
U(ae, {
  rx: rr,
  ry: ar,
  from: vl,
  to: xl
});
V(ae, "Runner");
var oi = class extends Ut {
  constructor(n, t = n) {
    super(it("svg", n), t), this.namespace();
  }
  defs() {
    return this.isRoot() ? kt(this.node.querySelector("defs")) || this.put(new sr()) : this.root().defs();
  }
  isRoot() {
    return !this.node.parentNode || !(this.node.parentNode instanceof X.window.SVGElement) && this.node.parentNode.nodeName !== "#document-fragment";
  }
  namespace() {
    return this.isRoot() ? this.attr({
      xmlns: Js,
      version: "1.1"
    }).attr("xmlns:xlink", eo, Si) : this.root().namespace();
  }
  removeNamespace() {
    return this.attr({
      xmlns: null,
      version: null
    }).attr("xmlns:xlink", null, Si).attr("xmlns:svgjs", null, Si);
  }
  root() {
    return this.isRoot() ? this : super.root();
  }
};
Y({ Container: { nested: ot(function() {
  return this.put(new oi());
}) } });
V(oi, "Svg", !0);
var dr = class extends Ut {
  constructor(n, t = n) {
    super(it("symbol", n), t);
  }
};
Y({ Container: { symbol: ot(function() {
  return this.put(new dr());
}) } });
V(dr, "Symbol");
var Tl = /* @__PURE__ */ cn({
  amove: () => mm,
  ax: () => fm,
  ay: () => pm,
  build: () => gm,
  center: () => um,
  cx: () => hm,
  cy: () => dm,
  length: () => rm,
  move: () => lm,
  plain: () => sm,
  x: () => am,
  y: () => cm
});
function sm(n) {
  return this._build === !1 && this.clear(), this.node.appendChild(X.document.createTextNode(n)), this;
}
function rm() {
  return this.node.getComputedTextLength();
}
function am(n, t = this.bbox()) {
  return n == null ? t.x : this.attr("x", this.attr("x") + n - t.x);
}
function cm(n, t = this.bbox()) {
  return n == null ? t.y : this.attr("y", this.attr("y") + n - t.y);
}
function lm(n, t, e = this.bbox()) {
  return this.x(n, e).y(t, e);
}
function hm(n, t = this.bbox()) {
  return n == null ? t.cx : this.attr("x", this.attr("x") + n - t.cx);
}
function dm(n, t = this.bbox()) {
  return n == null ? t.cy : this.attr("y", this.attr("y") + n - t.cy);
}
function um(n, t, e = this.bbox()) {
  return this.cx(n, e).cy(t, e);
}
function fm(n) {
  return this.attr("x", n);
}
function pm(n) {
  return this.attr("y", n);
}
function mm(n, t) {
  return this.ax(n).ay(t);
}
function gm(n) {
  return this._build = !!n, this;
}
var Xt = class extends Dt {
  constructor(n, t = n) {
    super(it("text", n), t), this.dom.leading = this.dom.leading ?? new Z(1.3), this._rebuild = !0, this._build = !1;
  }
  leading(n) {
    return n == null ? this.dom.leading : (this.dom.leading = new Z(n), this.rebuild());
  }
  rebuild(n) {
    if (typeof n == "boolean" && (this._rebuild = n), this._rebuild) {
      const t = this;
      let e = 0;
      const o = this.dom.leading;
      this.each(function(i) {
        if (es(this.node)) return;
        const s = X.window.getComputedStyle(this.node).getPropertyValue("font-size"), r = o * new Z(s);
        this.dom.newLined && (this.attr("x", t.attr("x")), this.text() === `
` ? e += r : (this.attr("dy", i ? r + e : 0), e = 0));
      }), this.fire("rebuild");
    }
    return this;
  }
  setData(n) {
    return this.dom = n, this.dom.leading = new Z(n.leading || 1.3), this;
  }
  writeDataToDom() {
    return super.writeDataToDom({ leading: 1.3 });
  }
  text(n) {
    if (n === void 0) {
      const t = this.node.childNodes;
      let e = 0;
      n = "";
      for (let o = 0, i = t.length; o < i; ++o) {
        if (t[o].nodeName === "textPath" || es(t[o])) {
          o === 0 && (e = o + 1);
          continue;
        }
        o !== e && t[o].nodeType !== 3 && kt(t[o]).dom.newLined === !0 && (n += `
`), n += t[o].textContent;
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
U(Xt, Tl);
Y({ Container: {
  text: ot(function(n = "") {
    return this.put(new Xt()).text(n);
  }),
  plain: ot(function(n = "") {
    return this.put(new Xt()).plain(n);
  })
} });
V(Xt, "Text");
var ii = class extends Dt {
  constructor(n, t = n) {
    super(it("tspan", n), t), this._build = !1;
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
    if (!(n instanceof Xt)) return this;
    const t = n.index(this), e = X.window.getComputedStyle(this.node).getPropertyValue("font-size"), o = n.dom.leading * new Z(e);
    return this.dy(t ? o : 0).attr("x", n.x());
  }
  text(n) {
    return n == null ? this.node.textContent + (this.dom.newLined ? `
` : "") : (typeof n == "function" ? (this.clear().build(!0), n.call(this, this), this.build(!1)) : this.plain(n), this);
  }
};
U(ii, Tl);
Y({
  Tspan: { tspan: ot(function(n = "") {
    const t = new ii();
    return this._build || this.clear(), this.put(t).text(n);
  }) },
  Text: { newLine: function(n = "") {
    return this.tspan(n).newLine();
  } }
});
V(ii, "Tspan");
var si = class extends Dt {
  constructor(n, t = n) {
    super(it("circle", n), t);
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
    return this.radius(new Z(n).divide(2));
  }
};
U(si, {
  x: fl,
  y: pl,
  cx: ml,
  cy: gl,
  width: yl,
  height: bl
});
Y({ Container: { circle: ot(function(n = 0) {
  return this.put(new si()).size(n).move(0, 0);
}) } });
V(si, "Circle");
var us = class extends Ut {
  constructor(n, t = n) {
    super(it("clipPath", n), t);
  }
  remove() {
    return this.targets().forEach(function(n) {
      n.unclip();
    }), super.remove();
  }
  targets() {
    return no(this.node, "clip-path");
  }
};
Y({
  Container: { clip: ot(function() {
    return this.defs().put(new us());
  }) },
  Element: {
    clipper() {
      return this.reference("clip-path");
    },
    clipWith(n) {
      const t = n instanceof us ? n : this.parent().clip().add(n);
      return this.attr("clip-path", "url(#" + t.id() + ")");
    },
    unclip() {
      return this.attr("clip-path", null);
    }
  }
});
V(us, "ClipPath");
var Nl = class extends Tt {
  constructor(n, t = n) {
    super(it("foreignObject", n), t);
  }
};
Y({ Container: { foreignObject: ot(function(n, t) {
  return this.put(new Nl()).size(n, t);
}) } });
V(Nl, "ForeignObject");
var Ol = /* @__PURE__ */ cn({
  dmove: () => ym,
  dx: () => bm,
  dy: () => wm,
  height: () => vm,
  move: () => xm,
  size: () => _m,
  width: () => Sm,
  x: () => Am,
  y: () => km
});
function ym(n, t) {
  return this.children().forEach((e) => {
    let o;
    try {
      o = e.node instanceof Qs().SVGSVGElement ? new gt(e.attr([
        "x",
        "y",
        "width",
        "height"
      ])) : e.bbox();
    } catch {
      return;
    }
    const i = new j(e), s = i.translate(n, t).transform(i.inverse()), r = new lt(o.x, o.y).transform(s);
    e.dmove(r.x - o.x, r.y - o.y);
  }), this;
}
function bm(n) {
  return this.dmove(n, 0);
}
function wm(n) {
  return this.dmove(0, n);
}
function vm(n, t = this.bbox()) {
  return n == null ? t.height : this.size(t.width, n, t);
}
function xm(n = 0, t = 0, e = this.bbox()) {
  const o = n - e.x, i = t - e.y;
  return this.dmove(o, i);
}
function _m(n, t, e = this.bbox()) {
  const o = Pe(this, n, t, e), i = o.width / e.width, s = o.height / e.height;
  return this.children().forEach((r) => {
    const a = new lt(e).transform(new j(r).inverse());
    r.scale(i, s, a.x, a.y);
  }), this;
}
function Sm(n, t = this.bbox()) {
  return n == null ? t.width : this.size(n, t.height, t);
}
function Am(n, t = this.bbox()) {
  return n == null ? t.x : this.move(n, t.y, t);
}
function km(n, t = this.bbox()) {
  return n == null ? t.y : this.move(t.x, n, t);
}
var un = class extends Ut {
  constructor(n, t = n) {
    super(it("g", n), t);
  }
};
U(un, Ol);
Y({ Container: { group: ot(function() {
  return this.put(new un());
}) } });
V(un, "G");
var Po = class extends Ut {
  constructor(n, t = n) {
    super(it("a", n), t);
  }
  target(n) {
    return this.attr("target", n);
  }
  to(n) {
    return this.attr("href", n, eo);
  }
};
U(Po, Ol);
Y({
  Container: { link: ot(function(n) {
    return this.put(new Po()).to(n);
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
      return t || (t = new Po(), this.wrap(t)), typeof n == "function" ? n.call(t, t) : t.to(n), this;
    },
    linker() {
      const n = this.parent();
      return n && n.node.nodeName.toLowerCase() === "a" ? n : null;
    }
  }
});
V(Po, "A");
var fs = class extends Ut {
  constructor(n, t = n) {
    super(it("mask", n), t);
  }
  remove() {
    return this.targets().forEach(function(n) {
      n.unmask();
    }), super.remove();
  }
  targets() {
    return no(this.node, "mask");
  }
};
Y({
  Container: { mask: ot(function() {
    return this.defs().put(new fs());
  }) },
  Element: {
    masker() {
      return this.reference("mask");
    },
    maskWith(n) {
      const t = n instanceof fs ? n : this.parent().mask().add(n);
      return this.attr("mask", "url(#" + t.id() + ")");
    },
    unmask() {
      return this.attr("mask", null);
    }
  }
});
V(fs, "Mask");
var Rl = class extends Tt {
  constructor(n, t = n) {
    super(it("stop", n), t);
  }
  update(n) {
    return (typeof n == "number" || n instanceof Z) && (n = {
      offset: arguments[0],
      color: arguments[1],
      opacity: arguments[2]
    }), n.opacity != null && this.attr("stop-opacity", n.opacity), n.color != null && this.attr("stop-color", n.color), n.offset != null && this.attr("offset", new Z(n.offset)), this;
  }
};
Y({ Gradient: { stop: function(n, t, e) {
  return this.put(new Rl()).update(n, t, e);
} } });
V(Rl, "Stop");
function Cm(n, t) {
  if (!n) return "";
  if (!t) return n;
  let e = n + "{";
  for (const o in t) e += el(o) + ":" + t[o] + ";";
  return e += "}", e;
}
var ps = class extends Tt {
  constructor(n, t = n) {
    super(it("style", n), t);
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
    return this.addText(Cm(n, t));
  }
};
Y("Dom", {
  style(n, t) {
    return this.put(new ps()).rule(n, t);
  },
  fontface(n, t, e) {
    return this.put(new ps()).font(n, t, e);
  }
});
V(ps, "Style");
var ur = class extends Xt {
  constructor(n, t = n) {
    super(it("textPath", n), t);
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
Y({
  Container: { textPath: ot(function(n, t) {
    return n instanceof Xt || (n = this.text(n)), n.path(t);
  }) },
  Text: {
    path: ot(function(n, t = !0) {
      const e = new ur();
      n instanceof ln || (n = this.defs().path(n)), e.attr("href", "#" + n, eo);
      let o;
      if (t) for (; o = this.node.firstChild; ) e.node.appendChild(o);
      return this.put(e);
    }),
    textPath() {
      return this.findOne("textPath");
    }
  },
  Path: {
    text: ot(function(n) {
      return n instanceof Xt || (n = new Xt().addTo(this.parent()).text(n)), n.path(this);
    }),
    targets() {
      return no(this.node, "href", "textPath");
    }
  }
});
ur.prototype.MorphArray = ye;
V(ur, "TextPath");
var Il = class extends Dt {
  constructor(n, t = n) {
    super(it("use", n), t);
  }
  use(n, t) {
    return this.attr("href", (t || "") + "#" + n, eo);
  }
};
Y({ Container: { use: ot(function(n, t) {
  return this.put(new Il()).use(n, t);
}) } });
V(Il, "Use");
const ri = St;
U([
  oi,
  dr,
  ni,
  Gn,
  Ro
], Mt("viewbox"));
U([
  en,
  dn,
  hn,
  ln
], Mt("marker"));
U(Xt, Mt("Text"));
U(ln, Mt("Path"));
U(sr, Mt("Defs"));
U([Xt, ii], Mt("Tspan"));
U([
  ro,
  io,
  so,
  ae
], Mt("radius"));
U(oo, Mt("EventTarget"));
U(tn, Mt("Dom"));
U(Tt, Mt("Element"));
U(Dt, Mt("Shape"));
U([Ut, wl], Mt("Container"));
U(so, Mt("Gradient"));
U(ae, Mt("Runner"));
re.extend(Mu());
Wp([
  Z,
  Jt,
  gt,
  j,
  Qe,
  ge,
  ye,
  lt
]);
qp();
var ra = (n) => (n.changedTouches && (n = n.changedTouches[0]), {
  x: n.clientX,
  y: n.clientY
}), Em = class {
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
    n.preventDefault(), n.stopPropagation(), this.init(!1), this.box = this.el.bbox(), this.lastClick = this.el.point(ra(n));
    const e = (t ? "mousemove" : "touchmove") + ".drag", o = (t ? "mouseup" : "touchend") + ".drag";
    It(window, e, this.drag, this, { passive: !1 }), It(window, o, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
      event: n,
      handler: this,
      box: this.box
    });
  }
  drag(n) {
    const { box: t, lastClick: e } = this, o = this.el.point(ra(n)), i = o.x - e.x, s = o.y - e.y;
    if (!i && !s) return t;
    const r = t.x + i, a = t.y + s;
    this.box = new gt(r, a, t.w, t.h), this.lastClick = o, !this.el.dispatch("dragmove", {
      event: n,
      handler: this,
      box: this.box,
      dx: i,
      dy: s
    }).defaultPrevented && this.move(r, a);
  }
  move(n, t) {
    this.el.type === "svg" ? un.prototype.move.call(this.el, n, t) : this.el.move(n, t);
  }
  endDrag(n) {
    this.drag(n), this.el.fire("dragend", {
      event: n,
      handler: this,
      box: this.box
    }), ft(window, "mousemove.drag"), ft(window, "touchmove.drag"), ft(window, "mouseup.drag"), ft(window, "touchend.drag"), this.init(!0);
  }
};
U(Tt, { draggable(n = !0) {
  return (this.remember("_draggable") || new Em(this)).init(n), this;
} });
var pn = (n) => n.touches || [{
  clientX: n.clientX,
  clientY: n.clientY
}];
U(oi, { panZoom(n) {
  if (this.off(".panZoom"), n === !1) return this;
  n = n ?? {};
  const t = n.zoomFactor ?? 2, e = n.zoomMin ?? Number.MIN_VALUE, o = n.zoomMax ?? Number.MAX_VALUE, i = n.wheelZoom ?? !0, s = n.pinchZoom ?? !0, r = n.panning ?? !0, a = n.panButton ?? 0, c = n.oneFingerPan ?? !1, l = n.margins ?? !1, d = n.wheelZoomDeltaModeLinePixels ?? 17, h = n.wheelZoomDeltaModeScreenPixels ?? 53;
  let u, f, p = !1;
  const m = this.viewbox(), g = (S) => {
    if (!l) return S;
    const { top: k, left: C, bottom: M, right: O } = l, { width: I, height: R } = this.attr(["width", "height"]), E = this.node.preserveAspectRatio.baseVal;
    let T = 0, P = 0, N = 0, D = 0;
    if (E.align !== E.SVG_PRESERVEASPECTRATIO_NONE) {
      const z = I / R, Q = m.width / m.height;
      if (Q !== z) {
        const yt = E.meetOrSlice !== E.SVG_MEETORSLICE_SLICE, dt = z > Q ? "width" : "height", tt = dt === "width", At = yt && tt || !yt && !tt, _t = At ? z / Q : Q / z, nt = S[dt] - S[dt] * _t;
        At ? E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? (T = nt / 2, P = -nt / 2) : E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMAX ? P = -nt : (E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (T = nt) : E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (N = nt / 2, D = -nt / 2) : E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? D = -nt : (E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMAX || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMAX || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (N = nt);
      }
    }
    const G = m.width + m.x - C - T, H = m.x + O - S.width - P, F = m.height + m.y - k - N, B = m.y + M - S.height - D;
    return S.x = Math.min(G, Math.max(H, S.x)), S.y = Math.min(F, Math.max(B, S.y)), S;
  }, y = function(S) {
    S.preventDefault();
    let k;
    switch (S.deltaMode) {
      case 1:
        k = S.deltaY * d;
        break;
      case 2:
        k = S.deltaY * h;
        break;
      default:
        k = S.deltaY;
    }
    let C = Math.pow(1 + t, -1 * k / 100) * this.zoom();
    const M = this.point(S.clientX, S.clientY);
    if (C > o && (C = o), C < e && (C = e), this.dispatch("zoom", {
      level: C,
      focus: M
    }).defaultPrevented) return this;
    if (this.zoom(C, M), l) {
      const O = g(this.viewbox());
      this.viewbox(O);
    }
    this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: M
    });
  }, b = function(S) {
    if (f = pn(S), f.length < 2) {
      r && c && w.call(this, S);
      return;
    }
    r && c && v.call(this, S), S.preventDefault(), !this.dispatch("pinchZoomStart", { event: S }).defaultPrevented && (this.off("touchstart.panZoom", b), p = !0, It(document, "touchmove.panZoom", A, this, { passive: !1 }), It(document, "touchend.panZoom", _, this, { passive: !1 }));
  }, _ = function(S) {
    S.preventDefault();
    const k = pn(S);
    k.length > 1 || (p = !1, this.dispatch("pinchZoomEnd", { event: S }), ft(document, "touchmove.panZoom", A), ft(document, "touchend.panZoom", _), this.on("touchstart.panZoom", b), k.length && r && c && w.call(this, S));
  }, A = function(S) {
    S.preventDefault();
    const k = pn(S), C = this.zoom();
    let M = Math.sqrt(Math.pow(f[0].clientX - f[1].clientX, 2) + Math.pow(f[0].clientY - f[1].clientY, 2)) / Math.sqrt(Math.pow(k[0].clientX - k[1].clientX, 2) + Math.pow(k[0].clientY - k[1].clientY, 2));
    (C < e && M > 1 || C > o && M < 1) && (M = 1);
    const O = {
      x: k[0].clientX + 0.5 * (k[1].clientX - k[0].clientX),
      y: k[0].clientY + 0.5 * (k[1].clientY - k[0].clientY)
    }, I = {
      x: f[0].clientX + 0.5 * (f[1].clientX - f[0].clientX),
      y: f[0].clientY + 0.5 * (f[1].clientY - f[0].clientY)
    }, R = this.point(O.x, O.y), E = this.point(2 * O.x - I.x, 2 * O.y - I.y), T = new gt(this.viewbox()).transform(new j().translate(-E.x, -E.y).scale(M, 0, 0).translate(R.x, R.y));
    g(T), this.viewbox(T), f = k, this.dispatch("zoom", {
      box: T,
      focus: E
    }), this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: E
    });
  }, w = function(S) {
    S.type.indexOf("mouse") > -1 && S.button !== a && S.which !== a + 1 || (f = pn(S), !p && (this.dispatch("panStart", { event: S }).defaultPrevented || (S.preventDefault(), this.off("mousedown.panZoom", w), u = {
      x: f[0].clientX,
      y: f[0].clientY
    }, It(document, "touchmove.panZoom mousemove.panZoom", x, this, { passive: !1 }), It(document, "touchend.panZoom mouseup.panZoom", v, this, { passive: !1 }))));
  }, v = function(S) {
    S.preventDefault(), ft(document, "touchmove.panZoom mousemove.panZoom", x), ft(document, "touchend.panZoom mouseup.panZoom", v), this.on("mousedown.panZoom", w), this.dispatch("panEnd", { event: S });
  }, x = function(S) {
    S.preventDefault();
    const k = pn(S), C = {
      x: k[0].clientX,
      y: k[0].clientY
    }, M = this.point(C.x, C.y), O = this.point(u.x, u.y), I = [O.x - M.x, O.y - M.y];
    if (!I[0] && !I[1]) return;
    const R = new gt(this.viewbox()).transform(new j().translate(I[0], I[1]));
    u = C, g(R), !this.dispatch("panning", {
      box: R,
      event: S
    }).defaultPrevented && this.viewbox(R);
  };
  return i && this.on("wheel.panZoom", y, this, { passive: !1 }), s && this.on("touchstart.panZoom", b, this, { passive: !1 }), r && this.on("mousedown.panZoom", w, this, { passive: !1 }), this;
} });
function qe(n, t, e, o = null) {
  return function(i) {
    i.preventDefault(), i.stopPropagation();
    var s = i.pageX || i.touches[0].pageX, r = i.pageY || i.touches[0].pageY;
    t.fire(n, {
      x: s,
      y: r,
      event: i,
      index: o,
      points: e
    });
  };
}
function ms([n, t], { a: e, b: o, c: i, d: s, e: r, f: a }) {
  return [n * e + t * i + r, n * o + t * s + a];
}
var Pl = class {
  constructor(n) {
    this.el = n, n.remember("_selectHandler", this), this.selection = new un(), this.order = [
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
    const t = Qs();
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
      const o = this.order[t];
      this.handles.includes(o) && (this.createHandle.call(this, this.selection, n, t, e, o), this.selection.last().addClass("svg_select_handle svg_select_handle_" + o).on("mousedown.selection", qe(o, this.el, this.handlePoints, t)).on("touchstart.selection", qe(o, this.el, this.handlePoints, t), void 0, { passive: !1 }));
    });
  }
  createHandleFn(n) {
    n.polyline();
  }
  updateHandleFn(n, t, e, o) {
    const i = o.at(e - 1), s = o[(e + 1) % o.length], r = t, a = [r[0] - i[0], r[1] - i[1]], c = [r[0] - s[0], r[1] - s[1]], l = Math.sqrt(a[0] * a[0] + a[1] * a[1]), d = Math.sqrt(c[0] * c[0] + c[1] * c[1]), h = [a[0] / l, a[1] / l], u = [c[0] / d, c[1] / d], f = [r[0] - h[0] * 10, r[1] - h[1] * 10], p = [r[0] - u[0] * 10, r[1] - u[1] * 10];
    n.plot([
      f,
      r,
      p
    ]);
  }
  updateResizeHandles() {
    this.handlePoints.forEach((n, t, e) => {
      const o = this.order[t];
      if (!this.handles.includes(o)) return;
      const i = this.selection.findOne(".svg_select_handle_" + o);
      i && this.updateHandle.call(this, i, n, t, e, o);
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
    const n = this.selection.group().addClass("svg_select_handle_rot").on("mousedown.selection", qe("rot", this.el, this.handlePoints)).on("touchstart.selection", qe("rot", this.el, this.handlePoints), void 0, { passive: !1 });
    this.createRot.call(this, n);
  }
  updateRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const n = this.selection.findOne("g.svg_select_handle_rot");
    n && this.updateRot(n, this.rotationPoint, this.handlePoints);
  }
  updatePoints() {
    const n = this.el.bbox(), t = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.handlePoints = this.getHandlePoints(n).map((e) => ms(e, t)), this.rotationPoint = ms(this.getRotationPoint(n), t);
  }
  getHandlePoints({ x: n, x2: t, y: e, y2: o, cx: i, cy: s } = this.el.bbox()) {
    return [
      [n, e],
      [i, e],
      [t, e],
      [t, s],
      [t, o],
      [i, o],
      [n, o],
      [n, s]
    ];
  }
  getRotationPoint({ y: n, cx: t } = this.el.bbox()) {
    return [t, n - 20];
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updateResizeHandles(), this.updateRotationHandle();
  }
}, Mm = class {
  constructor(n) {
    this.el = n, n.remember("_pointSelectHandler", this), this.selection = new un(), this.order = [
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
    const t = Qs();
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
      this.createHandle.call(this, this.selection, n, t, e), this.selection.get(t + 1).addClass("svg_select_handle_point").on("mousedown.selection", qe("point", this.el, this.points, t)).on("touchstart.selection", qe("point", this.el, this.points, t), void 0, { passive: !1 });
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
    this.points = this.el.array().map((t) => ms(t, n));
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updatePointHandles();
  }
}, Dl = (n) => function(t = !0, e = {}) {
  typeof t == "object" && (e = t, t = !0);
  let o = this.remember("_" + n.name);
  return o || (t.prototype instanceof Pl ? (o = new t(this), t = !0) : o = new n(this), this.remember("_" + n.name, o)), o.active(t, e), this;
};
U(Tt, { select: Dl(Pl) });
U([
  hn,
  dn,
  en
], { pointSelect: Dl(Mm) });
var lo = (n) => (n.changedTouches && (n = n.changedTouches[0]), {
  x: n.clientX,
  y: n.clientY
}), Ll = (n) => {
  let t = 1 / 0, e = 1 / 0, o = -1 / 0, i = -1 / 0;
  for (let s = 0; s < n.length; s++) {
    const r = n[s];
    t = Math.min(t, r[0]), e = Math.min(e, r[1]), o = Math.max(o, r[0]), i = Math.max(i, r[1]);
  }
  return new gt(t, e, o - t, i - e);
};
function Tm(n, t, e) {
  const o = [
    [n.x, n.y],
    [n.x + n.width, n.y],
    [n.x + n.width, n.y + n.height],
    [n.x, n.y + n.height]
  ].map(([i, s]) => {
    const r = i - t[0], a = s - t[1], c = r * e, l = a * e;
    return [c + t[0], l + t[1]];
  });
  return Ll(o);
}
var aa = class {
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
    const { event: t, index: e, points: o } = n.detail, i = !t.type.indexOf("mouse");
    if (i && (t.which || t.buttons) !== 1 || this.el.dispatch("beforeresize", {
      event: n,
      handler: this
    }).defaultPrevented) return;
    this.box = this.el.bbox(), this.startPoint = this.el.point(lo(t)), this.index = e, this.points = o.slice();
    const s = (i ? "mousemove" : "touchmove") + ".resize", r = (i ? "mouseup" : "touchcancel.resize touchend") + ".resize";
    n.type === "point" ? It(window, s, this.movePoint) : n.type === "rot" ? It(window, s, this.rotate) : It(window, s, this.resize), It(window, r, this.endResize);
  }
  resize(n) {
    this.lastEvent = n;
    const t = this.snapToGrid(this.el.point(lo(n)));
    let e = t.x - this.startPoint.x, o = t.y - this.startPoint.y;
    this.preserveAspectRatio && this.aroundCenter && (e *= 2, o *= 2);
    const i = this.box.x + e, s = this.box.y + o, r = this.box.x2 + e, a = this.box.y2 + o;
    let c = new gt(this.box);
    if (this.eventType.includes("l") && (c.x = Math.min(i, this.box.x2), c.x2 = Math.max(i, this.box.x2)), this.eventType.includes("r") && (c.x = Math.min(r, this.box.x), c.x2 = Math.max(r, this.box.x)), this.eventType.includes("t") && (c.y = Math.min(s, this.box.y2), c.y2 = Math.max(s, this.box.y2)), this.eventType.includes("b") && (c.y = Math.min(a, this.box.y), c.y2 = Math.max(a, this.box.y)), c.width = c.x2 - c.x, c.height = c.y2 - c.y, this.preserveAspectRatio) {
      const l = this.box.width ? c.width / this.box.width : 1, d = this.box.height ? c.height / this.box.height : 1, h = [
        "lt",
        "t",
        "rt",
        "r",
        "rb",
        "b",
        "lb",
        "l"
      ], u = (h.indexOf(this.eventType) + 4) % h.length, f = this.aroundCenter ? [this.box.cx, this.box.cy] : this.points[u];
      let p = this.eventType.includes("t") || this.eventType.includes("b") ? d : l;
      p = this.eventType.length === 2 ? Math.max(l, d) : p, Number.isFinite(p) || (p = 1), c = Tm(this.box, f, p);
    }
    this.el.dispatch("resize", {
      box: new gt(c),
      angle: 0,
      eventType: this.eventType,
      event: n,
      handler: this
    }).defaultPrevented || this.el.size(c.width, c.height).move(c.x, c.y);
  }
  movePoint(n) {
    this.lastEvent = n;
    const { x: t, y: e } = this.snapToGrid(this.el.point(lo(n))), o = this.el.array().slice();
    o[this.index] = [t, e], !this.el.dispatch("resize", {
      box: Ll(o),
      angle: 0,
      eventType: this.eventType,
      event: n,
      handler: this
    }).defaultPrevented && this.el.plot(o);
  }
  rotate(n) {
    this.lastEvent = n;
    const t = this.startPoint, e = this.el.point(lo(n)), { cx: o, cy: i } = this.box, s = t.x - o, r = t.y - i, a = e.x - o, c = e.y - i, l = Math.sqrt(s * s + r * r) * Math.sqrt(a * a + c * c);
    if (l === 0) return;
    let d = Math.acos((s * a + r * c) / l) / Math.PI * 180;
    if (!d) return;
    e.x < t.x && (d = -d);
    const h = new j(this.el), { x: u, y: f } = new lt(o, i).transformO(h), { rotate: p } = h.decompose(), m = this.snapToAngle(p + d) - p;
    this.el.dispatch("resize", {
      box: this.box,
      angle: m,
      eventType: this.eventType,
      event: n,
      handler: this
    }).defaultPrevented || this.el.transform(h.rotateO(m, u, f));
  }
  endResize(n) {
    this.eventType !== "rot" && this.eventType !== "point" && this.resize(n), this.lastEvent = null, this.eventType = "", ft(window, "mousemove.resize touchmove.resize"), ft(window, "mouseup.resize touchend.resize");
  }
  snapToGrid(n) {
    return this.grid && (n.x = Math.round(n.x / this.grid) * this.grid, n.y = Math.round(n.y / this.grid) * this.grid), n;
  }
  snapToAngle(n) {
    return this.degree && (n = Math.round(n / this.degree) * this.degree), n;
  }
};
U(Tt, { resize: function(n = !0, t = {}) {
  typeof n == "object" && (t = n, n = !0);
  let e = this.remember("_ResizeHandler");
  return e || (n.prototype instanceof aa ? (e = new n(this), n = !0) : e = new aa(this), this.remember("_resizeHandler", e)), e.active(n, t), this;
} });
const Kt = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function $l(n, t, e, o, i = 20) {
  const s = t[0] - n[0], r = t[1] - n[1], a = n[0] < e[0], c = n[1] < e[1], l = t[0] < o[0], d = t[1] < o[1];
  if (Math.abs(s) <= Kt.snap && Math.abs(r) > Kt.snap) {
    const u = (n[0] + t[0]) / 2;
    return [[u, n[1]], [u, t[1]]];
  }
  if (Math.abs(r) <= Kt.snap && Math.abs(s) > Kt.snap) {
    const u = (n[1] + t[1]) / 2;
    return [[n[0], u], [t[0], u]];
  }
  if (Math.abs(s) > Math.abs(r)) {
    if (a === l) {
      const f = Math.max(i, Math.abs(r) / 2), p = n[1] + (r > 0 ? -f : f);
      return [[n[0], n[1]], [n[0], p], [t[0], p], [t[0], t[1]]];
    }
    const u = n[0] + s / 2;
    return [[n[0], n[1]], [u, n[1]], [u, t[1]], [t[0], t[1]]];
  }
  if (c === d) {
    const u = Math.max(i, Math.abs(s) / 2), f = n[0] + (s > 0 ? -u : u);
    return [[n[0], n[1]], [f, n[1]], [f, t[1]], [t[0], t[1]]];
  }
  const h = n[1] + r / 2;
  return [[n[0], n[1]], [n[0], h], [t[0], h], [t[0], t[1]]];
}
const gs = (n, t) => ({ x: n.x - t, y: n.y - t, width: n.width + 2 * t, height: n.height + 2 * t }), ca = (n, t) => n.x < t.x + t.width && t.x < n.x + n.width && n.y < t.y + t.height && t.y < n.y + n.height, Nm = (n, t) => n !== t && !(n.group && n.group === t.group && !t.linked) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height, ho = (n, t, e) => t > n.x + 1e-6 && t < n.x + n.width - 1e-6 && e > n.y + 1e-6 && e < n.y + n.height - 1e-6;
function zl(n, t, e, o) {
  const i = gs(e, -o);
  if (i.width <= 0 || i.height <= 0) return !1;
  const s = t[0] - n[0], r = t[1] - n[1];
  let a = 0, c = 1;
  const l = [[-s, n[0] - i.x], [s, i.x + i.width - n[0]], [-r, n[1] - i.y], [r, i.y + i.height - n[1]]];
  for (const [d, h] of l)
    if (d === 0) {
      if (h <= 0) return !1;
    } else {
      const u = h / d;
      if (d < 0 ? a = Math.max(a, u) : c = Math.min(c, u), a >= c) return !1;
    }
  return c - a > 1e-6;
}
function ys(n, t, e = 2) {
  for (let o = 0; o + 1 < n.length; o++) if (zl(n[o], n[o + 1], t, e)) return !0;
  return !1;
}
function Om(n, t, e) {
  const o = [...n, t, e];
  return (i) => !!i && i.width > 0 && i.height > 0 && !ca(i, t) && !ca(i, e) && !o.some((s) => Nm(i, s));
}
const Mn = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, la = (n) => n[0] > 0 ? 0 : n[0] < 0 ? 1 : n[1] > 0 ? 2 : 3, Mi = (n) => n ^ 1;
function Hn(n, t) {
  const e = { left: Math.abs(t[0] - n.x), right: Math.abs(n.x + n.width - t[0]), top: Math.abs(t[1] - n.y), bottom: Math.abs(n.y + n.height - t[1]) };
  return Object.keys(e).reduce((o, i) => e[i] < e[o] ? i : o);
}
function bs(n, t) {
  const e = Hn(n, t), o = e === "left" || e === "right" ? [t[1] - n.y, n.y + n.height - t[1]] : [t[0] - n.x, n.x + n.width - t[0]], i = e === "left" || e === "right" ? n.height : n.width;
  return Math.min(...o) < Math.min(12, i / 4);
}
const ha = (n, t) => t === "left" ? [n.x, n.y + n.height / 2] : t === "right" ? [n.x + n.width, n.y + n.height / 2] : t === "top" ? [n.x + n.width / 2, n.y] : [n.x + n.width / 2, n.y + n.height];
function Rm(n, t, e, o) {
  return t === "left" ? [n.x - o, e[1]] : t === "right" ? [n.x + n.width + o, e[1]] : t === "top" ? [e[0], n.y - o] : [e[0], n.y + n.height + o];
}
function ws(n) {
  const t = [];
  for (const e of n) {
    const o = t[t.length - 1];
    if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
      if (t.length >= 2) {
        const i = t[t.length - 2], s = o;
        (Math.abs(i[0] - s[0]) < 1e-6 && Math.abs(s[0] - e[0]) < 1e-6 || Math.abs(i[1] - s[1]) < 1e-6 && Math.abs(s[1] - e[1]) < 1e-6) && t.pop();
      }
      t.push(e);
    }
  }
  return t;
}
function Im() {
  const n = [];
  return {
    get size() {
      return n.length;
    },
    push(t, e) {
      n.push([t, e]);
      let o = n.length - 1;
      for (; o > 0; ) {
        const i = o - 1 >> 1;
        if (n[i][0] < n[o][0] || n[i][0] === n[o][0] && n[i][1] <= n[o][1]) break;
        [n[i], n[o]] = [n[o], n[i]], o = i;
      }
    },
    pop() {
      const t = n[0], e = n.pop();
      if (n.length) {
        n[0] = e;
        let o = 0;
        for (; ; ) {
          const i = 2 * o + 1, s = i + 1;
          let r = o;
          const a = (c, l) => n[c][0] < n[l][0] || n[c][0] === n[l][0] && n[c][1] < n[l][1];
          if (i < n.length && a(i, r) && (r = i), s < n.length && a(s, r) && (r = s), r === o) break;
          [n[r], n[o]] = [n[o], n[r]], o = r;
        }
      }
      return t;
    }
  };
}
const da = (n) => [...new Set(n)].sort((t, e) => t - e), ua = (n) => {
  const t = [];
  for (let e = 0; e < n.length; e++)
    t.push(n[e]), e + 1 < n.length && t.push((n[e] + n[e + 1]) / 2);
  return t;
}, Be = (n, t) => {
  let e = 0, o = n.length;
  for (; e < o; ) {
    const i = e + o >> 1;
    n[i] < t ? e = i + 1 : o = i;
  }
  return e;
};
function Pm({ source: n, target: t, start: e, end: o, obstacles: i, startPinned: s = !1, endPinned: r = !1, margin: a = Kt.margin, bend: c = Kt.bend }) {
  let l = i || [];
  if (l.length > Kt.maxObstacles) {
    const N = (e[0] + o[0]) / 2, D = (e[1] + o[1]) / 2, G = (H) => Math.hypot(H.x + H.width / 2 - N, H.y + H.height / 2 - D);
    l = [...l].sort((H, F) => G(H) - G(F)).slice(0, Kt.maxObstacles);
  }
  const d = [...l, n, t].map((N) => gs(N, a)), h = (N) => !d.some((D) => ho(D, N[0], N[1])), u = (N, D, G) => {
    const H = Hn(N, D), F = G || !bs(N, D) ? [{ side: H, point: D, moved: !1 }] : [{ side: H, point: ha(N, H), moved: !0 }];
    if (!G) for (const B of Object.keys(Mn)) B !== H && F.push({ side: B, point: ha(N, B), moved: !0 });
    return F.map((B) => ({ ...B, stub: Rm(N, B.side, B.point, a) })).filter((B) => h(B.stub) && !l.some((z) => zl(B.point, B.stub, gs(z, a), 0.5)));
  }, f = u(n, e, s), p = u(t, o, r);
  if (!f.length || !p.length) return null;
  const m = ua(da([...d.flatMap((N) => [N.x, N.x + N.width]), ...f.map((N) => N.stub[0]), ...p.map((N) => N.stub[0])])), g = ua(da([...d.flatMap((N) => [N.y, N.y + N.height]), ...f.map((N) => N.stub[1]), ...p.map((N) => N.stub[1])])), y = m.length, b = g.length, _ = (N, D) => D * y + N, A = new Uint8Array(y * b), w = new Uint8Array(y * b), v = new Uint8Array(y * b);
  for (const N of d) {
    const D = Be(m, N.x), G = Be(m, N.x + N.width), H = Be(g, N.y), F = Be(g, N.y + N.height);
    for (let B = H; B <= F && B < b; B++)
      for (let z = D; z <= G && z < y; z++)
        ho(N, m[z], g[B]) && (A[_(z, B)] = 1), z + 1 < y && ho(N, (m[z] + m[z + 1]) / 2, g[B]) && (w[_(z, B)] = 1), B + 1 < b && ho(N, m[z], (g[B] + g[B + 1]) / 2) && (v[_(z, B)] = 1);
  }
  const x = (N) => {
    const D = Be(m, N[0]), G = Be(g, N[1]);
    return D < y && G < b && m[D] === N[0] && g[G] === N[1] ? _(D, G) : -1;
  }, S = y * b * 4, k = new Float64Array(S).fill(1 / 0), C = new Int32Array(S).fill(-1), M = new Int32Array(S).fill(-1), O = Im();
  f.forEach((N, D) => {
    const G = x(N.stub);
    if (G < 0) return;
    const H = G * 4 + la(Mn[N.side]), F = Math.hypot(N.stub[0] - N.point[0], N.stub[1] - N.point[1]) + (N.moved ? 1 : 0);
    F < k[H] && (k[H] = F, M[H] = D, O.push(F, H));
  });
  const I = /* @__PURE__ */ new Map();
  p.forEach((N, D) => {
    const G = x(N.stub);
    G >= 0 && !I.has(G) && I.set(G, []), G >= 0 && I.get(G).push(D);
  });
  let R = null;
  for (; O.size; ) {
    const [N, D] = O.pop();
    if (N > k[D]) continue;
    if (R && N >= R.cost) break;
    const G = D >> 2, H = D & 3;
    if (I.has(G))
      for (const z of I.get(G)) {
        const Q = p[z], yt = Mi(la(Mn[Q.side]));
        if (H === Mi(yt)) continue;
        const dt = N + (H === yt ? 0 : c) + Math.hypot(Q.stub[0] - Q.point[0], Q.stub[1] - Q.point[1]) + (Q.moved ? 1 : 0);
        (!R || dt < R.cost) && (R = { cost: dt, state: D, end: z });
      }
    const F = G % y, B = (G - F) / y;
    for (let z = 0; z < 4; z++) {
      if (z === Mi(H)) continue;
      let Q = F, yt = B;
      if (z === 0) {
        if (F + 1 >= y || w[_(F, B)]) continue;
        Q = F + 1;
      } else if (z === 1) {
        if (F === 0 || w[_(F - 1, B)]) continue;
        Q = F - 1;
      } else if (z === 2) {
        if (B + 1 >= b || v[_(F, B)]) continue;
        yt = B + 1;
      } else {
        if (B === 0 || v[_(F, B - 1)]) continue;
        yt = B - 1;
      }
      const dt = _(Q, yt);
      if (A[dt]) continue;
      const tt = dt * 4 + z, At = N + Math.abs(m[Q] - m[F]) + Math.abs(g[yt] - g[B]) + (z === H ? 0 : c);
      At < k[tt] && (k[tt] = At, C[tt] = D, M[tt] = M[D], O.push(At, tt));
    }
  }
  if (!R) return null;
  const E = [];
  for (let N = R.state; N >= 0; N = C[N]) E.push([m[(N >> 2) % y], g[Math.floor((N >> 2) / y)]]);
  E.reverse();
  const T = f[M[R.state]], P = p[R.end];
  return {
    points: ws([T.point, ...E, P.point]),
    startSide: T.side,
    endSide: P.side,
    startMoved: T.moved,
    endMoved: P.moved
  };
}
function fa(n, t, e, o = !1, i = !1) {
  if (n.length < 2) return !0;
  const s = (l, d, h) => {
    const u = Hn(l, d), f = Math.abs(d[1] - h[1]) < 1e-6;
    return u === "left" || u === "right" ? f : !f || Math.abs(d[0] - h[0]) < 1e-6;
  }, r = n[0], a = n[n.length - 1];
  if (!o && (!s(t, r, n[1]) || bs(t, r)) || !i && (!s(e, a, n[n.length - 2]) || bs(e, a))) return !1;
  const c = n.slice(1, -1);
  return !(c.length >= 2 && (ys(c, t) || ys(c, e)));
}
function Dm(n, t, e, o, i = Kt.margin) {
  const s = Mn[e], r = Mn[o], a = (p, m, g) => (g[0] - p[0]) * m[0] + (g[1] - p[1]) * m[1] > 1e-6, c = s[0] === 0;
  if (c !== (r[0] === 0)) {
    const p = c ? [n[0], t[1]] : [t[0], n[1]];
    return a(n, s, p) && a(t, r, p) ? ws([n, p, t]) : null;
  }
  const l = c ? 1 : 0, d = s[l], h = d !== r[l] ? (n[l] + t[l]) / 2 : d < 0 ? Math.min(n[l], t[l]) - i : Math.max(n[l], t[l]) + i, u = c ? [n[0], h] : [h, n[1]], f = c ? [t[0], h] : [h, t[1]];
  return !a(n, s, u) || !a(t, r, f) ? null : ws([n, u, f, t]);
}
function Lm({ source: n, target: t, start: e, end: o, c1: i, c2: s, curveRadius: r = 20, boxes: a = [], startPinned: c = !1, endPinned: l = !1 }) {
  const d = $l(e, o, i, s, r), h = Om(a, n, t), u = (_) => !a.some((A) => A && ys(_, A) && h(A));
  if (u(d) && fa(d, n, t, c, l)) return { points: d, routed: null };
  const f = Dm(e, o, Hn(n, e), Hn(t, o));
  if (f && u(f) && fa(f, n, t, c, l)) return { points: f, routed: null };
  const p = (e[0] + o[0]) / 2, m = (e[1] + o[1]) / 2, g = (_) => Math.hypot(_.x + _.width / 2 - p, _.y + _.height / 2 - m), y = [];
  for (const _ of a.filter(Boolean).sort((A, w) => g(A) - g(w)))
    if (h(_) && (y.push(_), y.length >= Kt.maxObstacles))
      break;
  const b = Pm({ source: n, target: t, start: e, end: o, obstacles: y, startPinned: c, endPinned: l });
  return b ? { points: b.points, routed: b } : { points: d, routed: null };
}
function $m(n) {
  const t = n.p1, e = n.p2, o = n.c1, i = n.c2;
  let s;
  if (n.type === "curved") {
    const c = e[0] - t[0], l = e[1] - t[1], d = Math.sqrt(c * c + l * l);
    if (d < 1)
      return [["M", t[0], t[1]], ["L", e[0], e[1]]];
    const h = (b, _, A, w) => {
      const v = Math.sqrt(b * b + _ * _);
      if (v > 1e-4) return [b / v, _ / v];
      const x = Math.sqrt(A * A + w * w) || 1;
      return [A / x, w / x];
    }, u = n.sourceAnchored && n.sourceNormal && n.sourceNormal() || h(t[0] - o[0], t[1] - o[1], c, l), f = n.targetAnchored && n.targetNormal && n.targetNormal() || h(e[0] - i[0], e[1] - i[1], -c, -l), p = typeof n.lineCurviness == "number" ? n.lineCurviness : 0.3, m = Math.max(20, d * (0.12 + p * 0.55)), g = [t[0] + u[0] * m, t[1] + u[1] * m], y = [e[0] + f[0] * m, e[1] + f[1] * m];
    if (n.lineCurveType === "quadratic") {
      const b = [(g[0] + y[0]) / 2, (g[1] + y[1]) / 2];
      s = [
        ["M", t[0], t[1]],
        ["Q", b[0], b[1], e[0], e[1]]
      ];
    } else
      s = [
        ["M", t[0], t[1]],
        ["C", g[0], g[1], y[0], y[1], e[0], e[1]]
      ];
  } else if (n.type === "orthogonal") {
    const c = n.obstacles;
    let l = { points: $l(t, e, o, i, n.curveRadius), routed: null };
    c && n.sourceBox && n.targetBox && (l = Lm({
      source: n.sourceBox,
      target: n.targetBox,
      start: t,
      end: e,
      c1: o,
      c2: i,
      curveRadius: n.curveRadius,
      boxes: c,
      startPinned: !!n.startPinned,
      endPinned: !!n.endPinned
    }));
    const d = l.points.map((h) => [h[0], h[1]]);
    if (l.routed && n.settle) {
      const h = (u, f, p, m) => {
        const g = n.settle(p, m);
        if (!g || !isFinite(g[0]) || !isFinite(g[1])) return;
        const y = m === "left" || m === "right";
        d[u] = y ? [g[0], d[f][1]] : [d[f][0], g[1]];
      };
      l.routed.startMoved && d.length > 1 && h(0, 1, "source", l.routed.startSide), l.routed.endMoved && d.length > 1 && h(d.length - 1, d.length - 2, "target", l.routed.endSide);
    }
    s = d.map((h, u) => [u === 0 ? "M" : "L", h[0], h[1]]);
  } else
    s = [
      ["M", t[0], t[1]],
      ["L", e[0], e[1]]
    ];
  const r = n.markerSourceSize;
  if (r && s && s.length >= 2 && Math.hypot(e[0] - t[0], e[1] - t[1]) > r * 1.5) {
    const l = s[0], d = s[1], h = l[l.length - 2], u = l[l.length - 1];
    let f = d[1] - h, p = d[2] - u;
    const m = Math.hypot(f, p);
    m > 1e-3 && (f /= m, p /= m, l[l.length - 2] = h + f * r, l[l.length - 1] = u + p * r, (d[0] === "C" || d[0] === "Q") && (d[1] += f * r, d[2] += p * r));
  }
  const a = n.markerTargetSize;
  if (a && s && s.length >= 2 && Math.hypot(e[0] - t[0], e[1] - t[1]) > a * 1.5) {
    const l = s[s.length - 1], d = l[l.length - 2], h = l[l.length - 1];
    let u, f;
    if (l[0] === "C")
      u = l[3], f = l[4];
    else {
      const y = s[s.length - 2];
      u = y[y.length - 2], f = y[y.length - 1];
    }
    let p = d - u, m = h - f;
    const g = Math.hypot(p, m);
    g > 1e-3 && (p /= g, m /= g, l[l.length - 2] = d - p * a, l[l.length - 1] = h - m * a, l[0] === "C" && (l[3] -= p * a, l[4] -= m * a));
  }
  return s;
}
function Ht(n, t, e) {
  try {
    const o = n.node.ownerSVGElement || n.node, i = n.node.getScreenCTM(), s = o.getScreenCTM();
    if (!i || !s)
      return [t, e];
    const r = i.a * t + i.c * e + i.e, a = i.b * t + i.d * e + i.f, c = s.a * s.d - s.b * s.c;
    if (Math.abs(c) < 1e-10)
      return [t, e];
    const l = s.d / c, d = -s.b / c, h = -s.c / c, u = s.a / c, f = (s.c * s.f - s.d * s.e) / c, p = (s.b * s.e - s.a * s.f) / c, m = l * r + h * a + f, g = d * r + u * a + p;
    return [m, g];
  } catch {
    return [t, e];
  }
}
function ai(n, t, e) {
  try {
    const o = n.node.ownerSVGElement || n.node, i = n.node.getScreenCTM(), s = o.getScreenCTM();
    if (!i || !s)
      return [t, e];
    const r = s.a * t + s.c * e + s.e, a = s.b * t + s.d * e + s.f, c = i.a * i.d - i.b * i.c;
    if (Math.abs(c) < 1e-10)
      return [t, e];
    const l = i.d / c, d = -i.b / c, h = -i.c / c, u = i.a / c, f = (i.c * i.f - i.d * i.e) / c, p = (i.b * i.e - i.a * i.f) / c, m = l * r + h * a + f, g = d * r + u * a + p;
    return [m, g];
  } catch {
    return [t, e];
  }
}
function jn(n) {
  const t = n.bbox();
  return Ht(n, t.cx, t.cy);
}
function zm(n) {
  const t = n.getScreenCTM && n.getScreenCTM();
  if (!t) return t;
  try {
    let e = n.parentNode;
    for (; e && e.nodeType === 1; ) {
      if (e.hasAttribute && e.hasAttribute("data-sb-animation-host")) {
        const o = e.getScreenCTM && e.getScreenCTM(), i = e.parentNode && e.parentNode.getScreenCTM && e.parentNode.getScreenCTM();
        return !o || !i ? t : i.multiply(o.inverse()).multiply(t);
      }
      if (e.tagName && e.tagName.toLowerCase() === "svg" && !e.ownerSVGElement) break;
      e = e.parentNode;
    }
  } catch {
  }
  return t;
}
function Bm(n, t) {
  try {
    const e = n && n.node;
    let o = e && e.querySelector && e.querySelector("path[data-shape-path]");
    if (!o && e && e.querySelectorAll) {
      let v = 0;
      e.querySelectorAll("svg path:not([data-node-background-path])").forEach((x) => {
        if (typeof x.getTotalLength == "function")
          try {
            const S = x.getBBox(), k = S.width * S.height;
            k > v && (v = k, o = x);
          } catch {
          }
      });
    }
    if (!o || typeof o.getTotalLength != "function") return null;
    const i = o.getTotalLength();
    if (!i || !isFinite(i)) return null;
    let s = o.ownerSVGElement;
    for (; s && s.ownerSVGElement; ) s = s.ownerSVGElement;
    const r = zm(o), a = s && s.getScreenCTM && s.getScreenCTM();
    if (!s || !r || !a) return null;
    const c = a.inverse(), l = s.createSVGPoint(), d = (v, x) => {
      l.x = v, l.y = x;
      const S = l.matrixTransform(r).matrixTransform(c);
      return [S.x, S.y];
    }, [h, u] = jn(n), f = t[0] - h, p = t[1] - u, m = Math.sqrt(f * f + p * p) || 1, g = f / m, y = p / m;
    let b = null, _ = -1 / 0;
    const A = 96;
    let w = o.__outlineSamples;
    if (!w || o.__outlineLen !== i) {
      w = new Array(A);
      for (let v = 0; v < A; v++) {
        const x = o.getPointAtLength(v / A * i);
        w[v] = [x.x, x.y];
      }
      o.__outlineSamples = w, o.__outlineLen = i;
    }
    for (let v = 0; v < w.length; v++) {
      const [x, S] = d(w[v][0], w[v][1]);
      if (!isFinite(x) || !isFinite(S)) continue;
      const k = x - h, C = S - u, M = k * g + C * y, O = Math.abs(k * y - C * g), I = M - O * 1.5;
      I > _ && (_ = I, b = [x, S]);
    }
    return b;
  } catch {
    return null;
  }
}
function Xe(n, t) {
  const e = Bm(n, t);
  if (e && isFinite(e[0]) && isFinite(e[1])) {
    const g = n.bbox(), [y, b] = Ht(n, g.cx, g.cy), _ = Math.max(g.width, g.height, 1) * 3;
    if (Math.hypot(e[0] - y, e[1] - b) <= _)
      return e;
  }
  const o = n.bbox(), [i, s] = ai(n, t[0], t[1]), r = o.cx, a = o.cy, c = i - r, l = s - a, d = Math.sqrt(c * c + l * l);
  if (d === 0)
    return Ht(n, r, a);
  const h = c / d, u = l / d;
  let f;
  if (n.type === "circle") {
    const g = parseFloat(n.attr("r")) || 0;
    f = [r + g * h, a + g * u];
  } else if (n.type === "ellipse") {
    const g = parseFloat(n.attr("rx")) || 0, y = parseFloat(n.attr("ry")) || 0, b = Math.atan2(u, h);
    f = [
      r + g * Math.cos(b),
      a + y * Math.sin(b)
    ];
  } else {
    const g = o.x, y = o.x + o.width, b = o.y, _ = o.y + o.height, A = [];
    if (h !== 0) {
      const w = (g - r) / h, v = a + w * u;
      v >= b && v <= _ && w > 0 && A.push([g, v, w]);
    }
    if (h !== 0) {
      const w = (y - r) / h, v = a + w * u;
      v >= b && v <= _ && w > 0 && A.push([y, v, w]);
    }
    if (u !== 0) {
      const w = (b - a) / u, v = r + w * h;
      v >= g && v <= y && w > 0 && A.push([v, b, w]);
    }
    if (u !== 0) {
      const w = (_ - a) / u, v = r + w * h;
      v >= g && v <= y && w > 0 && A.push([v, _, w]);
    }
    A.length > 0 ? (A.sort(function(w, v) {
      return w[2] - v[2];
    }), f = [A[0][0], A[0][1]]) : f = [r, a];
  }
  const [p, m] = Ht(n, f[0], f[1]);
  return isNaN(p) || isNaN(m) || !isFinite(p) || !isFinite(m) ? Ht(n, r, a) : [p, m];
}
function pa(n, t) {
  const e = n.bbox(), o = e.x + (t.x != null ? t.x : 0.5) * e.width, i = e.y + (t.y != null ? t.y : 0.5) * e.height, [s, r] = Ht(n, o, i);
  return isNaN(s) || isNaN(r) || !isFinite(s) || !isFinite(r) ? jn(n) : [s, r];
}
function ma(n, t) {
  try {
    const e = n.bbox();
    if (!e || !e.width || !e.height) return null;
    const [o, i] = ai(n, t[0], t[1]), s = (o - e.x) / e.width, r = (i - e.y) / e.height, a = s, c = 1 - s, l = r, d = 1 - r, h = Math.min(a, c, l, d);
    let u = 0, f = 0;
    h === a ? u = -1 : h === c ? u = 1 : h === l ? f = -1 : f = 1;
    const p = Ht(n, e.cx, e.cy), m = Ht(n, e.cx + u, e.cy + f), g = m[0] - p[0], y = m[1] - p[1], b = Math.hypot(g, y);
    return b > 1e-4 ? [g / b, y / b] : null;
  } catch {
    return null;
  }
}
function ga(n) {
  try {
    const t = n.bbox();
    if (!t || !(t.width > 0) || !(t.height > 0)) return null;
    const e = [
      Ht(n, t.x, t.y),
      Ht(n, t.x + t.width, t.y),
      Ht(n, t.x, t.y + t.height),
      Ht(n, t.x + t.width, t.y + t.height)
    ], o = e.map((a) => a[0]), i = e.map((a) => a[1]), s = Math.min(...o), r = Math.min(...i);
    return [s, r].every(isFinite) ? { x: s, y: r, width: Math.max(...o) - s, height: Math.max(...i) - r } : null;
  } catch {
    return null;
  }
}
function fr(n) {
  const t = {};
  if (!n.source || !n.target)
    return [
      ["M", 0, 0],
      ["L", 50, 50]
    ];
  const e = jn(n.source), o = jn(n.target);
  n.sourceAnchor ? t.point1 = pa(n.source, n.sourceAnchor) : n.sourceAttach === "center" ? t.point1 = e : t.point1 = Xe(n.source, o), n.targetAnchor ? t.point2 = pa(n.target, n.targetAnchor) : n.targetAttach === "center" ? t.point2 = o : t.point2 = Xe(n.target, e);
  const i = t.point1, s = t.point2, r = (c, l) => c === "left" ? [l[0] - 1e5, l[1]] : c === "right" ? [l[0] + 1e5, l[1]] : c === "top" ? [l[0], l[1] - 1e5] : [l[0], l[1] + 1e5];
  let a = null;
  if (n.type === "orthogonal" && typeof n.obstacles == "function")
    try {
      a = n.obstacles() || [];
    } catch {
      a = [];
    }
  return $m({
    type: n.type,
    p1: i,
    p2: s,
    c1: e,
    c2: o,
    sourceAnchored: !!n.sourceAnchor,
    targetAnchored: !!n.targetAnchor,
    sourceNormal: () => ma(n.source, i),
    targetNormal: () => ma(n.target, s),
    lineCurviness: n.lineCurviness,
    lineCurveType: n.lineCurveType,
    curveRadius: n.curveRadius,
    obstacles: a,
    sourceBox: a ? ga(n.source) : null,
    targetBox: a ? ga(n.target) : null,
    startPinned: !!n.sourceAnchor || n.sourceAttach === "center",
    endPinned: !!n.targetAnchor || n.targetAttach === "center",
    settle: (c, l) => c === "source" ? Xe(n.source, r(l, e)) : Xe(n.target, r(l, o)),
    markerSourceSize: n.markerSource && n.markerSource.size,
    markerTargetSize: n.markerTarget && n.markerTarget.size
  });
}
function ya(n, t, e, o, i, s) {
  if (!n || n === "null") return null;
  const a = Math.max(12, o * 3 + 6), c = a, l = a * 0.8, d = (e ? "source-" : "target-") + "triangle-" + Math.random().toString(16).substr(2, 8), h = i.defs().marker(c, l);
  h.attr({
    id: d,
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
  const u = h.path(), f = l / 2;
  return e ? u.attr({
    d: "M 0 " + f + " L " + c + " 0 L " + c + " " + l + " z"
  }) : u.attr({
    d: "M 0 0 L 0 " + l + " L " + c + " " + f + " z"
  }), u.fill(s), {
    element: h,
    id: d,
    size: a
  };
}
function Do(n, t, e, o) {
  return o && (n.markers = o), n.markerSourceType = t || "null", n.markerTargetType = e || "null", n.markerSource && (n.markerSource.element.remove(), n.connector.attr("marker-start", null)), n.markerTarget && (n.markerTarget.element.remove(), n.connector.attr("marker-end", null)), t && t !== "null" ? (n.markerSource = ya(
    t,
    0,
    !0,
    n.strokeWidth,
    n.markers || o,
    n.color
  ), n.connector.attr("marker-start", "url(#" + n.markerSource.id + ")")) : n.markerSource = null, e && e !== "null" ? (n.markerTarget = ya(
    e,
    0,
    !1,
    n.strokeWidth,
    n.markers || o,
    n.color
  ), n.connector.attr("marker-end", "url(#" + n.markerTarget.id + ")")) : n.markerTarget = null, n;
}
function Gm(n, t, e) {
  return n.markerSourceType = t || "null", n.markerTargetType = e || "null", Do(n, n.markerSourceType, n.markerTargetType), n;
}
function Fm(n, t) {
  return n.strokeWidth = t || 2, n.connector.attr("stroke-width", n.strokeWidth), Do(n, n.markerSourceType, n.markerTargetType), n;
}
function ba(n, t) {
  n.color = t, n.connector.stroke(t).attr("stroke-width", n.strokeWidth), n.markerSource && n.markerSource.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  }), n.markerTarget && n.markerTarget.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  });
}
const Hm = 0.25, vs = 0.05, me = (n) => Math.round(n * 1e4) / 1e4, nn = (n) => Math.max(0, Math.min(1, n));
function ci(n, t) {
  if (!Number.isFinite(n) || !Number.isFinite(t)) return null;
  const e = nn(n), o = nn(t);
  return !(n < 0 || n > 1 || t < 0 || t > 1) && Math.min(e, 1 - e, o, 1 - o) >= Hm ? null : Un({ x: e, y: o });
}
function Un(n) {
  const t = nn(n.x), e = nn(n.y), o = [t, 1 - t, e, 1 - e], i = Math.min(...o);
  return i === o[0] ? { x: 0, y: me(e) } : i === o[1] ? { x: 1, y: me(e) } : i === o[2] ? { x: me(t), y: 0 } : { x: me(t), y: 1 };
}
function jm(n, t, e = vs) {
  const o = {
    ArrowLeft: [-e, 0],
    ArrowRight: [e, 0],
    ArrowUp: [0, -e],
    ArrowDown: [0, e]
  }, [i, s] = o[t] || [0, 0], r = Un(n), a = { x: nn(me(r.x + i)), y: nn(me(r.y + s)) };
  return a.x === 0 || a.x === 1 || a.y === 0 || a.y === 1 ? a : r;
}
function Um(n) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[n];
}
function Bl(n, t, e) {
  if (!e) return { ...n };
  const o = e * Math.PI / 180, i = n.x - t.x, s = n.y - t.y;
  return { x: t.x + i * Math.cos(o) - s * Math.sin(o), y: t.y + i * Math.sin(o) + s * Math.cos(o) };
}
function Yn(n, t) {
  const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, o = Bl(t, e, -(n.rotation || 0));
  return { x: (o.x - n.x) / (n.width || 1), y: (o.y - n.y) / (n.height || 1) };
}
function Gl(n, t) {
  const e = { x: n.x + n.width / 2, y: n.y + n.height / 2 }, o = Bl({ x: n.x + t.x * n.width, y: n.y + t.y * n.height }, e, n.rotation || 0);
  return { x: me(o.x), y: me(o.y) };
}
function Fl(n, t) {
  const e = Yn(n, t), o = (e.x - 0.5) * (n.width || 1), i = (e.y - 0.5) * (n.height || 1);
  if (Math.abs(o) < 1e-9 && Math.abs(i) < 1e-9) return { x: 0.5, y: 0 };
  const s = o !== 0 ? n.width / 2 / Math.abs(o) : 1 / 0, r = i !== 0 ? n.height / 2 / Math.abs(i) : 1 / 0, a = Math.min(s, r);
  return Un({ x: 0.5 + o * a / (n.width || 1), y: 0.5 + i * a / (n.height || 1) });
}
function Hl(n) {
  const t = { ...n };
  return t.showParentArrow = n.showChildArrow !== !1, t.showChildArrow = !!n.showParentArrow, t.sourceAnchor = n.targetAnchor ?? null, t.targetAnchor = null, t;
}
function jl(n, t) {
  try {
    const [e, o] = ai(n, t[0], t[1]), i = n.bbox();
    return !i || !i.width || !i.height ? null : ci((e - i.x) / i.width, (o - i.y) / i.height);
  } catch {
    return null;
  }
}
function Lo(n, t) {
  const e = t ? n.source : n.target;
  return e && e._isPhantomRect ? "free" : (t ? n.sourceAnchor : n.targetAnchor) ? "pinned" : "follow";
}
function Wn(n, t, e) {
  const o = t && t.glyph;
  if (!o) return;
  if (t.glyphState !== e) {
    o.clear();
    const r = n.handleStroke, a = (c, l) => {
      c().fill("none").stroke({ color: "#ffffff", width: l + 3, linejoin: "round" }), c().fill("none").stroke({ color: r, width: l, linejoin: "round" });
    };
    e === "pinned" ? o.rect(10, 10).center(0, 0).fill(r).stroke({ color: "#ffffff", width: 1.5 }) : a(e === "free" ? () => o.polygon("0,-8 8,0 0,8 -8,0") : () => o.circle(13).center(0, 0), 2.5), t.glyphState = e, o.attr("data-state", e);
  }
  const [i, s] = t.position || [0, 0];
  o.attr("transform", `translate(${i},${s})`);
}
function Ym(n, t) {
  return n && typeof n[t] == "function";
}
function wa(n, t, e) {
  if (!n.showHandles) return null;
  const o = n.handleContainer || n.container, i = t ? "source" : "target", s = o.group().addClass("connector-handle-glyph").attr({ "data-end": i, "pointer-events": "none", "aria-hidden": "true" }), r = o.circle(n.handleHitRadius * 2).attr({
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
    glyph: s,
    glyphState: null,
    isSource: t,
    position: e,
    isDetached: !1,
    originalTarget: t ? n.source : n.target
  };
  return Wn(n, a, Lo(n, t)), Wm(n, a), a;
}
function va(n) {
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
function Wm(n, t) {
  let e = null, o = !1;
  if (!Ym(t.element, "draggable")) {
    console.warn(
      "svg.draggable.js plugin not available for connector handles. Install @svgdotjs/svg.draggable.js for proper drag functionality."
    );
    return;
  }
  t.element.draggable(), t.element.on("beforedrag", function(i) {
    t.element.cx(), t.element.cy();
    try {
      t.element.node.style.cursor = "grabbing";
    } catch {
      t.element.node.setAttribute("style", "cursor: grabbing");
    }
    t.element.front(), o = !1;
  }).on("dragmove", function(i) {
    o || (o = !0, qm(n, t));
    const s = [t.element.cx(), t.element.cy()];
    t.position = s;
    const r = i.detail.event;
    e = Km(n, r, t), Jm(e), Xm(n, t, s, e);
    let a = "free";
    e && (a = jl(e, s) ? "pinned" : "follow"), Wn(n, t, a);
  }).on("dragend", function(i) {
    try {
      t.element.node.style.cursor = "grab";
    } catch {
      t.element.node.setAttribute("style", "cursor: grab");
    }
    if (n.debugMode && Ul(n.container), !o) {
      e = null, typeof n.onLineClick == "function" && n.onLineClick();
      return;
    }
    if (o = !1, e)
      _a(n, t, e), Yl();
    else {
      const s = [t.element.cx(), t.element.cy()], r = Qm(n, s);
      t.isSource ? n._sourcePhantomRect = r : n._targetPhantomRect = r, _a(n, t, r);
    }
    e = null;
  });
}
function qm(n, t) {
  t.isDetached = !0, t.originalTarget || (t.originalTarget = t.isSource ? n.source : n.target), t.originalType || (t.originalType = n.type);
  const e = t.isSource ? n.source : n.target;
  e && e._isPhantomRect && (e.remove(), t.isSource ? n._sourcePhantomRect = null : n._targetPhantomRect = null), t.isSource ? n.source = null : n.target = null;
}
function Xm(n, t, e, o) {
  const i = t.originalType || n.type;
  let s = null, r = null;
  o && typeof o.bbox == "function" && !o._isPhantomRect && !(o.hasClass && o.hasClass("connector-handle")) && (r = jl(o, e), s = o);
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
  }, c = n.source, l = n.target, d = n.type, h = n.sourceAnchor, u = n.targetAnchor;
  try {
    n.type = i, t.isSource ? (s ? (n.source = s, n.sourceAnchor = r) : (n.source = a, n.sourceAnchor = null), n.target || (n.target = {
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
    })) : (s ? (n.target = s, n.targetAnchor = r) : (n.target = a, n.targetAnchor = null), n.source || (n.source = {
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
    const f = fr(n);
    n.connector.plot(f), n.hitArea.plot(f);
  } finally {
    n.source = c, n.target = l, n.type = d, n.sourceAnchor = h, n.targetAnchor = u;
  }
}
const Vm = 10;
function xa(n, t, e = !1, o = 0) {
  try {
    const i = n.node.getCTM(), s = n.bbox();
    e && console.log("Hit test debug:", {
      element: n.type,
      point: t,
      bbox: s,
      ctm: i
    });
    const r = i.a * i.d - i.b * i.c;
    if (Math.abs(r) < 1e-10)
      return e && console.log("Using fallback bbox test due to singular matrix"), t[0] >= s.x && t[0] <= s.x + s.width && t[1] >= s.y && t[1] <= s.y + s.height;
    const a = i.d / r, c = -i.b / r, l = -i.c / r, d = i.a / r, h = (i.c * i.f - i.d * i.e) / r, u = (i.b * i.e - i.a * i.f) / r, f = a * t[0] + l * t[1] + h, p = c * t[0] + d * t[1] + u, m = o ? o / Math.sqrt(Math.abs(r) || 1) : 0;
    e && console.log("Local coordinates:", { localX: f, localY: p });
    let g = !1;
    if (n.type === "circle") {
      const y = parseFloat(n.attr("cx")) || s.cx, b = parseFloat(n.attr("cy")) || s.cy, _ = parseFloat(n.attr("r")) || 0, A = f - y, w = p - b;
      g = A * A + w * w <= (_ + m) * (_ + m), e && console.log("Circle test:", {
        cx: y,
        cy: b,
        r: _,
        dx: A,
        dy: w,
        distance: Math.sqrt(A * A + w * w),
        result: g
      });
    } else if (n.type === "ellipse") {
      const y = parseFloat(n.attr("cx")) || s.cx, b = parseFloat(n.attr("cy")) || s.cy, _ = parseFloat(n.attr("rx")) || 0, A = parseFloat(n.attr("ry")) || 0, w = f - y, v = p - b;
      g = w * w / ((_ + m) * (_ + m)) + v * v / ((A + m) * (A + m)) <= 1, e && console.log("Ellipse test:", { cx: y, cy: b, rx: _, ry: A, dx: w, dy: v, result: g });
    } else
      g = f >= s.x - m && f <= s.x + s.width + m && p >= s.y - m && p <= s.y + s.height + m, e && console.log("Rect test:", {
        localX: f,
        localY: p,
        bboxX: s.x,
        bboxY: s.y,
        bboxWidth: s.width,
        bboxHeight: s.height,
        result: g
      });
    return g;
  } catch (i) {
    e && console.log("Exception in hit test, using fallback:", i);
    const s = n.bbox();
    return t[0] >= s.x && t[0] <= s.x + s.width && t[1] >= s.y && t[1] <= s.y + s.height;
  }
}
function Zm(n, t) {
  try {
    const e = n.bbox(), o = n.node.getCTM(), i = t.group().addClass("debug-hit-zone"), s = i.rect(e.width, e.height).attr({
      x: e.x,
      y: e.y,
      fill: "none",
      stroke: "#ffcccc",
      "stroke-width": 1,
      "stroke-dasharray": "2,2"
    });
    if (o) {
      const d = [
        [e.x, e.y],
        [e.x + e.width, e.y],
        [e.x + e.width, e.y + e.height],
        [e.x, e.y + e.height]
      ].map((h) => [
        o.a * h[0] + o.c * h[1] + o.e,
        o.b * h[0] + o.d * h[1] + o.f
      ]).map(
        (h, u) => (u === 0 ? "M" : "L") + h[0] + "," + h[1]
      ).join(" ") + " Z";
      i.path(d).attr({
        fill: "rgba(255, 0, 0, 0.1)",
        stroke: "#ff0000",
        "stroke-width": 2,
        "stroke-dasharray": "5,3"
      });
    }
    let r, a;
    try {
      r = o.a * e.cx + o.c * e.cy + o.e, a = o.b * e.cx + o.d * e.cy + o.f;
    } catch {
      r = e.cx, a = e.cy;
    }
    return i.circle(4).attr({
      cx: r,
      cy: a,
      fill: "#ff0000"
    }), i;
  } catch (e) {
    return console.warn("Error creating hit zone visualization:", e), null;
  }
}
function Ul(n) {
  try {
    n.find(".debug-hit-zone").forEach((e) => e.remove());
  } catch (t) {
    console.warn("Error clearing hit zone visualizations:", t);
  }
}
function Km(n, t, e) {
  const o = n.debugMode || !1;
  o && Ul(n.container);
  function i(p) {
    const m = [];
    function g(y) {
      s(y) && m.push(y), y.children && typeof y.children == "function" && y.children().forEach(g);
    }
    return g(p), m;
  }
  function s(p) {
    if (!["circle", "rect", "ellipse", "polygon", "path"].includes(p.type) || p.attr("connectortype") || p.hasClass && p.hasClass("connector-handle") || p._isPhantomRect || p.hasClass && p.hasClass("debug-hit-zone"))
      return !1;
    if (p.hasClass) {
      const v = p.node.classList;
      if (v && (v.contains("svg_select_boundingRect") || v.contains("svg_select_points") || v.contains("svg_select_selector") || v.contains("svg_resize_rotationPoint") || v.contains("svg_resize_handle") || v.contains("svg_resize_point") || v.contains("svg_draggable_handle") || v.contains("plugin-ui") || v.contains("ui-element")))
        return !1;
    }
    const g = p.bbox();
    if (g.width < 10 || g.height < 10)
      return !1;
    try {
      const x = window.getComputedStyle(p.node).cursor;
      if (x === "nw-resize" || x === "ne-resize" || x === "sw-resize" || x === "se-resize" || x === "ew-resize" || x === "ns-resize" || x === "crosshair")
        return !1;
    } catch {
    }
    const y = p.node.dataset;
    if (y && (y.svgjs || y.plugin || y.handle || y.ui))
      return !1;
    let b = p.parent();
    for (; b && b.type !== "svg"; ) {
      if (b.hasClass) {
        const x = b.node.classList;
        if (x && (x.contains("svg_select_group") || x.contains("svg_resize_group") || x.contains("plugin-ui-group")))
          return !1;
      }
      const v = b.attr("id");
      if (v && (v.includes("_select_") || v.includes("_resize_") || v.includes("plugin")))
        return !1;
      b = b.parent();
    }
    const _ = p.attr("id");
    if (_ && (_.includes("_select_") || _.includes("_resize_") || _.includes("_handle_") || _.includes("_rotation_") || _.includes("plugin") || _.startsWith("svg_")))
      return !1;
    const A = p.attr("fill"), w = p.attr("stroke");
    return !(!A && !w || (A === "transparent" || A === "none") && (!w || w === "none" || w === "transparent"));
  }
  const r = n.container.root(), a = r.node.getBoundingClientRect(), l = t && t.changedTouches && t.changedTouches[0] || t && t.touches && t.touches[0] || t;
  if (!l || !Number.isFinite(l.clientX) || !Number.isFinite(l.clientY)) return null;
  const d = l.clientX - a.left, h = l.clientY - a.top;
  o && console.log("Drop target search at:", { svgX: d, svgY: h });
  const u = i(r);
  o && (console.log("Found target shapes:", u.length), u.forEach((p, m) => {
    console.log(`Target shape ${m}:`, {
      type: p.type,
      id: p.attr("id"),
      classes: p.node.classList ? Array.from(p.node.classList) : [],
      fill: p.attr("fill"),
      stroke: p.attr("stroke"),
      bbox: p.bbox(),
      isValid: uo(n, p, e)
    });
  }), u.forEach((p) => {
    uo(n, p, e) && Zm(p, n.container);
  }));
  const f = [];
  return u.forEach(function(p) {
    if (uo(n, p, e))
      try {
        if (xa(p, [d, h], o)) {
          let g, y;
          try {
            const _ = p.bbox(), A = p.node.getCTM();
            g = A.a * _.cx + A.c * _.cy + A.e, y = A.b * _.cx + A.d * _.cy + A.f;
          } catch {
            const A = p.bbox();
            g = A.cx, y = A.cy;
          }
          const b = Math.sqrt(
            Math.pow(d - g, 2) + Math.pow(h - y, 2)
          );
          o && console.log("Found candidate:", {
            element: p.type,
            distance: b
          }), f.push({ element: p, distance: b });
        }
      } catch (m) {
        console.warn("Error checking element for drop target:", m);
      }
  }), f.length === 0 && u.forEach(function(p) {
    if (uo(n, p, e))
      try {
        if (!xa(p, [d, h], !1, Vm)) return;
        const m = p.bbox(), g = p.node.getCTM(), y = g.a * m.cx + g.c * m.cy + g.e, b = g.b * m.cx + g.d * m.cy + g.f;
        f.push({ element: p, distance: Math.hypot(d - y, h - b) });
      } catch {
      }
  }), f.length > 0 ? (f.sort(function(p, m) {
    return p.distance - m.distance;
  }), o && console.log("Selected closest candidate:", f[0]), f[0].element) : (o && console.log("No drop target found"), null);
}
function uo(n, t, e) {
  try {
    let i = t.node;
    for (; i && i.getAttribute && !i.getAttribute("data-node-id"); )
      i = i.parentNode;
    if (!(i && i.getAttribute && i.getAttribute("data-node-id")) || i.getAttribute("data-no-connect")) return !1;
  } catch {
    return !1;
  }
  if (t.attr("connectortype") || t.hasClass && t.hasClass("connector-handle") || t._isPhantomRect) return !1;
  const o = e.isSource ? n.target : n.source;
  return t !== o;
}
function _a(n, t, e) {
  let o = null;
  try {
    o = { x: t.element.cx(), y: t.element.cy() };
  } catch {
  }
  const i = t.isSource ? n.source : n.target;
  if (i && i._isPhantomRect && (i.remove(), t.isSource ? n._sourcePhantomRect = null : n._targetPhantomRect = null), t.isSource ? n.source = e : n.target = e, t.isDetached = !1, !i || i !== e) {
    let s;
    t.isSource ? s = function(c) {
      n.update();
    } : s = function(c) {
      n.update();
    };
    const r = t.isSource ? "_sourceUpdateFunction" : "_targetUpdateFunction", a = n[r];
    if (a && i && (i.off("dragmove", a), i.off("beforedrag", a), i.off("dragstart", a), i.off("dragend", a), i.off("resize", a), i.off("rotate", a), i.off("transform", a)), t.isSource) {
      if (i && i.cons) {
        const c = i.cons.indexOf(n);
        c > -1 && i.cons.splice(c, 1);
      }
      e.cons = e.cons || [], e.cons.indexOf(n) === -1 && e.cons.push(n);
    } else {
      if (i && i.targetCons) {
        const c = i.targetCons.indexOf(n);
        c > -1 && i.targetCons.splice(c, 1);
      }
      e.targetCons = e.targetCons || [], e.targetCons.indexOf(n) === -1 && e.targetCons.push(n);
    }
    n[r] = s, e.on("dragmove", s), e.on("beforedrag", s), e.on("dragstart", s), e.on("dragend", s), e.on("resize", s), e.on("rotate", s), e.on("transform", s);
  }
  if (n.update(), n.source && n.target) {
    const s = fr(n);
    if (s && s.length >= 2) {
      let r;
      if (t.isSource)
        r = [s[0][1], s[0][2]];
      else {
        const a = s[s.length - 1];
        r = [
          a[a.length - 2],
          a[a.length - 1]
        ];
      }
      t.position = r, t.element.center(r[0], r[1]);
    }
  }
  if (Wn(n, t, Lo(n, t.isSource)), typeof n.onEndpointChange == "function") {
    const s = !!e._isPhantomRect;
    let r = null;
    if (!s)
      try {
        let c = e.node || null;
        for (; c && c.getAttribute && !c.getAttribute("data-node-id"); )
          c = c.parentNode;
        r = c && c.getAttribute && c.getAttribute("data-node-id") || null;
      } catch {
      }
    let a = o;
    if (!a)
      try {
        a = { x: e.cx(), y: e.cy() };
      } catch {
      }
    n.onEndpointChange({
      which: t.isSource ? "source" : "target",
      targetNodeId: r,
      isPhantom: s,
      point: a
    });
  }
}
let bt = null;
function Jm(n) {
  if (n !== bt)
    if (Yl(), n) {
      bt = n, n._originalStroke = n.attr("stroke"), n._originalStrokeWidth = n.attr("stroke-width"), n._originalStrokeDasharray = n.attr("stroke-dasharray"), n._originalStrokeOpacity = n.attr("stroke-opacity"), n.attr({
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
      bt = null;
}
function Yl() {
  if (bt && bt._originalStroke !== void 0) {
    bt.attr({
      stroke: bt._originalStroke,
      "stroke-width": bt._originalStrokeWidth,
      "stroke-dasharray": bt._originalStrokeDasharray,
      "stroke-opacity": bt._originalStrokeOpacity
    });
    try {
      const n = bt.node.style;
      n.animation = "", n.strokeDashoffset = "";
    } catch {
    }
    delete bt._originalStroke, delete bt._originalStrokeWidth, delete bt._originalStrokeDasharray, delete bt._originalStrokeOpacity;
  }
  bt = null;
}
function Sa(n, t) {
  if (!n.showHandles || !t || t.length < 2) {
    n.sourceHandle && (va(n.sourceHandle), n.sourceHandle = null), n.targetHandle && (va(n.targetHandle), n.targetHandle = null);
    return;
  }
  const e = [t[0][1], t[0][2]], o = t[t.length - 1], i = [o[o.length - 2], o[o.length - 1]];
  n.sourceHandle ? (n.sourceHandle.element.attr({
    cx: e[0],
    cy: e[1]
  }), n.sourceHandle.position = e) : n.sourceHandle = wa(n, !0, e), Wn(n, n.sourceHandle, Lo(n, !0)), n.targetHandle ? (n.targetHandle.element.attr({
    cx: i[0],
    cy: i[1]
  }), n.targetHandle.position = i) : n.targetHandle = wa(n, !1, i), Wn(n, n.targetHandle, Lo(n, !1));
}
function Qm(n, t) {
  const e = n.container.rect(20, 20).attr({
    x: t[0] - 10,
    y: t[1] - 10,
    fill: "transparent",
    stroke: "none",
    "pointer-events": "none"
  }).addClass("connector-phantom-rect");
  return e._isPhantomRect = !0, e;
}
function Gt(n, t) {
  return n && typeof n[t] == "function";
}
function Wl(n, t) {
  t.current && t.current !== n && pr(t.current), t.current = n, n.isSelected = !0, n.showHandles = !0, n.update();
}
function pr(n) {
  n.isSelected = !1, n.showHandles = !1, n.update();
}
function tg(n, t) {
  n.isSelected ? (pr(n), t.current === n && (t.current = null)) : Wl(n, t);
}
function eg(n, t) {
  let e = null;
  const o = 5;
  function i(r) {
    e = { x: r.clientX, y: r.clientY };
  }
  function s(r) {
    if (!e) return;
    const a = r.clientX - e.x, c = r.clientY - e.y;
    Math.sqrt(a * a + c * c) < o && typeof n.onLineClick == "function" && n.onLineClick(r), e = null;
  }
  n.hitArea.on("mousedown", i), n.hitArea.on("mouseup", s), n.connector.on("mousedown", i), n.connector.on("mouseup", s);
}
function ng(n, t, e) {
  n[t + "Attach"] = e, n.update();
}
function og(n, t) {
  return n.showHandles = t, n.update(), n;
}
function ig(n) {
  return {
    sourceHandle: n.sourceHandle,
    targetHandle: n.targetHandle
  };
}
function sg(n, t) {
  return n.clickAreaWidth = Math.max(6, t || 12), n.hitArea.attr("stroke-width", n.clickAreaWidth), n;
}
function rg(n, t) {
  t && (n.connector.remove(), t == "default" ? (n.connector = n.container.path().attr("connectortype", "default").fill("none").stroke("#000000").attr("stroke-width", 2), n.connector.stroke(n.color).attr("stroke-width", n.strokeWidth)) : n.connector = t, n.update());
}
function ag(n, t) {
  ["straight", "curved", "orthogonal"].indexOf(t) != -1 && n.type != t && (n.type = t, n.update());
}
function ql(n, t) {
  return n.debugMode = t, n.hitArea.attr({
    stroke: n.debugMode ? "#ff0000" : "#000000",
    "stroke-opacity": n.debugMode ? 0.5 : 0.01
  }), n;
}
function cg(n) {
  return ql(n, !n.debugMode);
}
function Xl(n, t) {
  return t = t || {}, Gt(n.source, "select") ? n.source.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), Gt(n.target, "select") ? n.target.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), n;
}
function Vl(n, t) {
  return Gt(n.source, "draggable") ? n.source.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), Gt(n.target, "draggable") ? n.target.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), n;
}
function Zl(n, t) {
  return t = t || {}, Gt(n.source, "resize") ? n.source.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), Gt(n.target, "resize") ? n.target.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), n;
}
function lg(n, t, e, o, i) {
  return t = t || {}, o = o || {}, Gt(n.source, "draggable") && Gt(n.target, "draggable"), Gt(n.source, "select") && Gt(n.target, "select"), Gt(n.source, "resize") && Gt(n.target, "resize"), Vl(n), Xl(n, t), Zl(n, o), n;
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
let xe = null, Ti = null;
const fo = { current: null };
function hg(n, t) {
  const e = {};
  t === void 0 && (t = n, n = {}), xe = n.container || this.parent() || xe;
  const o = this;
  if (Ti = n.markers || this.parent() || Ti, e.container = xe, e.source = o, e.target = t, e.type = n.type || "straight", e.strokeWidth = n.strokeWidth || 2, e.color = n.color || "#000000", e.clickAreaWidth = n.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = n.debugMode || !1, n.connector) {
    const a = ri.find(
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
  e.connector || (e.connector = xe.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth)), e.hitArea = xe.path().attr({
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
    return fr(a || e);
  }, o.cons = o.cons || [], o.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e), e.update = function() {
    if (e.connector.attr("connectortype") == "default") {
      const a = e.computeConnectorCoordinates(e);
      let c = !0;
      for (let l = 0; l < a.length; l++)
        for (let d = 1; d < a[l].length; d++)
          (isNaN(a[l][d]) || !isFinite(a[l][d])) && (console.error(
            "Invalid coordinate in path data:",
            a[l][d],
            "at",
            [l, d]
          ), c = !1);
      c ? (e.connector.plot(a), e.hitArea.plot(a), Sa(e, a), e.positionLabel && e.positionLabel()) : console.error("Skipping plot due to invalid path data");
    }
  }, Do(e, e.markerSourceType, e.markerTargetType, Ti), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(a, c, l) {
    return Do(e, a, c, l);
  }, e.setMarkerSettings = function(a, c) {
    return Gm(e, a, c);
  }, e.positionLabel = function() {
    if (!(!e.label || !e.connector || !e.connector.node))
      try {
        const a = e.connector.node.getTotalLength();
        if (!a || !isFinite(a)) return;
        const c = typeof e.labelAt == "number" && isFinite(e.labelAt) ? Math.min(0.95, Math.max(0.05, e.labelAt)) : 0.5, l = e.connector.node.getPointAtLength(a * c);
        if (e.label.center(l.x, l.y), e.labelBg) {
          const d = e.label.bbox();
          e.labelBg.size(d.width + 10, d.height + 4).center(l.x, l.y);
        }
      } catch {
      }
  }, e.setLabel = function(a) {
    if (e.labelText = a == null ? "" : String(a), !e.labelText) {
      e.label && (e.label.remove(), e.label = null), e.labelBg && (e.labelBg.remove(), e.labelBg = null);
      return;
    }
    e.label ? e.label.text(e.labelText) : (e.labelBg = xe.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = xe.text(e.labelText).attr({
      "font-size": 13,
      "font-family": "Arial, sans-serif",
      fill: "#333333",
      "text-anchor": "middle",
      "pointer-events": "none"
    })), e.positionLabel();
  }, e.setStrokeWidth = function(a) {
    return Fm(e, a);
  }, e.setConnectorColor = function(a) {
    return ba(e, a), e;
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
      const d = jn(l), h = Xe(c, d), u = ai(c, h[0], h[1]), f = c.bbox();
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
    Sa(e, a);
  }, e.selectConnector = function() {
    Wl(e, fo);
  }, e.deselectConnector = function() {
    pr(e), fo.current === e && (fo.current = null);
  }, e.toggleSelection = function() {
    tg(e, fo);
  }, e.setConnectorAttachment = function(a, c) {
    ng(e, a, c);
  }, e.setHandleVisibility = function(a) {
    return og(e, a);
  }, e.getHandles = function() {
    return ig(e);
  }, e.setClickAreaWidth = function(a) {
    return sg(e, a);
  }, e.setConnector = function(a) {
    rg(e, a);
  }, e.setType = function(a) {
    ag(e, a);
  }, e.setDebugMode = function(a) {
    return ql(e, a);
  }, e.toggleDebugMode = function() {
    return cg(e);
  }, e.makeSelectable = function(a) {
    return Xl(e, a);
  }, e.makeDraggable = function(a) {
    return Vl(e);
  }, e.makeResizable = function(a) {
    return Zl(e, a);
  }, e.makeInteractive = function(a, c, l) {
    return lg(e, a, c, l);
  }, eg(e), e.update(), e.obstacles;
  function i(a) {
    e.update();
  }
  function s(a) {
    e.update();
  }
  function r(a) {
    e.update();
  }
  return e._sourceUpdateFunction = s, e._targetUpdateFunction = r, o.on("dragmove", s), t.on("dragmove", r), o.on("beforedrag", s), o.on("dragstart", s), o.on("dragend", s), t.on("beforedrag", r), t.on("dragstart", r), t.on("dragend", r), o.on("resize", s), t.on("resize", r), o.on("rotate", s), t.on("rotate", r), o.on("transform", s), t.on("transform", r), e.updateConnector = i, ba(e, e.color), e;
}
U(Tt, {
  connectable: hg,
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
  makeConnectableAndInteractive: function(n, t, e, o) {
    const i = this.connectable(n, t);
    return i.makeInteractive(e, o), i;
  }
});
const mr = 28, $o = 44, li = 20, Tn = 15, dg = 4, ug = 24, fg = 48, pg = 20, mg = 32, gg = 15, xs = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5", Ni = "#2d6cdf", Aa = "#1f56b8", ka = "#c7ccd4", yg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${xs}" stroke="#fff" stroke-width="5"/><path d="${xs}" stroke="#1b1f1d" stroke-width="2"/></svg>`, gr = `url("data:image/svg+xml,${encodeURIComponent(yg)}") 12 12, grab`;
function Ve(n) {
  let t = n % 360;
  return t <= -180 && (t += 360), t > 180 && (t -= 360), t === 0 ? 0 : t;
}
function bg(n, t, e, o, i = {}) {
  const s = Math.atan2(e.y - t.y, e.x - t.x), r = Math.atan2(o.y - t.y, o.x - t.x);
  return yr(n + (r - s) * 180 / Math.PI, i);
}
function yr(n, t = {}) {
  let e = n;
  if (t.shift)
    e = Math.round(e / Tn) * Tn;
  else {
    const o = Math.round(e / 90) * 90;
    e = t.coarse && Math.abs(e - o) <= dg ? o : Math.round(e);
  }
  return Ve(e);
}
function Kl(n, t, e = li, o = "right") {
  const i = n?.[0], s = n?.[2], r = n?.[4];
  if (!i || !s || !r) return null;
  const a = t > 0 && Number.isFinite(t) ? t : 1, c = (f, p) => {
    const m = f[0] - p[0], g = f[1] - p[1], y = Math.hypot(m, g);
    return y > 1e-9 ? [m / y, g / y] : [0, 0];
  };
  let l = c(s, i), d = c(s, r);
  !l[0] && !l[1] && (l = [1, 0]), !d[0] && !d[1] && (d = [-l[1], l[0]]);
  const h = e / a, u = o === "left" ? [i[0] + (d[0] - l[0]) * h, i[1] + (d[1] - l[1]) * h] : [s[0] + (l[0] + d[0]) * h, s[1] + (l[1] + d[1]) * h];
  return Number.isFinite(u[0]) && Number.isFinite(u[1]) ? u : null;
}
function wg(n, t) {
  const e = n("right");
  return e >= t ? "right" : n("left") > e ? "left" : "right";
}
function vg(n, t) {
  if (typeof document > "u" || typeof document.elementFromPoint != "function" || !t) return n.length;
  const e = window.innerWidth || 0, o = window.innerHeight || 0;
  let i = 0;
  for (const s of n) {
    if (!(s.x >= 0 && s.y >= 0 && s.x <= e && s.y <= o)) continue;
    const r = document.elementFromPoint(s.x, s.y);
    r && t.contains(r) && (i += 1);
  }
  return i;
}
function xg(n, t = !1) {
  const e = Number.isFinite(n) ? n : 1 / 0;
  return e < ug ? { visible: !1, size: 0, hit: 0, offset: 0 } : e < fg && !t ? { visible: !0, size: pg, hit: mg, offset: gg } : { visible: !0, size: mr, hit: $o, offset: li };
}
function _g(n, t) {
  const e = n?.[0], o = n?.[2], i = n?.[4];
  if (!e || !o || !i) return 1 / 0;
  const s = t > 0 && Number.isFinite(t) ? t : 1;
  return Math.min(Math.hypot(o[0] - e[0], o[1] - e[1]), Math.hypot(i[0] - o[0], i[1] - o[1])) * s;
}
function Sg() {
  try {
    return typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches;
  } catch {
    return !1;
  }
}
function Ag(n) {
  try {
    const t = n?.el?.root?.()?.screenCTM?.(), e = t ? Math.hypot(t.a, t.b) : 1;
    return e > 0 && Number.isFinite(e) ? e : 1;
  } catch {
    return 1;
  }
}
function Jl(n) {
  n.rect($o, $o).addClass("svg_select_handle_rot_hit").attr({
    fill: "#fff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }), n.circle(mr).addClass("svg_select_handle_rot_knob").attr({
    fill: "#fff",
    stroke: ka,
    "stroke-width": 1,
    "pointer-events": "all"
  }), n.path(xs).addClass("svg_select_handle_rot_icon").attr({
    fill: "none",
    stroke: Ni,
    "stroke-width": 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "pointer-events": "none"
  });
  const t = n.node;
  t.style.cursor = gr, t.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))", t.setAttribute("data-rotate-knob", ""), t.setAttribute("aria-label", "Rotate");
  const e = () => {
    const o = t.getAttribute("data-state"), i = t.querySelector("circle"), s = t.querySelector("path");
    i?.setAttribute("fill", o === "active" ? Aa : o === "hover" ? Ni : "#fff"), i?.setAttribute("stroke", o ? Aa : ka), s?.setAttribute("stroke", o ? "#fff" : Ni);
  };
  t.__paintKnob = e, t.addEventListener("pointerenter", () => {
    t.getAttribute("data-state") !== "active" && t.setAttribute("data-state", "hover"), e(), n.__relayout?.();
  }), t.addEventListener("pointerleave", () => {
    t.getAttribute("data-state") !== "active" && t.removeAttribute("data-state"), e(), n.__relayout?.();
  });
}
function Ql(n, t, e) {
  th(n, e, Ag(this));
  const o = () => Ql.call(this, n, t, e);
  n.__relayout = o, n.node.__relayout = o;
}
function kg(n) {
  n?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
    try {
      t.__relayout?.();
    } catch {
    }
  });
}
function th(n, t, e) {
  const o = n.node, i = xg(_g(t, e), Sg());
  if (!i.visible) {
    o.setAttribute("display", "none"), o.setAttribute("data-knob-size", "0");
    return;
  }
  o.removeAttribute("display"), o.setAttribute("data-knob-size", String(i.size));
  const s = o.getAttribute("data-state") === "active", r = s && o.getAttribute("data-knob-side") === "left" ? "left" : s ? "right" : Cg(o, t, e, i);
  o.setAttribute("data-knob-side", r);
  const a = Kl(t, e, i.offset, r);
  if (!a) return;
  const [c, l] = a, d = o.getAttribute("data-state") ? 1.1 : 1, h = n.findOne?.("rect"), u = n.findOne?.("circle"), f = n.findOne?.("path"), p = i.hit / e;
  h?.attr({ x: c - p / 2, y: l - p / 2, width: p, height: p, rx: p / 2, ry: p / 2 }), u?.attr({ cx: c, cy: l, r: i.size * d / 2 / e, "stroke-width": 1 / e });
  const m = i.size * 4 / 7 * d / 24 / e;
  f?.attr({ transform: `translate(${c - 12 * m} ${l - 12 * m}) scale(${m})` });
}
function Cg(n, t, e, o) {
  try {
    const i = n.getScreenCTM?.();
    let s = n.ownerSVGElement;
    for (; s?.ownerSVGElement; ) s = s.ownerSVGElement;
    if (!i || !s) return "right";
    const r = o.size / 2, a = (c) => {
      const l = Kl(t, e, o.offset, c);
      if (!l) return [];
      const d = i.a * l[0] + i.c * l[1] + i.e, h = i.b * l[0] + i.d * l[1] + i.f;
      return [{ x: d, y: h }, { x: d - r, y: h }, { x: d + r, y: h }, { x: d, y: h - r }, { x: d, y: h + r }];
    };
    return wg((c) => vg(a(c), s), 5);
  } catch {
    return "right";
  }
}
class eh {
  constructor() {
    this.el = null;
  }
  /**
   * @param coarse - a finger: the pill goes above the touch point, where the hand
   *                 does not cover it (a mouse: below and to the right)
   */
  show(t, e, o, i = !1) {
    if (typeof document > "u") return;
    if (!this.el) {
      const h = document.createElement("div");
      h.className = "slatebox-rotate-readout", h.setAttribute("aria-hidden", "true"), h.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:3px 8px;border-radius:999px;background:#1b1f1d;color:#fff;font:600 12px/16px system-ui,-apple-system,'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 6px rgba(0,0,0,.3);white-space:nowrap", document.body.appendChild(h), this.el = h;
    }
    this.el.textContent = `${Math.round(t)}°`;
    const s = this.el.offsetWidth || 40, r = this.el.offsetHeight || 22, a = window.innerWidth || 0, c = window.innerHeight || 0, l = Math.max(4, Math.min(i ? e - s / 2 : e + 24, a - s - 4)), d = Math.max(4, Math.min(i ? o - 56 - r : o + 24, c - r - 4));
    this.el.style.transform = `translate(${Math.round(l)}px, ${Math.round(d)}px)`;
  }
  hide() {
    this.el?.remove(), this.el = null;
  }
}
function _s(n) {
  const e = n?.touches?.[0] ?? n?.changedTouches?.[0] ?? n, o = e?.clientX, i = e?.clientY;
  return Number.isFinite(o) && Number.isFinite(i) ? { x: o, y: i } : null;
}
function Eg(n, t, e) {
  const o = n, i = [o[0] - t[0], o[1] - t[1]], s = [o[0] - e[0], o[1] - e[1]], r = Math.sqrt(i[0] * i[0] + i[1] * i[1]) || 1, a = Math.sqrt(s[0] * s[0] + s[1] * s[1]) || 1, c = [i[0] / r, i[1] / r], l = [s[0] / a, s[1] / a], d = [o[0] - 10 * c[0], o[1] - 10 * c[1]], h = [o[0] - 10 * l[0], o[1] - 10 * l[1]], u = [d, o, h];
  return u.every(
    (p) => Number.isFinite(p[0]) && Number.isFinite(p[1])
  ) ? u : null;
}
class nh {
  /**
   * Creates resize/rotate handle management for a node.
   *
   * @param node    - The parent Node instance
   * @param options - Resize/rotate configuration
   */
  constructor(t, e = {}) {
    this.isActive = !1, this._interacting = !1, this._didRotate = !1, this._didResize = !1, this._readout = new eh(), this._cancelled = !1, this._keyPending = !1, this.onGestureKey = (o) => {
      if (o.key !== "Escape" || !this._interacting || !this._rot) return;
      o.preventDefault(), o.stopImmediatePropagation();
      const i = this.node, s = this._rot.angle;
      this._cancelled = !0, this._didRotate = this._didResize = !1, i && (i.options.rotate?.rotationAngle ?? 0) !== s && (i.applyInteractionRotation(s), i.finalizeInteraction(), i.slate?.notifyNodeChanged(i)), this.finish(), i?.slate?.announce?.("Rotate cancelled");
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
    const t = this.node.slate, e = t?.governanceOf?.(this.node) || t?.isHostNarrowed?.(this.node) ? t.capabilitiesOf(this.node) : null, o = !!this.options.resizeEnabled && e?.canResize !== !1, i = !!this.options.rotateEnabled && e?.canRotate !== !1;
    try {
      const s = this.target;
      typeof s.select == "function" && (s.select({
        rotationPoint: e ? i : this.options.rotateEnabled,
        // svg.select.js' default updateHandle divides by the distance between
        // adjacent handle points; when a transient/degenerate bbox makes points
        // coincide (or the screenCTM collapses), that divide-by-zero plots
        // "NaN" polyline points and floods the console (notably on multi-select
        // via the keyboard). This replicates the default L-bracket exactly but
        // guards the division and never plots non-finite points.
        updateHandle: (r, a, c, l) => {
          const d = l[(c - 1 + l.length) % l.length], h = l[(c + 1) % l.length], u = Eg(a, d, h);
          u && r.plot(u);
        },
        // A screen-sized knob with a rotate icon outside the top-right corner,
        // in place of the plugin's 5-unit dot above top-centre.
        createRot: Jl,
        updateRot: Ql
      }), (e ? i : this.options.rotateEnabled) && this.wireKnobKeyboard()), (e ? o || i : this.options.resizeEnabled) && typeof s.resize == "function" && s.resize({
        preserveAspectRatio: this.options.preserveAspectRatio,
        aroundCenter: this.options.aroundCenter,
        grid: this.options.grid ?? 1,
        degree: this.options.degree ?? 0.1
      }), this.styleSelectionUi(), e && this.hideHandles(!o, !i), this.addEventListeners(), this.isActive = !0;
    } catch (s) {
      console.warn("Failed to enable resize/rotate:", s);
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
      ).forEach((s) => {
        s.classList.contains("svg_select_shape") && (s.setAttribute("stroke", "#4A90E2"), s.setAttribute("stroke-width", "1.5"), s.setAttribute("stroke-dasharray", "5 5"), s.setAttribute("stroke-opacity", "0.55")), s.setAttribute("fill", "none"), s.setAttribute("fill-opacity", "0"), s.setAttribute("pointer-events", "none"), s.style.fill = "none", s.style.fillOpacity = "0", s.style.pointerEvents = "none";
      }), e.querySelectorAll(".svg_select_handle").forEach((s) => {
        s.setAttribute("stroke-width", "6"), s.setAttribute("stroke", "#4A90E2"), s.style.pointerEvents = "all";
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
      const o = Ve(this.node?.options.rotate?.rotationAngle ?? 0);
      t.setAttribute("aria-valuenow", String(Math.round(o))), t.setAttribute("aria-valuetext", `${Math.round(o)} degrees`);
    };
    e(), t.addEventListener("focus", () => {
      t.style.outline = "none", t.querySelector("circle")?.setAttribute("stroke", "#1f56b8"), t.querySelector("circle")?.setAttribute("stroke-width", String(2.5 / this.overlayScale()));
    }), t.addEventListener("blur", () => {
      this.commitKeyRotation(), t.__paintKnob?.(), t.querySelector("circle")?.setAttribute("stroke-width", String(1 / this.overlayScale()));
    }), t.addEventListener("keydown", (o) => {
      const i = this.node?.svgGroup?.node;
      if (o.key === "Tab" && !o.shiftKey) {
        i?.focus();
        return;
      }
      if (o.key === "Escape") {
        i?.focus();
        return;
      }
      if (o.key === "Tab") {
        o.preventDefault(), o.stopPropagation();
        const c = this.node?.connectionHandles?.left?.node;
        c?.isConnected && c.getBoundingClientRect().width > 0 ? (c.setAttribute("tabindex", "0"), c.focus()) : i?.focus();
        return;
      }
      const s = this.node?.options.rotate?.rotationAngle ?? 0;
      let r = null;
      const a = o.key === "ArrowRight" || o.key === "ArrowUp" ? 1 : o.key === "ArrowLeft" || o.key === "ArrowDown" ? -1 : 0;
      a ? r = o.shiftKey ? (a > 0 ? Math.floor(s / Tn) + 1 : Math.ceil(s / Tn) - 1) * Tn : Math.round(s) + a : o.key === "Home" && (r = 0), r !== null && (o.preventDefault(), o.stopPropagation(), this.previewKeyRotation(r), e());
    }), t.addEventListener("keyup", (o) => {
      /^Arrow|^Home$/.test(o.key) && this.commitKeyRotation();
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
    e && (e.applyInteractionRotation(Ve(t)), e.finalizeInteraction(), e.slate?.notifyNodeChanged(e), this._keyPending = !0, clearTimeout(this._keyCommitTimer), this._keyCommitTimer = setTimeout(() => this.commitKeyRotation(), 700));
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
    const o = Ve(t);
    e.applyInteractionRotation(o), e.finalizeInteraction();
    const { id: i, options: s, slate: r } = e;
    r?.broadcast?.("onNodeRotated", {
      id: i,
      rotate: s.rotate,
      width: s.width,
      height: s.height,
      x: s.x,
      y: s.y
    }), r?.notifyNodeChanged(e), r?.announce?.(`Rotated to ${Math.round(o)} degrees`);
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
      const o = new DOMPoint(t.x, t.y).matrixTransform(e.inverse());
      return Number.isFinite(o.x) && Number.isFinite(o.y) ? { x: o.x, y: o.y } : null;
    } catch {
      return null;
    }
  }
  /** Keep the selection outline but remove the handles a governed note may not use. */
  hideHandles(t, e) {
    const o = [
      t ? ".svg_select_handle:not(.svg_select_handle_rot)" : "",
      e ? ".svg_select_handle_rot" : ""
    ].filter(Boolean);
    if (o.length)
      try {
        const i = this.target.node;
        (i.ownerSVGElement || i).querySelectorAll(o.join(", ")).forEach((r) => {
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
      const e = t.detail.handler, o = t.detail.event.detail.event;
      e.preserveAspectRatio = !!(this.options.preserveAspectRatio || o.shiftKey);
      const i = this.node.options, s = this.target.bbox();
      if (this._start = {
        x: i.x ?? 0,
        y: i.y ?? 0,
        width: i.width ?? 0,
        height: i.height ?? 0,
        angle: i.rotate?.rotationAngle ?? 0,
        localX: s.x,
        localY: s.y
      }, this._rot = void 0, t.detail.event?.type === "rot") {
        const a = _s(o), c = a && this.toWorld(a);
        c && (this._rot = {
          angle: i.rotate?.rotationAngle ?? 0,
          centre: { x: (i.x ?? 0) + (i.width ?? 0) / 2, y: (i.y ?? 0) + (i.height ?? 0) / 2 },
          grab: c
        }), document.documentElement.style.cursor = gr, window.addEventListener("keydown", this.onGestureKey, !0), this.knobElement()?.setAttribute("data-state", "active"), this.knobElement()?.__paintKnob?.();
      }
      this._interacting = !0, this._didRotate = this._didResize = !1, this.node.disableConnectionHandles();
      const r = this.target.remember("_selectHandler")?.getHandlePoints(s);
      r && queueMicrotask(() => {
        e.points = r;
      });
    }), this.target.on("resize.resizerotate", (t) => {
      const { box: e, angle: o, eventType: i } = t.detail ?? {};
      if (this._cancelled) {
        t.preventDefault();
        return;
      }
      const s = this._start;
      if (!(!s || !e)) {
        if (t.preventDefault(), this.node.slate?.frameGestureStart?.("resize"), i === "rot") {
          const r = t.detail?.event, a = _s(r), c = a && this.toWorld(a);
          let l = null;
          if (this._rot && c ? l = bg(this._rot.angle, this._rot.centre, this._rot.grab, c, {
            shift: !!r?.shiftKey,
            coarse: typeof r?.type == "string" && r.type.startsWith("touch")
          }) : Number.isFinite(o) && o && (l = yr((this.node.options.rotate?.rotationAngle ?? 0) + o)), l === null) return;
          this._didRotate = !0, l !== (this.node.options.rotate?.rotationAngle ?? 0) && this.node.applyInteractionRotation(l), a && this._readout.show(l, a.x, a.y, typeof r?.type == "string" && r.type.startsWith("touch")), this.options.onRotate?.(t);
        } else {
          this._didResize = !0, this.node.backgroundRect.move(e.x, e.y), this.node.resizeTarget?.move(e.x, e.y), this.node.setSize(e.width, e.height);
          const r = this.node.options.width ?? e.width, a = this.node.options.height ?? e.height, c = e.x - s.localX + (r - s.width) / 2, l = e.y - s.localY + (a - s.height) / 2, d = s.angle * Math.PI / 180;
          this.node.options.x = s.x + (s.width - r) / 2 + Math.cos(d) * c - Math.sin(d) * l, this.node.options.y = s.y + (s.height - a) / 2 + Math.sin(d) * c + Math.cos(d) * l, this.node.svgGroup.fire("transform");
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
    const { id: e, options: o, slate: i } = this.node;
    (this._didRotate || this._didResize) && (this.node.finalizeInteraction(), this._didRotate && i?.announce?.(`Rotated to ${Math.round(Ve(o.rotate?.rotationAngle ?? 0))} degrees`), i?.broadcast?.(this._didRotate ? "onNodeRotated" : "onNodeResized", {
      id: e,
      rotate: o.rotate,
      width: o.width,
      height: o.height,
      x: o.x,
      y: o.y,
      ...!this._didRotate && { vectorPath: o.vectorPath }
    })), i?.getSelectedNodes().includes(this.node) && this.node.enableConnectionHandles(), this._didRotate = this._didResize = !1, i?.frameGestureEnd?.("resize");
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
typeof window < "u" && (window.SVG = ri);
function Mg(n, t) {
  const e = Math.max(1, Number(t) || 1);
  return n === "dashed" ? `${e * 4} ${e * 3}` : n === "dotted" ? `0.1 ${e * 2.5}` : null;
}
class oh {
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
    }, console.log("CONNECTOR_DEBUG: Created connector for node", this.node.id);
  }
  /** Enable the connector, making connection handles available. */
  enable() {
    if (!this.isActive)
      try {
        console.log("CONNECTOR_DEBUG: Enabling connector for node", this.node.id), this.node.svgGroup.connectable || (console.warn(
          "CONNECTOR_DEBUG: svg.connectable.js not available - may need SVG.js 3+ compatibility update"
        ), console.warn(
          "CONNECTOR_DEBUG: Connector functionality will be limited until svg.connectable.js is updated"
        )), this.ensureContainers(), this.isActive = !0, console.log("CONNECTOR_DEBUG: Connector enabled for node", this.node.id);
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to enable connector:", t);
      }
  }
  /** Disable the connector and remove all connections. */
  disable() {
    if (this.isActive)
      try {
        console.log(
          "CONNECTOR_DEBUG: Disabling connector for node",
          this.node.id
        ), this.disconnectAll(), this.isActive = !1, console.log("CONNECTOR_DEBUG: Connector disabled for node", this.node.id);
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to disable connector:", t);
      }
  }
  destroy() {
    this.disable(), this.connections.clear();
  }
  ensureContainers() {
    this.options.lineContainer || (this.slate.linesContainer || (this.slate.linesContainer = this.slate.canvas.group(), console.log("CONNECTOR_DEBUG: Created global lines container")), this.options.lineContainer = this.slate.linesContainer), this.options.markerContainer || (this.slate.markersContainer || (this.slate.markersContainer = this.slate.canvas.group(), console.log("CONNECTOR_DEBUG: Created global markers container")), this.options.markerContainer = this.slate.markersContainer);
  }
  connectTo(t, e = {}) {
    if (!this.isActive)
      return console.warn(
        "CONNECTOR_DEBUG: Connector not enabled for node",
        this.node.id
      ), null;
    try {
      console.log(
        "CONNECTOR_DEBUG: Connecting",
        this.node.id,
        "to",
        t.id
      );
      const o = e.connectionId || `${this.node.id}->${t.id}`;
      if (this.connections.has(o))
        return console.warn(
          "CONNECTOR_DEBUG: Connection already exists:",
          o
        ), this.connections.get(o);
      if (!this.node.svgGroup.connectable)
        return console.error(
          "CONNECTOR_DEBUG: svg.connectable.js not properly loaded or incompatible with SVG.js 3+"
        ), null;
      const i = e, s = {
        bezier: "curved",
        curved: "curved",
        orthogonal: "orthogonal",
        straight: "straight",
        linear: "straight"
      }, r = i.lineType ? s[i.lineType] || "curved" : this.options.type, a = i.showParentArrow != null ? i.showParentArrow ? this.options.markerSource || "arrow" : "null" : this.options.markerSource, c = i.showChildArrow != null ? i.showChildArrow ? this.options.markerTarget || "arrow" : "null" : this.options.markerTarget, l = this.node.svgGroup.connectable(
        {
          container: this.options.lineContainer,
          markers: this.options.markerContainer,
          type: r,
          color: i.lineColor || this.options.color,
          strokeWidth: i.lineWidth || this.options.strokeWidth,
          sourceAttach: this.options.sourceAttach,
          targetAttach: this.options.targetAttach,
          markerSource: a,
          markerTarget: c,
          showHandles: this.options.showHandles,
          curveRadius: this.options.curveRadius,
          lineCurviness: i.lineCurviness,
          lineCurveType: i.lineCurveType,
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
        "data-connection-id": o,
        "data-source-node-id": this.node.id,
        "data-target-node-id": t.id
      });
      const d = (u) => this.slate.governanceOf?.(u)?.capabilities?.canConnect === !1;
      d(this.node) && d(t) && (l.connector?.attr?.({ "pointer-events": "none", "data-governed": "line" }), l.hitArea?.attr?.({ "pointer-events": "none" }), l.hitArea?.node?.style && (l.hitArea.node.style.cursor = ""), l.setHandleVisibility?.(!1));
      const h = {
        id: o,
        source: this.node,
        target: t,
        connectable: l,
        lineColor: e.lineColor || this.options.defaultLineColor,
        lineWidth: e.lineWidth || this.options.defaultLineWidth,
        ...e
      };
      h.lineColor && l.setLineColor && l.setLineColor(h.lineColor), this.applyLineAppearance(l, h), l.labelAt = h.labelPosition, h.label && l.setLabel && l.setLabel(h.label), this.connections.set(o, h), this.slate.keepLinesUnderNotes?.();
      try {
        this.slate.markersContainer?.front?.();
      } catch {
      }
      if (l.onEndpointChange = (u) => this.handleEndpointChange(h, u), t.connector) {
        const u = `${t.id}<-${o}`;
        t.connector.connections.set(u, h);
      }
      return console.log("CONNECTOR_DEBUG: Successfully connected", o), l.onLineClick = () => {
        this.node.slate?.isReadOnly?.() || this.showLineCog(h, l, t.id);
      }, this.wireHandleReveal(l), this.options.onConnect?.(h), h;
    } catch (o) {
      return console.error("CONNECTOR_DEBUG: Failed to create connection:", o), console.error(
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
  connectToPoint(t, e, o = {}) {
    this.isActive || this.enable();
    const i = this.options.lineContainer || this.slate.canvas;
    if (!i) return null;
    const s = i.rect(1, 1).move(t.x - 0.5, t.y - 0.5).fill("none").opacity(0);
    s._isPhantomRect = !0;
    const r = { id: e, svgGroup: s, _isFloating: !0 }, a = this.connectTo(r, o);
    return a && (a._phantom = s), a;
  }
  disconnectFrom(t) {
    const e = `${this.node.id}->${t.id}`, o = [...this.connections.entries()].filter(([, s]) => s.source === this.node && s.target?.id === t.id).map(([s]) => s);
    if (o.length === 0) return this.disconnectById(e);
    let i = !1;
    for (const s of o) i = this.disconnectById(s) || i;
    return i;
  }
  disconnectById(t) {
    try {
      const e = this.connections.get(t);
      if (!e)
        return console.warn("CONNECTOR_DEBUG: Connection not found:", t), !1;
      console.log("CONNECTOR_DEBUG: Disconnecting", t);
      try {
        e.connectable?.remove ? e.connectable.remove() : (e.connectable?.connector?.remove?.(), e.connectable?.hitArea?.remove?.()), e._phantom?.remove?.();
      } catch {
      }
      if (this.connections.delete(t), e.target && e.target.connector) {
        const o = `${e.target.id}<-${t}`;
        e.target.connector.connections.delete(o);
      }
      return console.log("CONNECTOR_DEBUG: Successfully disconnected", t), this.options.onDisconnect?.(e), !0;
    } catch (e) {
      return console.error("CONNECTOR_DEBUG: Failed to disconnect:", e), !1;
    }
  }
  disconnectAll() {
    console.log(
      "CONNECTOR_DEBUG: Disconnecting all connections for node",
      this.node.id
    );
    const t = Array.from(this.connections.keys());
    for (const e of t)
      this.disconnectById(e);
  }
  getConnections() {
    return Array.from(this.connections.values());
  }
  getConnection(t) {
    const e = `${this.node.id}->${t}`;
    return this.connections.get(e) || [...this.connections.values()].find((o) => o.source === this.node && o.target?.id === t) || null;
  }
  updateConnection(t, e) {
    try {
      const o = this.connections.get(t);
      if (!o)
        return console.warn(
          "CONNECTOR_DEBUG: Connection not found for update:",
          t
        ), !1;
      Object.assign(o, e);
      const i = o.connectable;
      if (i) {
        if (e.lineColor != null && i.setConnectorColor && i.setConnectorColor(e.lineColor), e.lineWidth != null && i.setStrokeWidth && i.setStrokeWidth(e.lineWidth), this.applyLineAppearance(i, o), e.label != null && i.setLabel && i.setLabel(e.label), "labelPosition" in e && (i.labelAt = e.labelPosition, i.positionLabel && i.positionLabel()), e.lineType != null && i.setType) {
          const s = {
            bezier: "curved",
            curved: "curved",
            orthogonal: "orthogonal",
            straight: "straight",
            linear: "straight"
          };
          i.setType(s[e.lineType] || "curved");
        }
        if (e.lineCurviness != null && (i.lineCurviness = e.lineCurviness), e.lineCurveType != null && (i.lineCurveType = e.lineCurveType, i.update?.()), e.showParentArrow != null || e.showChildArrow != null) {
          const s = e.showParentArrow ?? o.showParentArrow ? "arrow" : "null", r = e.showChildArrow ?? o.showChildArrow ?? !0 ? "arrow" : "null";
          i.setMarker?.(s, r);
        }
        i.update?.();
      }
      return console.log("CONNECTOR_DEBUG: Updated connection", t), !0;
    } catch (o) {
      return console.error("CONNECTOR_DEBUG: Failed to update connection:", o), !1;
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
    const e = this.slate?.nodes?.allNodes ?? [], o = /* @__PURE__ */ new Set();
    for (const s of e)
      for (const r of s?.relationships?.getAssociations?.() ?? [])
        r?.parentId && o.add(r.parentId), r?.childId && o.add(r.childId);
    const i = [];
    for (const s of e) {
      if (!s || s === this.node || s === t) continue;
      const r = s.options || {};
      if (r.isComment || r.hidden) continue;
      const a = Number(r.width), c = Number(r.height);
      !(a > 0) || !(c > 0) || i.push({ x: Number(r.x) || 0, y: Number(r.y) || 0, width: a, height: c, ...r.groupId && { group: String(r.groupId) }, ...r.groupId && o.has(r.id) && { linked: !0 } });
    }
    return i;
  }
  /** Apply v1 line opacity/effect fields to the visible connector path. */
  applyLineAppearance(t, e) {
    const o = t?.connector;
    if (o?.attr && (o.attr(
      "stroke-dasharray",
      Mg(e.lineDash, e.lineWidth || this.options.strokeWidth || 3)
    ), o.attr("stroke-linecap", e.lineDash === "dotted" ? "round" : null), e.lineOpacity != null && o.attr("stroke-opacity", e.lineOpacity), e.lineEffect !== void 0)) {
      const i = {
        dropShadow: "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))",
        postItNote: "drop-shadow(0 4px 2px rgba(0,0,0,0.5))",
        blur: "blur(2px)",
        pencil: "url(#sb-pencil-filter)"
      };
      o.attr("filter", i[e.lineEffect] || null);
    }
  }
  /**
   * Edge-pin mode: pin (or unpin with null) a connection's endpoint to a
   * normalized local anchor {x,y} in 0..1 on the source or target node.
   * A pinned endpoint stays on that point and rotates with the node; null
   * restores auto-flow (nearest-edge). Re-solves immediately.
   */
  setConnectionAnchor(t, e, o) {
    const i = this.getConnection(t);
    return i ? (e === "source" ? i.sourceAnchor = o : i.targetAnchor = o, i.connectable?.setAttachmentAnchor?.(e, o), !0) : !1;
  }
  // ─── A line's ends (see LineEnds.ts) ─────────────────────────────
  /** Whether an end of one of this note's lines follows its note, is pinned to a spot on its edge, or is free. */
  endState(t, e) {
    const o = this.connections.get(t), i = o?.connectable;
    return i ? (e === "source" ? i.source : i.target)?._isPhantomRect || e === "target" && o._phantom ? "free" : (e === "source" ? i.sourceAnchor : i.targetAnchor) ? "pinned" : "follow" : null;
  }
  /**
   * Where an end is on its note now, as an anchor: read from the line as drawn,
   * so pinning an end that follows keeps it exactly where it is. Null for a free end.
   */
  currentAnchor(t, e) {
    const o = this.connections.get(t);
    if (!o || this.endState(t, e) === "free") return null;
    const s = (e === "source" ? o.source : o.target)?.options || {}, r = e === "source" ? o.connectable?.sourceAnchor : o.connectable?.targetAnchor;
    if (r) return { x: r.x, y: r.y };
    try {
      const a = o.connectable?.connector?.node, c = a.getTotalLength(), l = a.getPointAtLength(e === "source" ? 0 : c), d = Yn(
        { x: s.x || 0, y: s.y || 0, width: s.width || 1, height: s.height || 1, rotation: s.rotate?.rotationAngle || 0 },
        { x: l.x, y: l.y }
      );
      return Un(d);
    } catch {
      return o.connectable?.getCurrentAnchor?.(e) ?? null;
    }
  }
  /**
   * Pin an end where it is now ("pinned"), at a given spot ({x, y}), or let it
   * follow its note ("follow"). Saved on the line, shared and undoable, like
   * every line property. False for a free end or a line this note does not hold.
   */
  setEnd(t, e, o) {
    const i = this.connections.get(t), s = i?.source;
    if (!i || s !== this.node || this.endState(t, e) === "free") return !1;
    const r = o === "follow" ? null : o === "pinned" ? this.currentAnchor(t, e) : Un(o), a = e === "source" ? "sourceAnchor" : "targetAnchor";
    return s.relationships?.applyLineProperty(i.id, a, r), this.slate.broadcast?.("onLinePropertiesChanged", { id: s.id, associationId: i.id, prop: a, val: r }), this.describeHandles(i), this.slate.scheduleSelectionFrame?.(), !0;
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
    const { which: o, targetNodeId: i, isPhantom: s, point: r } = e;
    setTimeout(() => {
      try {
        this.applyEndDrop(t, o, s ? null : i, r);
      } catch (a) {
        console.warn("CONNECTOR_DEBUG: endpoint change → model failed:", a);
      }
    }, 0);
  }
  applyEndDrop(t, e, o, i) {
    const s = this.slate, r = t.source, a = r?.relationships, c = a?.getAssociations?.().find((_) => _.id === t.id);
    if (!a || !c) return;
    const l = c.id, d = o ? s.nodes?.one?.(o) : null, h = () => {
      a.redraw?.(l), this.reselect(r.id, l);
    }, u = (_) => {
      if (!i) return null;
      const A = _.options || {}, w = Yn(
        { x: A.x || 0, y: A.y || 0, width: A.width || 1, height: A.height || 1, rotation: A.rotate?.rotationAngle || 0 },
        i
      );
      return ci(w.x, w.y);
    };
    if (d && (s.capabilitiesOf?.(d)?.canConnect === !1 || !d.relationships)) return h();
    const f = !!c.targetPoint, { parent: p, child: m, ...g } = c;
    if (e === "target") {
      if (!d)
        return i ? (a.removeAssociation(l), a.addFloatingAssociation(
          { x: Math.round(i.x * 100) / 100, y: Math.round(i.y * 100) / 100 },
          { ...g, childId: f ? c.childId : void 0, targetAnchor: null }
        ), this.reselect(r.id, l)) : h();
      if (d.id === r.id) return h();
      const _ = u(d);
      if (!f && d.id === c.childId)
        return a.applyLineProperty(l, "targetAnchor", _), s.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: l, prop: "targetAnchor", val: _ }), h();
      const { targetPoint: A, ...w } = g;
      return a.removeAssociation(l), a.addAssociation(d, { ...w, childId: d.id, targetAnchor: _ }), this.reselect(r.id, l);
    }
    if (!d) {
      if (!i || f) return h();
      const _ = s.nodes?.one?.(c.childId);
      return _?.relationships ? (a.removeAssociation(l), _.relationships.addFloatingAssociation(
        { x: Math.round(i.x * 100) / 100, y: Math.round(i.y * 100) / 100 },
        { ...Hl(g), parentId: _.id, childId: void 0 }
      ), this.reselect(_.id, l)) : h();
    }
    if (!f && d.id === c.childId) return h();
    const y = u(d);
    if (d.id === r.id)
      return a.applyLineProperty(l, "sourceAnchor", y), s.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: l, prop: "sourceAnchor", val: y }), h();
    a.removeAssociation(l);
    const b = { ...g, parentId: d.id, sourceAnchor: y };
    if (f) d.relationships.addFloatingAssociation(c.targetPoint, b);
    else {
      const _ = s.nodes?.one?.(c.childId);
      if (!_) return;
      d.relationships.addAssociation(_, b);
    }
    this.reselect(d.id, l);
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
    const o = t.connectable, i = (s) => {
      const r = String(s?.options?.text ?? "").replace(/\s+/g, " ").trim();
      return r ? `“${r.length > 40 ? r.slice(0, 39) + "…" : r}”` : "its note";
    };
    for (const s of ["source", "target"]) {
      const a = (s === "source" ? o?.sourceHandle : o?.targetHandle)?.element?.node;
      if (!a) continue;
      const c = this.endState(t.id, s), l = s === "source" ? "Start of the line" : "End of the line", d = i(s === "source" ? t.source : t.target), h = c === "free" ? `${l}: free, on no note` : c === "pinned" ? `${l}: pinned to a spot on ${d}` : `${l}: follows ${d}`, u = c === "free" ? "Drag it onto a note to attach it there." : c === "pinned" ? "Arrow keys move it along the edge; Enter lets it follow the note again. Drag it onto a note's middle to follow, onto empty canvas to leave it free." : "Enter pins it where it is; the arrow keys pin it and move it along the edge. Drag it onto a note's edge to pin it there, or onto empty canvas to leave it free.";
      a.setAttribute("role", "button"), a.setAttribute("tabindex", e ? "0" : "-1"), a.setAttribute("aria-label", h);
      let f = a.querySelector("title");
      f || (f = document.createElementNS("http://www.w3.org/2000/svg", "title"), a.appendChild(f)), f.textContent = `${h}. ${u}`, !a._sbEndKeys && (a._sbEndKeys = !0, a.addEventListener("keydown", (p) => {
        const m = s, g = this.connections.get(t.id);
        if (!g) return;
        const y = p.key, b = this.endState(g.id, m);
        if (y === "Enter" || y === " ") {
          if (b === "free") return;
          this.setEnd(g.id, m, b === "pinned" ? "follow" : "pinned");
        } else if (y.startsWith("Arrow")) {
          if (b === "free") return;
          const _ = this.currentAnchor(g.id, m);
          if (!_) return;
          this.setEnd(g.id, m, jm(_, y, p.shiftKey ? vs / 5 : vs));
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
    ), o = () => [t.sourceHandle?.glyph, t.targetHandle?.glyph].filter((r) => r && r.node), i = (r) => {
      [...e(), ...o()].forEach((a) => {
        r ? a.node.classList.add("connector-handle--revealed") : !t._handlesPinned && !t._handlesDragging && a.node.classList.remove("connector-handle--revealed");
      });
    };
    t._revealHandles = i;
    const s = () => e().forEach((r) => {
      r._revealArmed || (r._revealArmed = !0, r.on?.("mouseenter", () => i(!0)), r.on?.("mouseleave", () => i(!1)), r.on?.("dragstart", () => {
        t._handlesDragging = !0, i(!0);
      }), r.on?.("dragend", () => {
        t._handlesDragging = !1, t._handlesPinned || i(!1);
      }));
    });
    [t.hitArea, t.connector].forEach((r) => {
      r?.on?.("mouseenter", () => {
        i(!0), s();
      }), r?.on?.("mouseleave", () => i(!1));
    });
  }
  showLineCog(t, e, o) {
    const i = this.slate;
    i.clearLineCog?.();
    const s = e?.connector;
    let r, a;
    try {
      const _ = s.bbox();
      r = _.cx, a = _.cy;
    } catch {
      return;
    }
    const c = i.markersContainer || i.canvas;
    if (!c) return;
    if (i.hostDrawsToolbar?.()) {
      this.selectLineConnectable(e), i.setSelectedLine?.(this.node, t.id, o, e), this.describeHandles(t);
      return;
    }
    const l = 15, d = 6, h = "#5b6472", u = [
      {
        key: "delete",
        color: "#e5484d",
        onClick: () => {
          this.node.relationships?.removeAssociation?.(o), i.clearLineCog?.();
        }
      }
    ];
    typeof i.options?.events?.onLineMenuRequested == "function" && u.push({
      key: "cog",
      color: h,
      onClick: () => this.openLinePane(t, e, o)
    });
    const f = u.length, p = l * 2 + d, m = f * (l * 2) + (f - 1) * d, g = r - m / 2 + l, y = c.group().addClass("line-cog").addClass("line-toolbar");
    y.rect(m + 14, l * 2 + 10).radius((l * 2 + 10) / 2).center(r, a).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 });
    const b = this.node.constructor;
    u.forEach((_, A) => {
      const w = g + A * p, v = y.group().addClass(`line-tool-${_.key}`);
      v.circle(l * 2).center(w, a).fill("#ffffff").attr("fill-opacity", 1e-3), b.drawToolIcon?.(v, _.key, w, a, _.color), v.attr("pointer-events", "all");
      try {
        v.node.style.cursor = "pointer";
      } catch {
      }
      v.on("mousedown", (x) => x.stopPropagation?.()), v.on("click", (x) => {
        x.stopPropagation?.(), _.onClick();
      });
    }), y.attr("pointer-events", "all"), i._activeLineCog = y, this.selectLineConnectable(e), i.setSelectedLine?.(this.node, t.id, o, e), this.describeHandles(t);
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
  openLinePane(t, e, o) {
    const i = this.node.slate?.options?.events;
    if (!i?.onLineMenuRequested) return;
    const s = this.node.relationships, r = s?.associations?.find((a) => a.childId === o) ?? s?.getAssociation?.(o) ?? t;
    i.onLineMenuRequested(this.node, r, (a = {}) => {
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
    this.options = { ...this.options, ...t }, console.log("CONNECTOR_DEBUG: Updated options for node", this.node.id);
  }
}
function Ss(n, t, e) {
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
const Tg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createDefaultAssociation: Ss
}, Symbol.toStringTag, { value: "Module" }));
class ih {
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
    const o = Ss(this.node.id, t.id, e), i = this.node.slate;
    return i?.capabilitiesOf?.(this.node).canConnect === !1 || i?.capabilitiesOf?.(t).canConnect === !1 || (e?.id || (o.id = this.unusedId(o.id)), this.assocMap.set(o.id, o), this.renderAssociation(o, t), this.node.slate?.broadcast?.("addRelationship", { ...o }), console.log(
      "RELATIONSHIP_DEBUG: Added association",
      o.id,
      "from",
      this.node.id,
      "to",
      t.id
    )), o;
  }
  /**
   * Remove a specific association by child node ID.
   */
  removeAssociation(t) {
    const e = this.assocMap.get(t), o = e ? [e] : Array.from(this.assocMap.values()).filter(
      (i) => i.childId === t
    );
    if (o.length === 0)
      return console.warn(
        "RELATIONSHIP_DEBUG: Association not found:",
        t
      ), !1;
    for (const i of o)
      this.node.connector && this.node.connector.disconnectById(i.id), this.assocMap.delete(i.id), console.log("RELATIONSHIP_DEBUG: Removed association", i.id), this.node.slate?.broadcast?.("removeRelationship", {
        parentId: this.node.id,
        childId: i.childId,
        id: i.id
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
  applyLineProperty(t, e, o) {
    let i = this.assocMap.get(t);
    if (!i) {
      for (const r of this.assocMap.values())
        if (r.id === t) {
          i = r;
          break;
        }
    }
    if (!i) return !1;
    const s = i.id;
    if (i[e] = o, e === "sourceAnchor" || e === "targetAnchor") {
      const r = e === "sourceAnchor" ? "source" : "target";
      this.node.connector?.getConnections?.().find((c) => c.id === s)?.connectable?.setAttachmentAnchor?.(r, o);
    } else
      this.node.connector?.updateConnection(s, { [e]: o });
    return !0;
  }
  /**
   * Update all associations with new options (e.g., line color change).
   */
  updateAssociationsWith(t) {
    for (const [e, o] of this.assocMap)
      Object.assign(o, t), this.node.connector && this.node.connector.updateConnection(o.id, {
        lineColor: o.lineColor,
        lineWidth: o.lineWidth,
        lineOpacity: o.lineOpacity,
        lineEffect: o.lineEffect,
        lineDash: o.lineDash
      });
  }
  /**
   * Refresh all visual connections (e.g., after drag/move).
   * Called during node drag to update connector positions.
   */
  refresh() {
    console.log(
      "RELATIONSHIP_DEBUG: Refreshing associations for",
      this.node.id
    );
  }
  /**
   * Refresh only this node's own relationships (as parent).
   * Used by Invoker when line color changes.
   */
  refreshOwnRelationships() {
    for (const [t, e] of this.assocMap)
      if (this.slate.nodes.one(e.childId) && this.node.connector) {
        const i = `${this.node.id}->${e.childId}`;
        this.node.connector.updateConnection(i, {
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
    const e = this.slate?.nodes?.allNodes || [], o = (s) => this.assocMap.has(s) || e.some((r) => r && r !== this.node && r.relationships !== this && r.relationships?.hasAssociationId?.(s));
    if (!o(t)) return t;
    let i = 2;
    for (; o(`${t}~${i}`); ) i++;
    return `${t}~${i}`;
  }
  renderAssociation(t, e) {
    if (!this.node.connector) return;
    this.node.connector.isEnabled() || this.node.connector.enable();
    const o = {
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
        o
      );
      return;
    }
    e && this.node.connector.connectTo(e, o);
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
    const o = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, i = Ss(this.node.id, o, {
      ...e,
      parentId: this.node.id,
      childId: o,
      targetPoint: t,
      // A free end is on no note, so it is not pinned to one.
      targetAnchor: null
    });
    return e?.id || (i.id = this.unusedId(i.id)), this.assocMap.set(i.id, i), this.renderAssociation(i, null), this.node.slate?.broadcast?.("addRelationship", { ...i }), i;
  }
}
class sh {
  constructor(t) {
    this.patternElement = null, this.imageUrl = "", this.origWidth = 0, this.origHeight = 0, this.preserveAspectRatio = !0, this.node = t;
  }
  /**
   * Set an image fill on the node's background.
   *
   * Uses SVG pattern fills for proper scaling within the shape.
   */
  set(t, e, o, i = !0) {
    this.imageUrl = t, this.origWidth = e || this.node.options.width || 100, this.origHeight = o || this.node.options.height || 60, this.preserveAspectRatio = this.node.options.imageFit === "cover" ? !1 : i, this.node.options.image = t, this.node.options.imageOrigWidth = this.origWidth, this.node.options.imageOrigHeight = this.origHeight, this.render();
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
        const e = this.origWidth || this.node.options.width || 100, o = this.origHeight || this.node.options.height || 60, i = this.node.svgGroup.root();
        if (!i) return;
        let s = i.defs();
        this.patternElement = s.pattern(e, o, (r) => {
          r.image(this.imageUrl).size(e, o).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        }).attr("patternUnits", "objectBoundingBox").attr("viewBox", `0 0 ${e} ${o}`).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice").attr("width", "100%").attr("height", "100%"), t.fill(this.patternElement), console.log(
          "IMAGES_DEBUG: Set image fill for",
          this.node.id,
          "url:",
          this.imageUrl
        );
      } catch (e) {
        console.error("IMAGES_DEBUG: Failed to set image:", e);
      }
  }
}
const Ng = 10, Oi = (n) => {
  const t = n?.options || {};
  return { x: t.x || 0, y: t.y || 0, width: t.width || 1, height: t.height || 1, rotation: t.rotate?.rotationAngle || 0 };
};
function Ca(n, t, e, o) {
  const s = document.elementFromPoint(t, e)?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
  if (s) return n.nodes?.one?.(s) ?? null;
  for (const r of n.nodes?.allNodes || []) {
    if (!r || r.id === o) continue;
    const a = n.element?.querySelector?.(`[data-node-id="${CSS.escape(r.id)}"]`)?.getBoundingClientRect?.();
    if (a && t >= a.left && t <= a.right && e >= a.top && e <= a.bottom) return r;
  }
  return null;
}
function Og(n, t) {
  n._lineTool?.cancel?.();
  const e = n.canvas;
  if (!e || !t?.relationships || n.isReadOnly?.() || n.isCommentOnly?.() || t.options?.isLocked || n.capabilitiesOf?.(t)?.canConnect === !1)
    return Promise.resolve({ result: "cancelled" });
  const o = n.markersContainer || e, i = o.path("M 0 0").fill("none").stroke({ color: "#1f6feb", width: 2.5, dasharray: "7,5", linecap: "round" }).addClass("line-tool-preview").attr("pointer-events", "none"), s = o.group().addClass("line-tool-tip").attr("pointer-events", "none");
  s.circle(20).center(0, 0).fill("#ffffff").attr("fill-opacity", 0.9), s.polygon("0,-8 8,0 0,8 -8,0").fill("#ffffff").stroke({ color: "#1f6feb", width: 2.5, linejoin: "round" }), s.hide();
  try {
    n.markersContainer?.front?.();
  } catch {
  }
  const r = n.element ?? e.node?.parentElement ?? null;
  r?.setAttribute?.("data-line-tool", "on");
  let a = null;
  const c = (l) => {
    if (a !== l) {
      try {
        a?.backgroundRect?.attr?.({ "stroke-dasharray": null });
      } catch {
      }
      a = l;
      try {
        l?.backgroundRect?.attr?.({ "stroke-dasharray": "8,4" });
      } catch {
      }
    }
  };
  return new Promise((l) => {
    let d = !1;
    const h = ["mousedown", "mouseup", "click", "pointerup", "touchstart", "touchend"];
    let u = !1, f = null;
    const p = () => {
      u = !1, f && clearTimeout(f), f = null, h.forEach((E) => window.removeEventListener(E, b, !0));
    }, m = (E) => {
      if (!d) {
        d = !0, c(null), window.removeEventListener("pointermove", A, !0), window.removeEventListener("pointerdown", k, !0), window.removeEventListener("pointerup", C, !0), window.removeEventListener("pointercancel", M, !0), window.removeEventListener("keydown", I, !0);
        try {
          i.remove(), s.remove();
        } catch {
        }
        r?.removeAttribute?.("data-line-tool"), n._lineTool === R && (n._lineTool = null), u || p(), l(E);
        try {
          E.associationId && E.nodeId && n.selectLine?.(E.nodeId, E.associationId), n.options?.events?.onLineToolChanged?.(!1);
        } catch (T) {
          console.warn("LINE_TOOL: after drawing", T);
        }
      }
    }, g = e.root?.()?.node ?? e.node ?? null, y = (E) => {
      const T = E.target;
      return !T || typeof T.nodeType != "number" ? !1 : !!g?.contains(T) || !!r?.contains(T);
    }, b = (E) => {
      u && (y(E) && (E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation?.()), E.type === "click" ? p() : (E.type === "pointerup" || E.type === "mouseup" || E.type === "touchend") && (f && clearTimeout(f), f = setTimeout(p, 350)));
    }, _ = () => !n._destroyed && !t._removed && n.nodes?.one?.(t.id) === t, A = (E) => {
      if (!_()) return m({ result: "cancelled" });
      if (v && E.pointerId === v.id && Math.hypot(E.clientX - v.x, E.clientY - v.y) > Ng && (v = null), !y(E)) return;
      const T = e.point(E.clientX, E.clientY), P = Ca(n, E.clientX, E.clientY, t.id), N = P && P.id !== t.id && n.capabilitiesOf?.(P)?.canConnect !== !1 ? P : null;
      c(N);
      const D = Gl(Oi(t), Fl(Oi(t), T));
      i.plot(`M ${D.x} ${D.y} L ${T.x} ${T.y}`), N ? s.hide() : s.show().attr("transform", `translate(${T.x},${T.y})`);
    }, w = /* @__PURE__ */ new Set();
    let v = null;
    const x = (E) => E.pointerType === "touch" || E.pointerType === "pen", S = (E) => {
      try {
        if (!_()) return m({ result: "cancelled" });
        O(E);
      } catch (T) {
        console.warn("LINE_TOOL: press failed", T), m({ result: "cancelled" });
      }
    }, k = (E) => {
      if (!x(E)) return S(E);
      y(E) && (E.isPrimary && w.clear(), w.add(E.pointerId), v = w.size === 1 ? { id: E.pointerId, x: E.clientX, y: E.clientY } : null);
    }, C = (E) => {
      x(E) && (w.delete(E.pointerId), !(!v || v.id !== E.pointerId) && (v = null, S(E)));
    }, M = (E) => {
      w.delete(E.pointerId), v?.id === E.pointerId && (v = null);
    }, O = (E) => {
      if (!y(E) || E.button !== void 0 && E.button !== 0 && E.pointerType === "mouse") return;
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), u = !0, h.forEach((D) => window.addEventListener(D, b, !0));
      const T = e.point(E.clientX, E.clientY), P = Ca(n, E.clientX, E.clientY, t.id);
      if (P && P.id === t.id) return m({ result: "cancelled" });
      if (P) {
        if (n.capabilitiesOf?.(P)?.canConnect === !1) return;
        const D = Yn(Oi(P), T), G = ci(D.x, D.y), H = t.relationships.addAssociation(P, G ? { targetAnchor: G } : void 0), F = t.relationships.hasAssociationId?.(H?.id);
        return m(F ? { result: "connected", associationId: H.id, nodeId: t.id } : { result: "cancelled" });
      }
      const N = t.relationships.addFloatingAssociation({ x: Math.round(T.x), y: Math.round(T.y) });
      m({ result: "free", associationId: N.id, nodeId: t.id });
    }, I = (E) => {
      E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), m({ result: "cancelled" }));
    }, R = { nodeId: t.id, cancel: () => m({ result: "cancelled" }) };
    n._lineTool = R, window.addEventListener("pointermove", A, !0), window.addEventListener("pointerdown", k, !0), window.addEventListener("pointerup", C, !0), window.addEventListener("pointercancel", M, !0), window.addEventListener("keydown", I, !0), n.options?.events?.onLineToolChanged?.(!0);
  });
}
const Nn = 2 * Math.PI;
function Ct(n, t) {
  return { x: n, y: t };
}
function Vt(n, t, e) {
  return Ct(n.x + (t.x - n.x) * e, n.y + (t.y - n.y) * e);
}
function On(n, t, e, o) {
  return { kind: "cubic", start: n, first: t, second: e, end: o };
}
function An(n, t) {
  return On(n, n, t, t);
}
function Rg(n, t, e, o, i, s, r) {
  if (e = Math.abs(e), o = Math.abs(o), !e || !o || n.x === t.x && n.y === t.y) return An(n, t);
  const a = i * Math.PI / 180, c = Math.cos(a), l = Math.sin(a), d = (n.x - t.x) / 2, h = (n.y - t.y) / 2;
  let u = (c * d + l * h) / e, f = (-l * d + c * h) / o;
  const p = Math.max(1, Math.hypot(u, f));
  e *= p, o *= p, u /= p, f /= p;
  const m = u * u + f * f, g = (s === r ? -1 : 1) * Math.sqrt(Math.max(0, (1 - m) / m)), y = g * f, b = -g * u, _ = Ct(e * c, e * l), A = Ct(-o * l, o * c), w = Ct(
    (n.x + t.x) / 2 + y * _.x + b * A.x,
    (n.y + t.y) / 2 + y * _.y + b * A.y
  ), v = Math.atan2(f - b, u - y);
  let x = Math.atan2(-f - b, -u - y) - v;
  return r && x < 0 && (x += Nn), !r && x > 0 && (x -= Nn), { kind: "arc", start: n, end: t, center: w, axisX: _, axisY: A, angle: v, sweep: x };
}
function br(n) {
  const t = [];
  let e = Ct(0, 0), o = e, i, s;
  for (const r of new ye(n)) {
    const a = r[0], c = r.slice(1), l = (u) => Ct(c[u], c[u + 1]);
    let d, h;
    switch (a) {
      case "M":
        o = l(0), d = { kind: "move", end: o };
        break;
      case "H":
        d = An(e, Ct(c[0], e.y));
        break;
      case "V":
        d = An(e, Ct(e.x, c[0]));
        break;
      case "L":
        d = An(e, l(0));
        break;
      case "Z":
        d = An(e, o);
        break;
      case "C":
        d = On(e, l(0), l(2), l(4));
        break;
      case "S":
        d = On(e, i ? Vt(i, e, 2) : e, l(0), l(2));
        break;
      case "Q":
      case "T": {
        const u = l(a === "Q" ? 2 : 0);
        h = a === "Q" ? l(0) : s ? Vt(s, e, 2) : e, d = On(e, Vt(e, h, 2 / 3), Vt(u, h, 2 / 3), u);
        break;
      }
      case "A":
        d = Rg(e, l(5), c[0], c[1], c[2], c[3], c[4]);
        break;
      default:
        continue;
    }
    t.push(d), i = a === "C" || a === "S" ? d.second : void 0, s = h, e = d.end;
  }
  return t;
}
function wr(n, t) {
  return Ct(
    n.center.x + n.axisX.x * Math.cos(t) + n.axisY.x * Math.sin(t),
    n.center.y + n.axisX.y * Math.cos(t) + n.axisY.y * Math.sin(t)
  );
}
function Ea(n, t) {
  return Ct(
    -n.axisX.x * Math.sin(t) + n.axisY.x * Math.cos(t),
    -n.axisX.y * Math.sin(t) + n.axisY.y * Math.cos(t)
  );
}
function Ig(n, t, e, o) {
  const i = -n + 3 * t - 3 * e + o, s = 2 * (n - 2 * t + e), r = t - n;
  if (Math.abs(i) < Number.EPSILON * Math.max(1, Math.abs(s), Math.abs(r))) return s ? [-r / s] : [];
  const a = s * s - 4 * i * r;
  if (a < 0) return [];
  const c = Math.sqrt(a);
  return [(-s - c) / (2 * i), (-s + c) / (2 * i)];
}
function rh(n, t) {
  const e = Vt(n.start, n.first, t), o = Vt(n.first, n.second, t), i = Vt(n.second, n.end, t);
  return Vt(Vt(e, o, t), Vt(o, i, t), t);
}
function ah(n) {
  let t = 1 / 0, e = 1 / 0, o = -1 / 0, i = -1 / 0;
  function s(r) {
    t = Math.min(t, r.x), o = Math.max(o, r.x), e = Math.min(e, r.y), i = Math.max(i, r.y);
  }
  n.length || s(Ct(0, 0));
  for (const r of n)
    if (s(r.end), r.kind !== "move") {
      s(r.start);
      for (const a of ["x", "y"])
        if (r.kind === "cubic")
          for (const c of Ig(r.start[a], r.first[a], r.second[a], r.end[a]))
            c > 0 && c < 1 && s(rh(r, c));
        else {
          const c = Math.atan2(r.axisY[a], r.axisX[a]);
          for (const l of [c, c + Math.PI])
            (Math.sign(r.sweep) * (l - r.angle) % Nn + Nn) % Nn <= Math.abs(r.sweep) && s(wr(r, l));
        }
    }
  return { x: t, y: e, x2: o, y2: i, width: o - t, height: i - e, cx: (t + o) / 2, cy: (e + i) / 2 };
}
function ao(n) {
  return ah(br(n));
}
function Pg(n, t) {
  const e = new j();
  for (const [, o, i] of n.matchAll(/([trsm])([^trsm]*)/gi)) {
    const s = (i.match(/[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi) || []).map(Number), [r, a, c, l, d, h] = s;
    let u = new j();
    switch (o.toLowerCase()) {
      case "t":
        s.length === 2 && (u = u.translate(r, a));
        break;
      case "m":
        s.length === 6 && (u = new j(r, a, c, l, d, h));
        break;
      case "r":
        s.length === 1 && (u = u.rotate(r, t.x, t.y)), s.length === 3 && (u = u.rotate(r, a, c));
        break;
      case "s":
        (s.length === 1 || s.length === 2) && (u = u.scale(r, a ?? r, t.x, t.y)), s.length === 3 && (u = u.scale(r, r, a, c)), s.length === 4 && (u = u.scale(r, a, c, l));
        break;
    }
    e.multiplyO(u);
  }
  return e;
}
function Dg(n) {
  const t = Math.max(1, Math.ceil(Math.abs(n.sweep) / (Math.PI / 4))), e = n.sweep / t, o = 4 / 3 * Math.tan(e / 4);
  let i = n.start;
  return Array.from({ length: t }, (s, r) => {
    const a = n.angle + r * e, c = a + e, l = r === t - 1 ? n.end : wr(n, c), d = Ea(n, a), h = Ea(n, c), u = On(
      i,
      Ct(i.x + o * d.x, i.y + o * d.y),
      Ct(l.x - o * h.x, l.y - o * h.y),
      l
    );
    return i = l, u;
  });
}
function vr(n, t) {
  const e = br(n), o = ah(e), i = Pg(t, Ct(o.cx, o.cy)), s = (r) => new lt(r.x, r.y).transform(i).toArray().join(",");
  return e.map((r) => r.kind === "move" ? "M" + s(r.end) : (r.kind === "arc" ? Dg(r) : [r]).map((c) => "C" + [c.first, c.second, c.end].map(s).join(",")).join("")).join("");
}
function Lg(n, t = 8) {
  const e = [];
  let o = 0;
  for (const i of br(n)) {
    if (i.kind === "move") {
      o++;
      continue;
    }
    for (let s = 0; s <= t; s++) {
      const r = s / t;
      e.push(i.kind === "cubic" ? rh(i, r) : wr(i, i.angle + i.sweep * r));
    }
  }
  return { subpaths: o, points: e };
}
const ch = 10, oe = (n) => String(Math.round(n * 1e3) / 1e3);
function As(n, t, e = ch) {
  const o = Math.max(0, Number(n) || 0), i = Math.max(0, Number(t) || 0), s = Math.max(0, Math.min(Number(e) || 0, o / 2, i / 2));
  if (!s) return `M 0 0 H ${oe(o)} V ${oe(i)} H 0 Z`;
  const r = oe(s), a = (c, l) => `A ${r} ${r} 0 0 1 ${oe(c)} ${oe(l)}`;
  return [
    `M ${r} 0`,
    `H ${oe(o - s)}`,
    a(o, s),
    `V ${oe(i - s)}`,
    a(o - s, i),
    `H ${r}`,
    a(0, i - s),
    `V ${r}`,
    a(s, 0),
    "Z"
  ].join(" ");
}
function Rn(n, t, e) {
  if (!n?.pathAt) return null;
  const o = Number(t), i = Number(e);
  return !(o > 0) || !(i > 0) ? null : { path: n.pathAt(o, i), viewBox: `0 0 ${oe(o)} ${oe(i)}` };
}
const ht = /* @__PURE__ */ new Map();
ht.set("rectangle", {
  path: "M 0 0 H 100 V 60 H 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
const $g = 3 / 16, po = /* @__PURE__ */ new Map();
function ks(n) {
  const t = String(n || "").trim();
  if (!t) return !1;
  const e = po.get(t);
  if (e !== void 0) return e;
  let o = !1;
  try {
    o = zg(t, $g);
  } catch {
    o = !1;
  }
  return po.size > 500 && po.clear(), po.set(t, o), o;
}
function zg(n, t) {
  const { subpaths: e, points: o } = Lg(n);
  if (e !== 1 || o.length < 16) return !1;
  let i = 1 / 0, s = 1 / 0, r = -1 / 0, a = -1 / 0;
  for (const m of o) {
    if (![m.x, m.y].every(Number.isFinite)) return !1;
    i = Math.min(i, m.x), r = Math.max(r, m.x), s = Math.min(s, m.y), a = Math.max(a, m.y);
  }
  const c = r - i, l = a - s;
  if (!(c > 0) || !(l > 0)) return !1;
  const d = 0.012, h = t, u = o.map((m) => ({ u: (m.x - i) / c, v: (m.y - s) / l }));
  for (const { u: m, v: g } of u) {
    const y = m < h || m > 1 - h, b = g < h || g > 1 - h;
    let _;
    if (y && b) {
      const A = Math.min(Math.max(m, h), 1 - h), w = Math.min(Math.max(g, h), 1 - h);
      _ = Math.abs(Math.hypot(m - A, g - w) - h);
    } else
      _ = Math.min(Math.abs(m), Math.abs(1 - m), Math.abs(g), Math.abs(1 - g));
    if (_ > d) return !1;
  }
  const f = h * (1 - Math.SQRT1_2);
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
ht.set("roundedrectangle", {
  path: As(100, 60),
  defaultWidth: 100,
  defaultHeight: 60,
  hasRounding: !0,
  viewBox: "0 0 100 60",
  pathAt: (n, t) => As(n, t)
});
ht.set("ellipse", {
  path: "M 50 0 A 50 30 0 1 1 50 60 A 50 30 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
ht.set("circle", {
  path: "M 50 0 A 50 50 0 1 1 50 100 A 50 50 0 1 1 50 0 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
ht.set("star", {
  path: "M 50 0 L 61.8 38.2 L 100 38.2 L 69.1 61.8 L 80.9 100 L 50 76.4 L 19.1 100 L 30.9 61.8 L 0 38.2 L 38.2 38.2 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
ht.set("triangle", {
  path: "M 50 0 L 100 87 L 0 87 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
ht.set("pentagon", {
  path: "M 50 0 L 97.6 34.5 L 79.4 90.5 L 20.6 90.5 L 2.4 34.5 Z",
  defaultWidth: 100,
  defaultHeight: 95,
  viewBox: "0 0 100 95"
});
ht.set("hexagon", {
  path: "M 25 0 L 75 0 L 100 43.3 L 75 86.6 L 25 86.6 L 0 43.3 Z",
  defaultWidth: 100,
  defaultHeight: 87,
  viewBox: "0 0 100 87"
});
ht.set("octagon", {
  path: "M 29.3 0 L 70.7 0 L 100 29.3 L 100 70.7 L 70.7 100 L 29.3 100 L 0 70.7 L 0 29.3 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
ht.set("trapezium", {
  path: "M 20 0 L 80 0 L 100 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
ht.set("parallelogram", {
  path: "M 20 0 L 100 0 L 80 60 L 0 60 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
ht.set("rarrow", {
  path: "M 0 15 L 70 15 L 70 0 L 100 30 L 70 60 L 70 45 L 0 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
ht.set("larrow", {
  path: "M 100 15 L 30 15 L 30 0 L 0 30 L 30 60 L 30 45 L 100 45 Z",
  defaultWidth: 100,
  defaultHeight: 60,
  viewBox: "0 0 100 60"
});
ht.set("diamond", {
  path: "M 50 0 L 100 50 L 50 100 L 0 50 Z",
  defaultWidth: 100,
  defaultHeight: 100,
  viewBox: "0 0 100 100"
});
ht.set("stickynote", {
  path: "M1 1l18 0.1l-0.1 17.8s-15.5 0.4-17.6-1c-0.4-2.1-0.3-16.9-0.3-16.9z",
  defaultWidth: 108,
  defaultHeight: 108,
  viewBox: "1 1 18 18"
});
function Cs(n) {
  return ht.get(n.toLowerCase());
}
function Bg(n) {
  return ht.has(n.toLowerCase());
}
function Gg(n, t) {
  ht.set(n.toLowerCase(), t);
}
function lh() {
  return Array.from(ht.keys());
}
function Fg(n) {
  return ["rectangle", "circle", "ellipse"].includes(n.toLowerCase());
}
function In(n, t) {
  if (t) {
    const e = Cs(t);
    if (e) return e;
    if (t.trim().startsWith("M") || t.trim().startsWith("m"))
      return ks(t) ? ht.get("roundedrectangle") : {
        path: t,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
        // Caller should recalculate from path bounds
      };
  }
  if (n) {
    const e = Cs(n);
    if (e) return e;
    if (n.trim().startsWith("M") || n.trim().startsWith("m"))
      return ks(n) ? ht.get("roundedrectangle") : {
        path: n,
        defaultWidth: 100,
        defaultHeight: 60,
        viewBox: "0 0 100 60"
        // caller recalculates from path bounds
      };
  }
}
const Hg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ROUNDED_RECT_RADIUS: ch,
  getShape: Cs,
  getShapeNames: lh,
  hasShape: Bg,
  isNativeShape: Fg,
  isPickerRoundedRect: ks,
  registerShape: Gg,
  resolveShapePath: In,
  roundedRectPath: As,
  shapePathAt: Rn
}, Symbol.toStringTag, { value: "Module" }));
class hh {
  constructor(t, e = {}) {
    this.container = null, this.miniCanvas = null, this.viewportIndicator = null, this.nodeLayer = null, this.nodeShapes = /* @__PURE__ */ new Map(), this._enabled = !1, this.isDragging = !1, this.scale = 0.1, this.dragStartX = 0, this.dragStartY = 0, this.viewportStartX = 0, this.viewportStartY = 0, this.zoomControlsContainer = null, this.boundMouseMove = null, this.boundMouseUp = null, this.boundTouchMove = null, this.boundTouchEnd = null, this.refreshTimeoutId = null, this.pollIntervalId = null, this.zoomDisplayIntervalId = null, this.slate = t, this.options = {
      enabled: !1,
      position: "bottom-right",
      // Miro-style: bottom-right by default
      width: 200,
      height: 150,
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      // Light enough that the notes and lanes under the rectangle read through it;
      // the border carries the outline.
      viewportColor: "rgba(66, 133, 244, 0.12)",
      viewportBorderColor: "#4285f4",
      nodeColor: "#666666",
      borderRadius: 4,
      margin: 10,
      showZoomControls: !0,
      // Show zoom controls by default
      ...e
    };
  }
  enable() {
    this._enabled || (this._enabled = !0, this.createContainer(), this.createMiniCanvas(), this.renderNodes(), this.createViewportIndicator(), this.setupEventListeners(), this.updateViewport(), this.options.showZoomControls && this.createZoomControls(), console.log("BIRDSEYE_DEBUG: BirdsEye enabled"));
  }
  disable() {
    this._enabled && (this._enabled = !1, this.removeEventListeners(), this.removeZoomControls(), this.container && this.container.parentNode && this.container.parentNode.removeChild(this.container), this.container = null, this.miniCanvas = null, this.nodeLayer = null, this.viewportIndicator = null, this.nodeShapes.clear(), console.log("BIRDSEYE_DEBUG: BirdsEye disabled"));
  }
  isEnabled() {
    return this._enabled;
  }
  refresh() {
    this._enabled && (this.renderNodes(), this.updateViewport());
  }
  updateViewport() {
    if (!this._enabled || !this.viewportIndicator || !this.miniCanvas) return;
    const t = this.slate.panZoom;
    if (!t) return;
    const e = t.getZoom() || 1, o = t.getPan() || { x: 0, y: 0 }, i = this.options.width || 200, s = this.options.height || 150, r = this.calculateContentBounds(), a = Math.max(r.maxX - r.minX, 1), c = Math.max(r.maxY - r.minY, 1), l = 100, d = a + l * 2, h = c + l * 2;
    this.scale = Math.min(
      i / d,
      s / h
    );
    const u = (this.slate.options.viewPort?.originalWidth || 800) / e, f = (this.slate.options.viewPort?.originalHeight || 600) / e, p = (o.x - r.minX + l) * this.scale, m = (o.y - r.minY + l) * this.scale, g = u * this.scale, y = f * this.scale;
    this.viewportIndicator.move(p, m), this.viewportIndicator.size(Math.max(g, 10), Math.max(y, 10));
  }
  updateNodePosition(t) {
    if (!this._enabled) return;
    const e = this.nodeShapes.get(t.id);
    if (!e) return;
    const o = this.calculateContentBounds(), i = 100, s = (t.options.x - o.minX + i) * this.scale, r = (t.options.y - o.minY + i) * this.scale;
    this.animateShapeMove(e, s, r);
    const a = (t.options.width || 100) * this.scale, c = (t.options.height || 60) * this.scale;
    this.applyShapeRotation(e, t, s, r, a, c);
  }
  /**
   * Rotate a minimap shape to match the node's rotation, about its center.
   * Absolute (transform, not the relative .rotate()) so repeated updates don't
   * accumulate. Position (x/y attrs from move) is unaffected.
   */
  applyShapeRotation(t, e, o, i, s, r) {
    const a = e.options.rotate?.rotationAngle || 0;
    try {
      t.transform({ rotate: a, origin: [o + s / 2, i + r / 2] });
    } catch {
    }
  }
  /**
   * Q4: tween a minimap shape to (x,y) with a short easeInOutQuad rAF animation,
   * cancelling any in-flight tween so it retargets smoothly (e.g. during a drag).
   */
  animateShapeMove(t, e, o, i = 220) {
    if (typeof requestAnimationFrame > "u") {
      try {
        t.move(e, o);
      } catch {
      }
      return;
    }
    let s = e, r = o;
    try {
      s = t.x(), r = t.y();
    } catch {
    }
    if (t._beRaf)
      try {
        cancelAnimationFrame(t._beRaf);
      } catch {
      }
    const a = (d) => d < 0.5 ? 2 * d * d : 1 - Math.pow(-2 * d + 2, 2) / 2;
    let c = null;
    const l = (d) => {
      c === null && (c = d);
      const h = Math.min(1, (d - c) / i), u = a(h);
      try {
        t.move(s + (e - s) * u, r + (o - r) * u);
      } catch {
      }
      h < 1 ? t._beRaf = requestAnimationFrame(l) : t._beRaf = null;
    };
    t._beRaf = requestAnimationFrame(l);
  }
  /**
   * A note's silhouette in the minimap: a circle, the note's own outline for a
   * path shape (a star stays a star, here and in its connected copies), or the
   * box for a plain rectangle and anything without an outline.
   */
  drawShape(t, e, o, i, s, r) {
    if (e.options.shape === "circle") {
      const l = Math.min(s, r) / 2;
      return t.circle(l * 2).move(o, i);
    }
    const c = String(e.options.vectorPath || e.options.shape || "rectangle").toLowerCase() === "rectangle" || e.options.svgContent ? void 0 : In(e.options.shape, e.options.vectorPath);
    if (c)
      try {
        const l = Rn(c, e.options.width || s, e.options.height || r), d = l ? l.path : c.path, h = ao(d);
        if (h.width > 0 && h.height > 0 && [h.x, h.y].every(Number.isFinite)) {
          const u = vr(d, `m${s / h.width},0,0,${r / h.height},${o - h.x * s / h.width},${i - h.y * r / h.height}`);
          if (u) return t.path(u).attr("data-birdseye-outline", "1");
        }
      } catch {
      }
    return t.rect(s, r).move(o, i);
  }
  addNodeShape(t) {
    if (!this._enabled || !this.miniCanvas) return;
    const e = this.calculateContentBounds(), o = 100, i = (t.options.x - e.minX + o) * this.scale, s = (t.options.y - e.minY + o) * this.scale, r = (t.options.width || 100) * this.scale, a = (t.options.height || 60) * this.scale, c = this.nodeLayer ?? this.miniCanvas, l = this.drawShape(c, t, i, s, r, a);
    l.fill(t.options.backgroundColor || this.options.nodeColor), l.stroke({ width: 0 }), this.applyShapeRotation(l, t, i, s, r, a), this.nodeShapes.set(t.id, l);
    try {
      l.opacity(0), l.animate(220).opacity(1);
    } catch {
    }
    this.keepIndicatorOnTop();
  }
  /** The viewport rectangle is the last thing painted in the minimap. */
  keepIndicatorOnTop() {
    if (this.viewportIndicator)
      try {
        this.viewportIndicator.front();
      } catch {
      }
  }
  removeNodeShape(t) {
    const e = this.nodeShapes.get(t);
    if (e) {
      try {
        e._beRaf && cancelAnimationFrame(e._beRaf), e.animate(180).opacity(0).after(() => {
          try {
            e.remove();
          } catch {
          }
        });
      } catch {
        try {
          e.remove();
        } catch {
        }
      }
      this.nodeShapes.delete(t);
    }
  }
  createContainer() {
    this.container = document.createElement("div"), this.container.className = "slateboxjs-birdseye";
    const t = this.options.position || "bottom-right", e = this.options.margin || 10;
    switch (this.container.style.position = "absolute", this.container.style.width = `${this.options.width}px`, this.container.style.height = `${this.options.height}px`, this.container.style.backgroundColor = this.options.backgroundColor, this.container.style.borderRadius = `${this.options.borderRadius}px`, this.container.style.border = "1px solid #ccc", this.container.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)", this.container.style.overflow = "hidden", this.container.style.zIndex = "100", t) {
      case "top-left":
        this.container.style.top = `${e}px`, this.container.style.left = `${e}px`;
        break;
      case "top-right":
        this.container.style.top = `${e}px`, this.container.style.right = `${e}px`;
        break;
      case "bottom-left":
        this.container.style.bottom = `${e}px`, this.container.style.left = `${e}px`;
        break;
      case "bottom-right":
      default:
        this.container.style.bottom = `${e}px`, this.container.style.right = `${e}px`;
        break;
    }
    this.slate.element.appendChild(this.container);
  }
  createMiniCanvas() {
    this.container && (this.miniCanvas = ri().addTo(this.container).size(this.options.width, this.options.height), this.miniCanvas.css({ "touch-action": "none" }), this.miniCanvas.rect(this.options.width, this.options.height).fill("#f8f9fa"), this.nodeLayer = this.miniCanvas.group().attr({ class: "slateboxjs-birdseye-nodes", "pointer-events": "none" }));
  }
  renderNodes() {
    if (!this.miniCanvas) return;
    this.nodeShapes.forEach((l) => l.remove()), this.nodeShapes.clear();
    const t = this.calculateContentBounds(), e = 100, o = Math.max(t.maxX - t.minX, 1), i = Math.max(t.maxY - t.minY, 1), s = o + e * 2, r = i + e * 2;
    this.scale = Math.min(
      this.options.width / s,
      this.options.height / r
    );
    const a = this.nodeLayer ?? this.miniCanvas;
    this.slate.getAllNodes().forEach((l) => {
      const d = (l.options.x - t.minX + e) * this.scale, h = (l.options.y - t.minY + e) * this.scale, u = Math.max((l.options.width || 100) * this.scale, 2), f = Math.max((l.options.height || 60) * this.scale, 2), p = this.drawShape(a, l, d, h, u, f);
      p.fill(l.options.backgroundColor || this.options.nodeColor), p.stroke({ width: 0 });
      const m = l.options.rotate?.rotationAngle || 0;
      if (m !== 0) {
        const g = d + u / 2, y = h + f / 2;
        p.rotate(m, g, y);
      }
      this.nodeShapes.set(l.id, p);
    }), this.keepIndicatorOnTop();
  }
  createViewportIndicator() {
    this.miniCanvas && (this.viewportIndicator = this.miniCanvas.rect(50, 40).attr("class", "slateboxjs-birdseye-viewport").fill(this.options.viewportColor).stroke({ color: this.options.viewportBorderColor, width: 2 }).attr("pointer-events", "all").css({ cursor: "move" }), this.viewportIndicator.on("mousedown", (t) => {
      t.preventDefault(), t.stopPropagation();
      const e = t;
      this.beginDrag(e.clientX, e.clientY), this.boundMouseMove = this.handleMouseMove.bind(this), this.boundMouseUp = this.handleMouseUp.bind(this), document.addEventListener("mousemove", this.boundMouseMove), document.addEventListener("mouseup", this.boundMouseUp);
    }), this.viewportIndicator.on(
      "touchstart",
      (t) => {
        const e = t, o = e.touches?.[0];
        o && (e.preventDefault(), e.stopPropagation(), this.beginDrag(o.clientX, o.clientY), this.removeTouchDragListeners(), this.boundTouchMove = (i) => {
          const s = i.touches?.[0] ?? i.changedTouches?.[0];
          s && (i.cancelable && i.preventDefault(), this.handleMouseMove({ clientX: s.clientX, clientY: s.clientY }));
        }, this.boundTouchEnd = () => {
          this.isDragging = !1, this.removeTouchDragListeners();
        }, document.addEventListener("touchmove", this.boundTouchMove, { passive: !1 }), document.addEventListener("touchend", this.boundTouchEnd), document.addEventListener("touchcancel", this.boundTouchEnd));
      },
      void 0,
      { passive: !1 }
    ), this.miniCanvas.on("mousedown", (t) => {
      const e = t;
      this.jumpTo(e.clientX, e.clientY);
    }), this.miniCanvas.on(
      "touchstart",
      (t) => {
        const e = t.touches?.[0];
        e && (t.preventDefault(), this.jumpTo(e.clientX, e.clientY));
      },
      void 0,
      { passive: !1 }
    ));
  }
  beginDrag(t, e) {
    this.isDragging = !0, this.dragStartX = t, this.dragStartY = e;
    const o = this.viewportIndicator.bbox();
    this.viewportStartX = o.x, this.viewportStartY = o.y;
  }
  /** Center the view on a point of the minimap. */
  jumpTo(t, e) {
    try {
      const o = this.miniCanvas.point(t, e), i = this.viewportIndicator?.bbox().width || 50, s = this.viewportIndicator?.bbox().height || 40, r = this.calculateContentBounds(), a = 100, c = (o.x - i / 2) / this.scale + r.minX - a, l = (o.y - s / 2) / this.scale + r.minY - a;
      this.slate.panZoom?.pan({ x: c, y: l });
    } catch {
    }
  }
  removeTouchDragListeners() {
    this.boundTouchMove && (document.removeEventListener("touchmove", this.boundTouchMove), this.boundTouchMove = null), this.boundTouchEnd && (document.removeEventListener("touchend", this.boundTouchEnd), document.removeEventListener("touchcancel", this.boundTouchEnd), this.boundTouchEnd = null);
  }
  handleMouseMove(t) {
    if (!this.isDragging || !this.viewportIndicator) return;
    const e = t.clientX - this.dragStartX, o = t.clientY - this.dragStartY, i = this.viewportStartX + e, s = this.viewportStartY + o;
    this.viewportIndicator.move(i, s);
    const r = this.calculateContentBounds(), a = 100, c = i / this.scale + r.minX - a, l = s / this.scale + r.minY - a;
    this.slate.panZoom?.pan({ x: c, y: l });
  }
  handleMouseUp() {
    this.isDragging = !1, this.boundMouseMove && (document.removeEventListener("mousemove", this.boundMouseMove), this.boundMouseMove = null), this.boundMouseUp && (document.removeEventListener("mouseup", this.boundMouseUp), this.boundMouseUp = null);
  }
  setupEventListeners() {
    this.slate.canvas && (this.slate.canvas.on?.("zoom.birdseye", () => {
      this.updateViewport();
    }), this.slate.canvas.on?.("panning.birdseye", () => {
      this.updateViewport();
    }), this.slate.canvas.on?.("panEnd.birdseye", () => {
      this.updateViewport();
    })), this.startPolling();
  }
  /**
   * Schedule a refresh using trailing-edge debounce.
   * Waits until events settle (300ms of no activity) before refreshing.
   * This avoids unnecessary updates during continuous operations like rotation.
   */
  scheduleRefresh() {
    this.refreshTimeoutId !== null && window.clearTimeout(this.refreshTimeoutId), this.refreshTimeoutId = window.setTimeout(() => {
      this.refresh(), this.refreshTimeoutId = null;
    }, 300);
  }
  removeEventListeners() {
    this.boundMouseMove && (document.removeEventListener("mousemove", this.boundMouseMove), this.boundMouseMove = null), this.boundMouseUp && (document.removeEventListener("mouseup", this.boundMouseUp), this.boundMouseUp = null), this.removeTouchDragListeners(), this.isDragging = !1, this.slate.canvas && this.slate.canvas.off?.(".birdseye"), this.refreshTimeoutId !== null && (window.clearTimeout(this.refreshTimeoutId), this.refreshTimeoutId = null), this.stopPolling();
  }
  startPolling() {
    this.pollIntervalId = window.setInterval(() => {
      this._enabled && this.updateViewport();
    }, 100);
  }
  stopPolling() {
    this.pollIntervalId !== null && (window.clearInterval(this.pollIntervalId), this.pollIntervalId = null);
  }
  createZoomControls() {
    if (!this.container) return;
    this.zoomControlsContainer = document.createElement("div"), this.zoomControlsContainer.className = "slateboxjs-birdseye-zoom-controls", this.zoomControlsContainer.style.cssText = `
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 4px;
      padding: 6px 8px;
      background: rgba(255, 255, 255, 0.95);
      border-top: 1px solid #e0e0e0;
      border-radius: 0 0 ${this.options.borderRadius}px ${this.options.borderRadius}px;
    `;
    const t = document.createElement("button");
    t.textContent = "−", t.title = "Zoom Out", t.style.cssText = this.getZoomButtonStyle(), t.addEventListener("click", () => this.slate.panZoom?.zoomOut()), this.zoomControlsContainer.appendChild(t);
    const e = document.createElement("span");
    e.id = "birdseye-zoom-display", e.style.cssText = `
      font-size: 12px;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      color: #333;
      min-width: 45px;
      text-align: center;
      cursor: pointer;
    `, e.textContent = "100%", e.title = "Reset to 100%", e.addEventListener("click", () => {
      this.slate.panZoom?.reset(), this.updateZoomDisplay();
    }), this.zoomControlsContainer.appendChild(e);
    const o = document.createElement("button");
    o.textContent = "+", o.title = "Zoom In", o.style.cssText = this.getZoomButtonStyle(), o.addEventListener("click", () => this.slate.panZoom?.zoomIn()), this.zoomControlsContainer.appendChild(o), this.container.appendChild(this.zoomControlsContainer), this.startZoomDisplayUpdates();
  }
  getZoomButtonStyle() {
    return `
      width: 28px;
      height: 28px;
      border: 1px solid #e0e0e0;
      background: #f8f9fa;
      cursor: pointer;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 500;
      color: #333;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
    `;
  }
  updateZoomDisplay() {
    const t = this.container?.querySelector("#birdseye-zoom-display");
    if (t && this.slate.panZoom) {
      const e = this.slate.panZoom.getZoom() || 1;
      t.textContent = `${Math.round(e * 100)}%`;
    }
  }
  startZoomDisplayUpdates() {
    this.zoomDisplayIntervalId = window.setInterval(() => {
      this._enabled && this.updateZoomDisplay();
    }, 200);
  }
  removeZoomControls() {
    this.zoomDisplayIntervalId !== null && (window.clearInterval(this.zoomDisplayIntervalId), this.zoomDisplayIntervalId = null), this.zoomControlsContainer && this.zoomControlsContainer.parentNode && (this.zoomControlsContainer.parentNode.removeChild(this.zoomControlsContainer), this.zoomControlsContainer = null);
  }
  calculateContentBounds() {
    const t = this.slate.getAllNodes();
    if (t.length === 0) {
      const r = this.slate.options.viewPort?.originalWidth || 800, a = this.slate.options.viewPort?.originalHeight || 600;
      return { minX: 0, minY: 0, maxX: r, maxY: a };
    }
    let e = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
    return t.forEach((r) => {
      const a = r.options.x || 0, c = r.options.y || 0, l = r.options.width || 100, d = r.options.height || 60;
      e = Math.min(e, a), o = Math.min(o, c), i = Math.max(i, a + l), s = Math.max(s, c + d);
    }), { minX: e, minY: o, maxX: i, maxY: s };
  }
}
function De(n) {
  const t = { ...n };
  return n.xPos !== void 0 && t.x === void 0 && (t.x = n.xPos, delete t.xPos), n.yPos !== void 0 && t.y === void 0 && (t.y = n.yPos, delete t.yPos), n.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = n.foregroundColor, delete t.foregroundColor), n.shapeHint !== void 0 && t.shape === void 0 && (t.shape = jg(n.shapeHint), delete t.shapeHint), n.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = n.svgString, delete t.svgString), n.blnStraight !== void 0 && (t.isStraightLine = n.blnStraight, delete t.blnStraight), xr(t), t;
}
function dh(n) {
  if (!n || typeof n != "object") return !1;
  const t = n;
  return t.width !== void 0 || t.height !== void 0;
}
function xr(n) {
  return n && dh(n.textOffset) && (n.textOffset = { x: 0, y: 0 }), n;
}
function ct(n) {
  const t = { ...n };
  return t.xPos = n.x, t.yPos = n.y, t.foregroundColor = n.fontColor, n.shape && (t.shapeHint = n.shape), n.svgContent && (t.svgString = n.svgContent), t;
}
function _r(n) {
  const t = { ...n };
  return n.showbirdsEye !== void 0 && (t.birdsEye = {
    enabled: !!n.showbirdsEye,
    // Top-right by default so it doesn't collide with the host's bottom
    // chat/huddle panel (slatebox docks those bottom-right).
    position: "top-right",
    ...n.sizeOfbirdsEye ? { width: n.sizeOfbirdsEye, height: n.sizeOfbirdsEye } : {},
    ...n.birdsEye || {}
  }), t;
}
function uh(n) {
  return { ...n };
}
function Sr(n) {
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
function Ar(n) {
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
function jg(n) {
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
function Ug(n) {
  const t = {
    options: _r(n.options || {}),
    nodes: [],
    shareId: n.shareId || ""
  };
  return Array.isArray(n.nodes) && (t.nodes = n.nodes.map((e) => {
    const o = De(e.options || {}), i = { associations: [] };
    return e.relationships?.associations && (i.associations = e.relationships.associations.map(
      (s) => Sr(s)
    )), {
      options: o,
      relationships: i
    };
  })), t;
}
function Yg(n) {
  const t = {
    options: uh(n.options || {}),
    nodes: [],
    shareId: n.shareId || ""
  };
  return Array.isArray(n.nodes) && (t.nodes = n.nodes.map((e) => {
    const o = ct(e.options || {}), i = { associations: [] };
    return e.relationships?.associations && (i.associations = e.relationships.associations.map(
      (s) => Ar(s)
    )), {
      options: o,
      relationships: i
    };
  })), t;
}
const Wg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  convertV1JsonToV2: Ug,
  convertV2JsonToV1: Yg,
  isLegacyTextOffset: dh,
  normalizeLegacyTextOffset: xr,
  v1AssociationToV2: Sr,
  v1NodeToV2: De,
  v1SlateToV2: _r,
  v2AssociationToV1: Ar,
  v2NodeToV1: ct,
  v2SlateToV1: uh
}, Symbol.toStringTag, { value: "Module" }));
function hi(n, t, e) {
  const o = t || n.nodes.allNodes, s = (typeof n.isDerivedNode == "function" ? o.filter((r) => !n.isDerivedNode(r)) : o).map(
    (r) => fh(r)
  );
  return e && s.forEach((r, a) => {
    r.options._presentationIndex = a;
  }), {
    options: Xg(n.options),
    nodes: s,
    shareId: n.options.shareId || ""
  };
}
async function di(n, t, e = !1, o = !1) {
  const i = typeof n == "string" ? JSON.parse(n) : n, s = e ? null : t.takeInlineDraft?.() ?? null;
  t.beginRemoteApply?.();
  let r = !1;
  try {
    const a = qg(i, t, e, o);
    await (t.holdUntilLoaded?.(a) ?? a), r = !0;
  } finally {
    if (t.endRemoteApply?.(), !r && !e)
      try {
        t.notifyNotesReplaced?.();
      } catch {
      }
  }
  e || t.notifyNotesReplaced?.(), s && t.resumeInlineDraft?.(s);
}
async function qg(n, t, e, o) {
  if (n.options) {
    const s = n.options;
    Object.assign(t.options, s), !e && !("style" in n.options) && delete t.options.style, !e && !("styleOriginal" in n.options) && delete t.options.styleOriginal, !e && !("infographic" in n.options) && delete t.options.infographic, n.shareId && (t.options.shareId = n.shareId), t.applyContainerStyle?.();
  }
  if (!e) {
    t.nodes.clear();
    try {
      t.linesContainer?.clear?.();
    } catch {
    }
  }
  const i = /* @__PURE__ */ new Map();
  if (Array.isArray(n.nodes)) {
    for (const r of n.nodes) {
      const a = ph(r.options), c = t.nodes.one(a.id);
      if (c)
        Object.assign(c.options, a), a.x !== void 0 && a.y !== void 0 && c.position(a.x, a.y), i.set(a.id, c);
      else {
        const l = t.addNode(a);
        l && i.set(l.id, l);
      }
    }
    const s = [];
    for (const r of i.values())
      r.ready && s.push(r.ready);
    s.length > 0 && await Promise.all(s);
    for (const r of n.nodes) {
      const a = r.options.id || r.options.xPos !== void 0 ? De(r.options).id : r.options.id;
      if (!a) continue;
      const c = i.get(a) || t.nodes.one(a);
      if (!c) continue;
      const l = r.relationships?.associations;
      if (!(!Array.isArray(l) || l.length === 0))
        for (const d of l) {
          const h = Sr(d);
          if (h.targetPoint && c?.relationships) {
            c.relationships.addFloatingAssociation(
              h.targetPoint,
              h
            );
            continue;
          }
          const u = i.get(h.childId) || t.nodes.one(h.childId);
          if (u && c)
            if (c.relationships)
              c.relationships.addAssociation(u, h);
            else
              try {
                c.connector.isEnabled() || c.connector.enable(), c.connector.connectTo(u, {
                  lineColor: h.lineColor,
                  lineWidth: h.lineWidth
                });
              } catch (f) {
                console.warn(
                  "SERIALIZATION_DEBUG: Failed to create connection",
                  h.parentId,
                  "->",
                  h.childId,
                  f
                );
              }
        }
    }
  }
  if (t.keepLinesUnderNotes?.(), !o && t.panZoom) {
    const s = () => {
      const a = t.nodes?.allNodes ?? [];
      if (!a.length) return null;
      let c = 1 / 0, l = -1 / 0;
      for (const d of a) {
        const h = d.options.x ?? 0, u = d.options.width ?? 100;
        c = Math.min(c, h), l = Math.max(l, h + u);
      }
      return (c + l) / 2;
    }, r = (a) => {
      if (t._destroyed) return;
      const c = t.element?.getBoundingClientRect?.(), l = !!c && c.width > 1 && c.height > 1, d = s();
      if (l && d !== null) {
        try {
          t.fitToContent();
        } catch {
        }
        const h = t.canvas?.viewbox?.();
        if (h && Math.abs(h.x + h.width / 2 - d) < h.width / 2) {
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
function fh(n) {
  const t = ct(n.options);
  if (n.svgGroup)
    try {
      const o = n.svgGroup.bbox();
      t.xPos = n.options.x ?? o.x, t.yPos = n.options.y ?? o.y;
    } catch {
      t.xPos = n.options.x ?? 0, t.yPos = n.options.y ?? 0;
    }
  if (n.getRotation) {
    const o = n.getRotation();
    o !== 0 && (t.rotate = { rotationAngle: o });
  }
  const e = [];
  if (n.relationships && typeof n.relationships.serialize == "function") {
    const o = n.relationships.serialize();
    if (o?.associations) {
      const i = n.slate, s = (r) => typeof r == "string" && typeof i?.isDerivedNode == "function" && i.isDerivedNode(i.nodes?.one?.(r));
      e.push(
        ...o.associations.filter((r) => !s(r.childId)).map((r) => Ar(r))
      );
    }
  } else if (n.connector) {
    const o = n.connector.getConnections();
    for (const i of o)
      (i.source === n || i.source?.id === n.id) && e.push({
        childId: i.target?.id || i.target,
        parentId: n.id,
        isStraightLine: !1,
        lineColor: i.lineColor || "#666666",
        lineEffect: "",
        lineOpacity: 1,
        lineType: "bezier",
        lineCurviness: 0.1,
        lineCurveType: "cubic",
        lineWidth: i.lineWidth || 3
      });
  }
  return {
    options: t,
    relationships: {
      associations: e
    }
  };
}
function ph(n) {
  return De(n);
}
function Xg(n) {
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
  for (const o of e)
    n[o] !== void 0 && (t[o] = n[o]);
  return n.viewPort && (t.viewPort = { ...n.viewPort }), n.containerStyle && (t.containerStyle = { ...n.containerStyle }), t;
}
function mh(n) {
  return hi(n);
}
const Vg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  deserialize: di,
  deserializeNodeOptions: ph,
  serialize: hi,
  serializeNode: fh,
  snapshot: mh
}, Symbol.toStringTag, { value: "Module" })), Zg = /* @__PURE__ */ new Set(["collabBaseline", "viewPort"]), Es = (n, t) => n === t || JSON.stringify(n) === JSON.stringify(t), Eo = (n) => n?.options?.id, zo = (n) => n.relationships?.associations ?? [];
function Pn(n) {
  return n.id != null && n.id !== "" ? String(n.id) : `${n.parentId}->${n.childId}`;
}
function Ma(n, t, e) {
  const o = {}, i = [];
  for (const s of Object.keys(t))
    e?.has(s) || (!(s in n) || !Es(n[s], t[s])) && (o[s] = t[s]);
  for (const s of Object.keys(n))
    e?.has(s) || s in t || i.push(s);
  return { set: o, unset: i };
}
const Ta = (n) => Object.keys(n.set).length === 0 && n.unset.length === 0;
function Na(n) {
  const t = /* @__PURE__ */ new Map();
  for (const e of n ?? []) {
    const o = Eo(e);
    o != null && t.set(o, e);
  }
  return t;
}
function mo(n, t) {
  const e = Ma(n?.options ?? {}, t?.options ?? {}, Zg), o = Na(n?.nodes ?? []), i = Na(t?.nodes ?? []), s = [], r = [], a = [];
  for (const [c, l] of i) {
    const d = o.get(c);
    if (!d) {
      s.push(l);
      continue;
    }
    if (Es(d, l)) continue;
    const h = Ma(d.options ?? {}, l.options ?? {}), u = new Map(zo(d).map((m) => [Pn(m), m])), f = new Map(zo(l).map((m) => [Pn(m), m])), p = { set: [], removed: [] };
    for (const [m, g] of f) Es(u.get(m), g) || p.set.push(g);
    for (const m of u.keys()) f.has(m) || p.removed.push(m);
    Ta(h) && p.set.length === 0 && p.removed.length === 0 || a.push({ id: c, ...h, links: p });
  }
  for (const c of o.keys()) i.has(c) || r.push(c);
  return Ta(e) && s.length === 0 && r.length === 0 && a.length === 0 ? null : { options: e, added: s, removed: r, changed: a };
}
function Kg(n, t) {
  const e = { ...n.options ?? {} };
  for (const [l, d] of Object.entries(t.options.set)) e[l] = d;
  for (const l of t.options.unset) delete e[l];
  const o = new Set(t.removed), i = new Map(t.changed.map((l) => [l.id, l])), s = new Map(t.added.map((l) => [Eo(l), l])), r = [];
  for (const l of n.nodes ?? []) {
    const d = Eo(l);
    if (d != null && o.has(d)) continue;
    if (d != null && s.has(d)) {
      r.push(s.get(d)), s.delete(d);
      continue;
    }
    const h = d != null ? i.get(d) : void 0;
    let u = l;
    if (h) {
      const f = { ...l.options ?? {} };
      for (const [m, g] of Object.entries(h.set)) f[m] = g;
      for (const m of h.unset) delete f[m];
      let p = zo(l);
      if (h.links.set.length || h.links.removed.length) {
        const m = new Set(h.links.removed), g = new Map(h.links.set.map((y) => [Pn(y), y]));
        p = p.filter((y) => !m.has(Pn(y))).map((y) => {
          const b = Pn(y), _ = g.get(b);
          return _ ? (g.delete(b), _) : y;
        }), p.push(...g.values());
      }
      u = { ...l, options: f, relationships: { ...l.relationships ?? {}, associations: p } };
    }
    r.push(u);
  }
  r.push(...s.values());
  const a = new Set(r.map(Eo)), c = r.map((l) => {
    const d = zo(l), h = d.filter((u) => u.targetPoint || u.childId == null || a.has(u.childId));
    return h.length === d.length ? l : { ...l, relationships: { ...l.relationships, associations: h } };
  });
  return { ...n, options: e, nodes: c };
}
const go = "Someone else changed that since, so there was nothing of yours to take back there.";
class $t {
  constructor(t, e = {}) {
    this.undoStack = [], this.redoStack = [], this.undoHost = [], this.redoHost = [], this.debounceTimer = null, this.isRestoring = !1, this.restoreQueue = Promise.resolve(), this.pendingRestores = 0, this.gestureRecordDue = !1, this.undoSteps = [], this.redoSteps = [], this.undoTouched = [], this.redoTouched = [], this.gestureDepth = 0, this.gestureChanged = !1, this.listeners = /* @__PURE__ */ new Set(), this.lastState = "", this.carried = /* @__PURE__ */ new WeakMap(), this.slate = t, this.options = {
      enabled: !0,
      maxHistory: 50,
      // Coalesce a burst of edits into one undo step, but land the snapshot soon
      // after activity stops so undo is responsive.
      debounceMs: 500,
      ...e
    };
  }
  /**
   * Take a snapshot of the current state.
   * Debounced to avoid excessive snapshots during rapid changes.
   *
   * @param init - If true, take immediately without debounce (initial state)
   */
  snap(t = !1) {
    if (!(!this.options.enabled || this.isRestoring)) {
      if (t) {
        this.takeSnapshot();
        return;
      }
      if (!this.gestureRecordDue) {
        if (this.gestureDepth > 0) {
          this.gestureChanged = !0, this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null);
          return;
        }
        this.debounceTimer && clearTimeout(this.debounceTimer), this.debounceTimer = setTimeout(() => {
          this.debounceTimer = null, this.takeSnapshot();
        }, this.options.debounceMs);
      }
    }
  }
  /**
   * Record a step as soon as the current gesture has made all its changes,
   * without the pause that groups a burst of edits into one step.
   *
   * Deleting is one deliberate act: two notes deleted one after the other are
   * two steps, and undo brings back the last one only. (Several selected notes
   * deleted by one key press are still one step: their packages are all sent
   * before this record is taken.)
   */
  snapAfterGesture() {
    if (!(!this.options.enabled || this.isRestoring)) {
      if (this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureDepth > 0) {
        this.gestureChanged = !0;
        return;
      }
      this.gestureRecordDue || (this.gestureRecordDue = !0, queueMicrotask(() => {
        this.gestureRecordDue && (this.gestureRecordDue = !1, !(!this.slate || this.isRestoring) && this.takeSnapshot());
      }));
    }
  }
  /**
   * Take an immediate snapshot, bypassing the debounce timer.
   * Useful for programmatic undo/redo sequences where you need
   * guaranteed snapshot state right now (e.g., tests, scripts).
   */
  forceSnapshot() {
    !this.options.enabled || this.isRestoring || (this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureRecordDue = !1, this.gestureChanged = !1, this.takeSnapshot());
  }
  /** True while a change of this person's own waits to be recorded. */
  hasPending() {
    return !!(this.debounceTimer || this.gestureRecordDue || this.gestureChanged);
  }
  /**
   * Record a change still waiting for its pause (or its gesture) now, as a step of
   * its own. Nothing happens when nothing is waiting.
   */
  flushPending() {
    this.hasPending() && this.forceSnapshot();
  }
  /**
   * A pointer gesture began on the canvas (a drag, a resize, a rotation, a line drawn):
   * whatever it changes is one step, recorded by {@link endGesture}. An edit already
   * waiting for its pause is recorded first, as a step of its own.
   */
  beginGesture() {
    this.options.enabled && (this.gestureDepth === 0 && this.debounceTimer && this.forceSnapshot(), this.gestureDepth += 1);
  }
  /** True while a pointer gesture on the canvas is under way. */
  inGesture() {
    return this.gestureDepth > 0;
  }
  /** The gesture begun with {@link beginGesture} is over: its changes, if any, are one step. */
  endGesture() {
    this.gestureDepth !== 0 && (this.gestureDepth -= 1, !(this.gestureDepth > 0 || !this.gestureChanged) && (this.gestureChanged = !1, this.gestureRecordDue = !0, queueMicrotask(() => {
      this.gestureRecordDue && (this.gestureRecordDue = !1, !(!this.slate || this.isRestoring) && this.takeSnapshot());
    })));
  }
  /**
   * Record a step a host made in its own state (see {@link HostStep}) as the next step
   * of this person's history. A change of the drawing still waiting to be recorded is
   * recorded first, as a step of its own. Redo history is cleared, as by any new step.
   */
  recordHostStep(t) {
    !this.options.enabled || !this.slate || !t || typeof t.undo != "function" || typeof t.redo != "function" || (this.flushPending(), this.takeSnapshot(t));
  }
  /** Whether there is something to undo and to redo now. */
  state() {
    const t = this.undoSteps[this.undoStack.length - 1], e = this.redoSteps[this.redoStack.length - 1];
    return {
      canUndo: this.canUndo(),
      canRedo: this.canRedo(),
      undoLabel: this.canUndo() ? t?.label ?? null : null,
      redoLabel: this.canRedo() ? e?.label ?? null : null
    };
  }
  /**
   * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
   * undo or redo did. Called at once with the state as it is. Returns a function that stops it.
   */
  subscribe(t) {
    if (typeof t != "function") return () => {
    };
    this.listeners.add(t);
    const e = this.state();
    this.lastState = JSON.stringify(e);
    try {
      t(e);
    } catch (o) {
      console.warn("UNDOREDO_DEBUG: listener threw", o);
    }
    return () => {
      this.listeners.delete(t);
    };
  }
  notify(t) {
    const e = this.state(), o = JSON.stringify(e);
    if (!(!t && o === this.lastState)) {
      this.lastState = o;
      for (const i of [...this.listeners])
        try {
          i(e, t);
        } catch (s) {
          console.warn("UNDOREDO_DEBUG: listener threw", s);
        }
      try {
        this.slate?.options?.events?.onUndoRedoChanged?.(e, t);
      } catch (i) {
        console.warn("UNDOREDO_DEBUG: onUndoRedoChanged threw", i);
      }
    }
  }
  /** Bring what the host keeps with the current record up to date (see Slate.beginHostStep). */
  refreshHostState() {
    !this.options.enabled || !this.slate || !this.undoStack.length || (this.undoHost[this.undoStack.length - 1] = this.hostState());
  }
  /** True when going back from record `index` to the one before changes nothing (drawing and host state alike). */
  sameAsBefore(t) {
    if (t < 1) return !1;
    try {
      if (mo(this.undoStack[t - 1], this.undoStack[t]) !== null) return !1;
    } catch {
      return !1;
    }
    return $t.sameHost(this.undoHost[t - 1], this.undoHost[t]);
  }
  /** True when redoing the top redo record changes nothing from the current record. */
  redoChangesNothing() {
    const t = this.redoStack[this.redoStack.length - 1], e = this.undoStack[this.undoStack.length - 1];
    if (!t || !e) return !1;
    try {
      if (mo(e, t) !== null) return !1;
    } catch {
      return !1;
    }
    return $t.sameHost(this.undoHost[this.undoStack.length - 1], this.redoHost[this.redoStack.length - 1]);
  }
  /** Whether two records' host states (Map of policy to state) hold the same. */
  static sameHost(t, e) {
    const o = (i) => {
      try {
        return JSON.stringify(i instanceof Map ? [...i.values()] : i ?? null);
      } catch {
        return String(Math.random());
      }
    };
    return o(t) === o(e);
  }
  /**
   * Undo this person's last step. A step someone else has since changed so that going
   * back would change nothing is passed over (and listeners are told so); the step
   * before it is undone instead. Returns false when there was nothing to undo.
   */
  undo() {
    this.hasPending() && this.forceSnapshot();
    let t = 0;
    for (; this.undoStack.length > 1; ) {
      const e = this.undoStack.length - 1, o = this.undoSteps[e];
      if (!o && this.undoTouched[e] && this.sameAsBefore(e)) {
        this.undoStack.splice(e, 1), this.undoHost.splice(e, 1), this.undoSteps.splice(e, 1), this.undoTouched.splice(e, 1), t += 1;
        continue;
      }
      this.redoStack.push(this.undoStack.pop()), this.redoHost.push(this.undoHost.pop()), this.redoSteps.push(this.undoSteps.pop() ?? null), this.redoTouched.push(this.undoTouched.pop() ?? !1);
      const i = this.undoStack[this.undoStack.length - 1], s = this.leavesTheirs(this.redoStack[this.redoStack.length - 1], i);
      return this.restore(i, "undo", this.undoHost[this.undoStack.length - 1], o ?? null, t, s), this.notify(), !0;
    }
    return t && this.notify({ action: "undo", done: !1, skipped: t, message: go }), !1;
  }
  /**
   * Redo the last undone step. A step someone else has since changed so that redoing it
   * would change nothing is passed over. Returns false when there was nothing to redo.
   */
  redo() {
    let t = 0;
    for (; this.redoStack.length > 0; ) {
      const e = this.redoStack.length - 1, o = this.redoSteps[e];
      if (!o && this.redoTouched[e] && this.redoChangesNothing()) {
        this.redoStack.pop(), this.redoHost.pop(), this.redoSteps.pop(), this.redoTouched.pop(), t += 1;
        continue;
      }
      const i = this.leavesTheirs(this.undoStack[this.undoStack.length - 1], this.redoStack[e]), s = this.redoStack.pop(), r = this.redoHost.pop();
      this.redoSteps.pop();
      const a = this.redoTouched.pop() ?? !1;
      return this.undoStack.push(s), this.undoHost.push(r), this.undoSteps.push(o ?? null), this.undoTouched.push(a), this.restore(s, "redo", r, o ?? null, t, i), this.notify(), !0;
    }
    return t && this.notify({ action: "redo", done: !1, skipped: t, message: go }), !1;
  }
  /**
   * The slate as it is now, taken just before other people's changes are
   * applied to it; pass it to {@link absorbRemote} once they have been. Null
   * when this slate keeps no history.
   */
  beforeRemote() {
    if (!this.options.enabled || !this.slate) return null;
    try {
      return $t.capture(this.slate);
    } catch {
      return null;
    }
  }
  /**
   * Other people's changes were applied to the slate (ordinary edits, or a
   * whole-slate replacement from their undo or redo). Records are whole slates,
   * so going back to one would put back the slate as this person recorded it and
   * take away everything the others did since, however long ago this person's
   * own step was. Their change is therefore carried into every record, undo and
   * redo alike: an undo then takes back only this person's own step.
   *
   * @param before - the slate just before those changes (see {@link beforeRemote})
   */
  absorbRemote(t) {
    if (!this.options.enabled || !this.slate) return;
    let e;
    try {
      e = $t.capture(this.slate);
    } catch {
      return;
    }
    if (t && typeof t == "object") {
      const o = mo(t, e);
      o && (this.undoStack = this.undoStack.map((i) => this.absorbInto(i, t, o)), this.redoStack = this.redoStack.map((i) => this.absorbInto(i, t, o)), this.undoTouched = this.undoTouched.map(() => !0), this.redoTouched = this.redoTouched.map(() => !0));
    }
    this.isRestoring || this.hasPending() || this.undoStack.length === 0 || (this.undoStack[this.undoStack.length - 1] = e, this.undoHost[this.undoStack.length - 1] = this.hostState());
  }
  absorbInto(t, e, o) {
    const i = /* @__PURE__ */ new Set();
    for (const l of o.changed) {
      i.add(l.id);
      for (const d of l.links.set) typeof d.childId == "string" && i.add(d.childId);
    }
    for (const l of o.removed) i.delete(l);
    const s = $t.noteIds(t), r = (e.nodes ?? []).filter((l) => i.has(l?.options?.id) && !s.has(l.options.id)), a = Kg(r.length ? { ...t, nodes: [...t.nodes ?? [], ...JSON.parse(JSON.stringify(r))] } : t, o), c = /* @__PURE__ */ new Set([...this.carried.get(t) ?? [], ...r.map((l) => l.options.id)]);
    return c.size && this.carried.set(a, c), a;
  }
  leavesTheirs(t, e) {
    const o = e ? this.carried.get(e) : void 0;
    if (!o) return !1;
    const i = t && this.carried.get(t) || /* @__PURE__ */ new Set();
    return [...o].some((s) => !i.has(s));
  }
  /** Check if undo is available */
  canUndo() {
    return this.undoStack.length > 1;
  }
  /** Check if redo is available */
  canRedo() {
    return this.redoStack.length > 0;
  }
  /** Clear all history */
  clear() {
    this.undoStack = [], this.redoStack = [], this.undoHost = [], this.redoHost = [], this.undoSteps = [], this.redoSteps = [], this.undoTouched = [], this.redoTouched = [], this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureRecordDue = !1, this.gestureChanged = !1, this.notify();
  }
  /** Destroy the undo/redo system, clearing all history and references */
  destroy() {
    this.clear(), this.listeners.clear(), this.isRestoring = !1, this.gestureDepth = 0, this.slate = null;
  }
  // ─── Private ─────────────────────────────────────────────────────
  takeSnapshot(t = null) {
    let e;
    try {
      e = $t.capture(this.slate);
    } catch {
      return;
    }
    this.redoStack = [], this.redoHost = [], this.redoSteps = [], this.redoTouched = [], this.undoStack.push(e), this.undoHost.push(this.hostState()), this.undoSteps.push(t), this.undoTouched.push(!1), this.undoStack.length > this.options.maxHistory && (this.undoStack.shift(), this.undoHost.shift(), this.undoSteps.shift(), this.undoTouched.shift(), this.undoSteps[0] = null), this.notify();
  }
  /**
   * The slate as a record: plain data, copied all the way down. A serialized note can share
   * nested objects with the live note (its `rotate` while it is not rotated), and a later
   * change to the live note would otherwise change the record with it (undoing a first
   * rotation left the note rotated).
   */
  static capture(t) {
    return JSON.parse(JSON.stringify(hi(t)));
  }
  /** What the slate's host policies keep with a record taken now. */
  hostState() {
    try {
      return this.slate?.undoHostState?.() ?? null;
    } catch {
      return null;
    }
  }
  /** The ids of the ordinary notes a slate document holds. */
  static noteIds(t) {
    return new Set((t?.nodes ?? []).map((e) => e?.options?.id).filter((e) => typeof e == "string"));
  }
  /** A host step that did nothing is not offered the other way round. */
  dropStep(t, e) {
    const i = (e === "undo" ? this.redoSteps : this.undoSteps).lastIndexOf(t);
    if (!(i < 0))
      if (e === "undo") {
        if (i !== this.redoStack.length - 1) return;
        this.redoStack.pop(), this.redoHost.pop(), this.redoSteps.pop(), this.redoTouched.pop();
      } else {
        if (i !== this.undoStack.length - 1 || i < 1) return;
        this.undoStack.pop(), this.undoHost.pop(), this.undoSteps.pop(), this.undoTouched.pop();
      }
  }
  restore(t, e, o = null, i = null, s = 0, r = !1) {
    this.pendingRestores += 1, this.isRestoring = !0;
    let a = {
      action: e,
      done: !0,
      skipped: s,
      message: s || r ? go : null
    };
    this.restoreQueue = this.restoreQueue.then(async () => {
      await this.slate.collab?.whenApplied?.();
      let c = null;
      try {
        c = $t.capture(this.slate);
      } catch {
        c = null;
      }
      let l = !0;
      if (i && c)
        try {
          l = mo(c, t) !== null;
        } catch {
          l = !0;
        }
      if (l) {
        await di(JSON.stringify(t), this.slate, !1, !0);
        const d = $t.noteIds(c), h = $t.noteIds(t);
        this.slate.restoreUndoHostState?.(o, {
          added: [...h].filter((f) => !d.has(f)),
          removed: [...d].filter((f) => !h.has(f))
        });
        const u = JSON.stringify(t);
        this.slate.broadcast?.("onSlateReplaced", {
          action: e,
          snapshot: u
        }), this.slate.options.events?.onTakeSnapshot?.({
          action: e,
          slateId: this.slate.options.id,
          snapshot: u
        });
      }
      if (i) {
        let d;
        try {
          d = await (e === "undo" ? i.undo() : i.redo());
        } catch (f) {
          console.warn("UNDOREDO_DEBUG: host step failed", f), d = { ok: !1, message: null };
        }
        const h = d === void 0 || d === !0 || typeof d == "object" && d !== null && d.ok !== !1, u = typeof d == "object" && d !== null && typeof d.message == "string" ? d.message : null;
        h ? u && (a = { ...a, message: u }) : (this.dropStep(i, e), a = { action: e, done: l, skipped: s, message: u ?? (s ? go : null) });
      }
    }).catch(
      (c) => console.error("UNDOREDO_DEBUG: Restore failed", c)
    ).finally(() => {
      this.pendingRestores -= 1, this.pendingRestores === 0 && (this.isRestoring = !1), this.notify(a);
    });
  }
  /** Resolves once every undo and redo asked for so far has been carried out. */
  whenRestored() {
    return this.restoreQueue.then(() => {
    });
  }
}
const Jg = ["youtube", "vimeo", "loom", "gamma"], Mo = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  gamma: "Gamma"
}), Qg = Object.freeze(["youtube", "vimeo", "loom"]), Ye = (n) => Qg.includes(n), n_ = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com",
  "https://gamma.app"
]), ty = Object.freeze({ width: 320, height: 180 }), ey = Object.freeze({ width: 640, height: 360 }), gh = (n) => n === "gamma" ? ey : ty, Ft = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), yh = /^[A-Za-z0-9_-]{11}$/, Ms = /^\d{1,12}$/, Ts = /^[0-9a-f]{6,20}$/i, bh = /^[0-9a-f]{32}$/i, wh = /^[a-z0-9]{8,40}$/, ny = /^[A-Za-z0-9-]{1,200}$/, oy = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), iy = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), sy = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]), ry = /* @__PURE__ */ new Set(["gamma.app", "www.gamma.app"]);
function kr(n) {
  if (!n) return;
  const t = String(n).trim().toLowerCase();
  let e;
  if (/^\d+$/.test(t)) e = Number(t);
  else {
    const o = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
    if (!o || !o[0]) return;
    e = Number(o[1] || 0) * 3600 + Number(o[2] || 0) * 60 + Number(o[3] || 0);
  }
  return Number.isSafeInteger(e) && e > 0 && e <= Ft.startSeconds ? e : void 0;
}
function Cr(n) {
  return n.hostname.toLowerCase().replace(/\.$/, "");
}
function ay(n) {
  const t = Cr(n), e = n.pathname.split("/").filter(Boolean);
  let o;
  if (t === "youtu.be" ? o = e[0] : e[0] === "watch" ? o = n.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(e[0]) && (o = e[1]), !o || !yh.test(o)) return null;
  const i = kr(n.searchParams.get("t") ?? n.searchParams.get("start"));
  return { provider: "youtube", id: o, url: `https://www.youtube.com/watch?v=${o}`, ...i ? { start: i } : {} };
}
function cy(n) {
  const t = Cr(n), e = n.pathname.split("/").filter(Boolean);
  let o, i;
  if (t === "player.vimeo.com") {
    if (e[0] !== "video") return null;
    o = e[1], i = n.searchParams.get("h") ?? void 0;
  } else {
    const r = e.findIndex((c) => Ms.test(c));
    if (r < 0) return null;
    o = e[r];
    const a = e[r + 1];
    a && Ts.test(a) && (i = a);
  }
  if (!o || !Ms.test(o)) return null;
  i !== void 0 && !Ts.test(i) && (i = void 0);
  const s = kr((n.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: o,
    url: i ? `https://vimeo.com/${o}/${i}` : `https://vimeo.com/${o}`,
    ...i ? { hash: i } : {},
    ...s ? { start: s } : {}
  };
}
function ly(n) {
  const t = n.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(t[0])) return null;
  const e = t[1] ? t[1].split("-").pop() : void 0;
  if (!e || !bh.test(e)) return null;
  const o = e.toLowerCase(), i = kr(n.searchParams.get("t"));
  return { provider: "loom", id: o, url: `https://www.loom.com/share/${o}`, ...i ? { start: i } : {} };
}
function hy(n) {
  const t = n.pathname.split("/").filter(Boolean);
  if (t.length !== 2 || !["docs", "public", "embed"].includes(t[0])) return null;
  const e = t[1];
  if (!ny.test(e)) return null;
  const o = t[0] === "embed" ? e : e.split("-").pop();
  if (!o || !wh.test(o)) return null;
  const i = t[0] === "embed" ? "" : e.slice(0, e.length - o.length).replace(/-+$/, "");
  return { provider: "gamma", id: o, url: `https://gamma.app/docs/${i ? `${i}-` : ""}${o}` };
}
function ui(n) {
  if (typeof n != "string") return null;
  const t = n.trim();
  if (!t || t.length > Ft.urlLength || /\s/.test(t)) return null;
  let e;
  try {
    e = new URL(/^[a-z][a-z0-9+.-]*:/i.test(t) ? t : `https://${t}`);
  } catch {
    return null;
  }
  if (e.protocol !== "https:" && e.protocol !== "http:" || e.username || e.password || e.port) return null;
  const o = Cr(e);
  return oy.has(o) ? ay(e) : iy.has(o) ? cy(e) : sy.has(o) ? ly(e) : ry.has(o) ? hy(e) : null;
}
const o_ = (n) => ui(n) !== null;
function dy(n, { play: t = !1 } = {}) {
  const e = t ? "1" : "0";
  switch (n?.provider) {
    case "youtube": {
      if (!yh.test(n.id)) return null;
      const o = new URLSearchParams({ autoplay: e, rel: "0", playsinline: "1", modestbranding: "1" });
      return n.start && o.set("start", String(n.start)), `https://www.youtube-nocookie.com/embed/${n.id}?${o}`;
    }
    case "vimeo": {
      if (!Ms.test(n.id)) return null;
      const o = new URLSearchParams({ autoplay: e, dnt: "1" });
      return n.hash && Ts.test(n.hash) && o.set("h", n.hash), `https://player.vimeo.com/video/${n.id}?${o}${n.start ? `#t=${n.start}s` : ""}`;
    }
    case "loom": {
      if (!bh.test(n.id)) return null;
      const o = new URLSearchParams({ autoplay: e, hide_owner: "true", hideEmbedTopBar: "true" });
      return n.start && o.set("t", String(n.start)), `https://www.loom.com/embed/${n.id}?${o}`;
    }
    case "gamma":
      return wh.test(n.id) ? `https://gamma.app/embed/${n.id}` : null;
    default:
      return null;
  }
}
const uy = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, Oa = (n, t) => typeof n != "string" ? void 0 : n.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t) || void 0, Ra = (n) => typeof n == "number" && Number.isFinite(n) && n > 0 && n <= 1e4 ? Math.round(n) : void 0;
function vh(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return { ok: !1, message: "must be an object with the video's url." };
  const t = n, e = ["url", "provider", "id", "hash", "start", "title", "author", "poster", "posterWidth", "posterHeight"], o = Object.keys(t).filter((d) => !e.includes(d));
  if (o.length) return { ok: !1, message: `has fields it does not take: ${o.join(", ")}.` };
  const i = ui(t.url);
  if (!i) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address, or a gamma's address (gamma.app/docs/...)." };
  if (t.provider !== void 0 && t.provider !== i.provider) return { ok: !1, message: "provider does not match the url." };
  if (t.id !== void 0 && t.id !== i.id) return { ok: !1, message: "id does not match the url." };
  if (t.poster !== void 0 && (typeof t.poster != "string" || t.poster.length > Ft.urlLength || !uy.test(t.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const s = t.start === void 0 ? i.start : Number.isSafeInteger(t.start) && t.start > 0 && t.start <= Ft.startSeconds ? t.start : NaN;
  if (Number.isNaN(s)) return { ok: !1, message: `start must be whole seconds from 1 to ${Ft.startSeconds}.` };
  const r = Oa(t.title, Ft.titleLength), a = Oa(t.author, Ft.authorLength), c = Ra(t.posterWidth), l = Ra(t.posterHeight);
  return {
    ok: !0,
    media: {
      ...i,
      ...s ? { start: s } : {},
      ...r ? { title: r } : {},
      ...a ? { author: a } : {},
      ...typeof t.poster == "string" ? { poster: t.poster } : {},
      ...c && l ? { posterWidth: c, posterHeight: l } : {}
    }
  };
}
function xh(n, t) {
  n.media = { ...t }, n.text = "", n.shape = "rectangle", n.vectorPath = "rectangle", n.shapeHint = "rectangle", n.imageFit = "cover";
  const e = t.provider === "gamma" ? "#22163f" : "#111418";
  n.backgroundColor = e, n.borderColor = e, n.showTextTab = !1, t.poster ? (n.image = t.poster, n.imageOrigWidth = t.posterWidth || 480, n.imageOrigHeight = t.posterHeight || 360) : delete n.image;
}
function mn(n) {
  if (!n || !Jg.includes(n.provider)) return "Video";
  const t = Mo[n.provider];
  return Ye(n.provider) ? n.title ? `Video: ${n.title} (${t})` : `${t} video` : n.title ? `${t}: ${n.title}` : t;
}
function be(n = 10) {
  const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let e = "";
  for (let o = 0; o < n; o++)
    e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
function fi(n) {
  function t(a) {
    return parseInt(a, 16) || 0;
  }
  function e(a) {
    const c = t(a) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }
  function o(a) {
    return 0.2126 * e(a.substr(1, 2)) + 0.7152 * e(a.substr(3, 2)) + 0.0722 * e(a.substr(-2));
  }
  function i(a, c) {
    const l = o(a), d = o(c);
    return (Math.max(l, d) + 0.05) / (Math.min(l, d) + 0.05);
  }
  const s = i(n || "#fff", "#ffffff"), r = i(n || "#fff", "#000000");
  return s > r ? "#ffffff" : "#000000";
}
function fy(n, t = "normal 10pt Arial") {
  const e = String(n).split(`
`), o = t.split(" "), i = "normal", s = o?.[0]?.includes("pt") ? parseFloat(o?.[0]?.replace(/pt/gi, "")) : 10, r = o?.slice(1).join(" ").trim();
  if (typeof document > "u")
    return {
      width: Math.max(...e.map((h) => h.length)) * s * 0.6,
      height: e.length * s * 1.4 + 10
    };
  const a = document.createElement("canvas"), c = [], l = 0.98;
  if (e.forEach((h) => {
    const u = a.getContext("2d");
    if (!u) return;
    const f = s * l;
    u.font = `${i} ${f}pt ${r}`, c.push(u.measureText(h));
  }), a.remove(), c.length === 0)
    return {
      width: Math.max(...e.map((h) => h.length)) * s * 0.6,
      height: e.length * s * 1.4 + 10
    };
  let d = 0;
  return c.forEach((h) => {
    d += (h.actualBoundingBoxAscent || s) + (h.actualBoundingBoxDescent || s * 0.3) + 5;
  }), {
    width: Math.max(...c.map((h) => h.width)),
    height: d + 10
  };
}
function Er(n, t) {
  const e = (s) => {
    const r = (s || "").replace("#", "");
    if (r.length < 6) return 0;
    const a = (h) => {
      const u = h / 255;
      return u <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4);
    }, c = a(parseInt(r.substr(0, 2), 16) || 0), l = a(parseInt(r.substr(2, 2), 16) || 0), d = a(parseInt(r.substr(4, 2), 16) || 0);
    return 0.2126 * c + 0.7152 * l + 0.0722 * d;
  }, o = e(n), i = e(t);
  return (Math.max(o, i) + 0.05) / (Math.min(o, i) + 0.05);
}
function py(n) {
  return n?.path ? ao(n.path) : { x: 0, y: 0, x2: 100, y2: 100, width: 100, height: 100, cx: 50, cy: 50 };
}
function my(n, t) {
  return vr(n, t);
}
function gy(n, t) {
  const e = String(n).split(/ /g), i = String(n).split("").length / t, s = [];
  let r = [], a = 0;
  return e.forEach((c) => {
    a += c.length, a < i || s.length === t - 1 ? r.push(c) : (s.push(r.join(" ")), a = c.length, r = [c]);
  }), r.length > 0 && s.push(r.join(" ")), s.join(`
`);
}
function yy(n, t) {
  return Math.floor(Math.random() * (t - n + 1)) + n;
}
function by(n, t, e, o, i = !0) {
  if (!i)
    return { width: e, height: o };
  const s = Math.min(
    e / n,
    o / t
  );
  return {
    width: n * s,
    height: t * s
  };
}
function wy(n) {
  return n.replace(/[^a-zA-Z0-9\s-]/g, "").replace(/\s+/g, "-").toLowerCase();
}
function vy(n) {
  return n instanceof HTMLElement || n instanceof SVGElement;
}
function xy(n) {
  return typeof document > "u" ? null : document.getElementById(n);
}
function _y() {
  return typeof navigator > "u" ? !1 : /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function Sy() {
  return typeof navigator > "u" ? !1 : /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}
function Ay(n) {
  n && (n.preventDefault(), n.stopPropagation());
}
function ky(n, t) {
  const e = [];
  for (let o = 0; o < n.length; o += t)
    e.push(n.slice(o, o + t));
  return e;
}
const Cy = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  _transformPath: my,
  chunk: ky,
  contrastRatio: Er,
  createMultiLineText: gy,
  el: xy,
  getBBox: py,
  getTextWidth: fy,
  guid: be,
  isElement: vy,
  isMobile: Sy,
  isSafari: _y,
  obtainProportionateWidthAndHeightForResizing: by,
  randomInt: yy,
  safeForUrls: wy,
  stopEvent: Ay,
  whiteOrBlack: fi
}, Symbol.toStringTag, { value: "Module" })), Ey = ["text/uri-list", "text/plain"], Ri = /* @__PURE__ */ new Set();
let gn = null;
function Ia(n) {
  if (!n) return null;
  const t = String(n).split(/\r?\n/).map((e) => e.trim()).filter((e) => e && !e.startsWith("#"));
  return t.length !== 1 ? null : ui(t[0]) ? t[0] : null;
}
class _h {
  constructor(t, e = {}) {
    this.onPaste = null, this.onDragOver = null, this.onDrop = null, this.onPress = null, this.slate = t, this.options = { enabled: !0, ...e };
  }
  isEnabled() {
    return this.options.enabled && this.onPaste !== null;
  }
  updateOptions(t) {
    this.options = { ...this.options, ...t }, this.options.enabled ? this.enable() : this.disable();
  }
  /** Listen for pastes on the page and drops on this canvas. */
  enable() {
    if (this.options.enabled = !0, this.onPaste || typeof document > "u") return;
    this.onPaste = (e) => this.handlePaste(e), this.onDragOver = (e) => this.handleDragOver(e), this.onDrop = (e) => this.handleDrop(e), this.onPress = () => {
      gn = this;
    }, document.addEventListener("paste", this.onPaste);
    const t = this.slate?.element;
    t?.addEventListener("dragover", this.onDragOver), t?.addEventListener("drop", this.onDrop), t?.addEventListener("pointerdown", this.onPress, !0), Ri.add(this);
  }
  disable() {
    this.options.enabled = !1, this.onPaste && document.removeEventListener("paste", this.onPaste);
    const t = this.slate?.element;
    this.onDragOver && t?.removeEventListener("dragover", this.onDragOver), this.onDrop && t?.removeEventListener("drop", this.onDrop), this.onPress && t?.removeEventListener("pointerdown", this.onPress, !0), this.onPaste = this.onDragOver = this.onDrop = null, this.onPress = null, Ri.delete(this), gn === this && (gn = null);
  }
  destroy() {
    this.disable(), this.slate = null;
  }
  /**
   * Make a media note for `url` with its centre at `at` (canvas coordinates; the
   * middle of the view when left out). False when the address is not a video a
   * note plays, or this viewer may not add notes.
   */
  add(t, e, o = "call") {
    const i = ui(t);
    if (!i || !this.canAdd()) return !1;
    const s = e ?? this.viewCentre(), r = { url: t, media: i, x: Math.round(s.x), y: Math.round(s.y), via: o }, a = this.slate.options?.events?.onMediaRequested;
    if (typeof a == "function")
      return a(r), !0;
    const c = gh(i.provider), l = {
      id: be(),
      x: r.x - c.width / 2,
      y: r.y - c.height / 2,
      width: c.width,
      height: c.height
    };
    xh(l, i);
    const d = this.slate.addNode(l);
    try {
      this.slate.selectNodes?.([d], !1);
    } catch {
    }
    return !0;
  }
  // ─── Private ─────────────────────────────────────────────────────
  canAdd() {
    const t = this.slate;
    return !!t && t.options?.enabled !== !1 && !t.isReadOnly?.() && !t.isCommentOnly?.();
  }
  viewCentre() {
    const t = this.slate.element?.getBoundingClientRect?.();
    if (!t || !t.width) return { x: 0, y: 0 };
    try {
      return this.slate.clientToWorld({ x: t.left + t.width / 2, y: t.top + t.height / 2 });
    } catch {
      return { x: 0, y: 0 };
    }
  }
  /** A paste belongs to the canvas when focus is on the page itself or inside this canvas, never in a field. */
  ownsPaste(t) {
    const e = t;
    return !e || !this.slate?.element || e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable || e.closest?.('[role="dialog"], [aria-modal="true"]') ? !1 : this.slate.element.contains(e) ? !0 : e !== document.body && e !== document.documentElement ? !1 : gn ? gn === this : Ri.size === 1;
  }
  handlePaste(t) {
    if (!this.options.enabled || t.defaultPrevented || !this.ownsPaste(t.target) || this.slate.nodes?.allNodes?.some((o) => o?.editor?.isInlineEditing?.())) return;
    const e = Ia(t.clipboardData?.getData("text/plain"));
    e && this.add(e, void 0, "paste") && t.preventDefault();
  }
  dropped(t) {
    const e = t.dataTransfer;
    if (!e) return null;
    for (const o of Ey) {
      const i = Ia(e.getData(o));
      if (i) return i;
    }
    return null;
  }
  handleDragOver(t) {
    if (!this.options.enabled || !this.canAdd()) return;
    Array.from(t.dataTransfer?.types ?? []).includes("text/uri-list") && (t.preventDefault(), t.dataTransfer && (t.dataTransfer.dropEffect = "copy"));
  }
  handleDrop(t) {
    if (!this.options.enabled || t.defaultPrevented) return;
    const e = this.dropped(t);
    if (!e) return;
    let o;
    try {
      o = this.slate.clientToWorld({ x: t.clientX, y: t.clientY });
    } catch {
      o = void 0;
    }
    this.add(e, o, "drop") && (t.preventDefault(), t.stopPropagation());
  }
}
class Sh {
  constructor(t) {
    this.el = null, this.targetNodes = [], this.boundContext = null, this.boundDismiss = null, this.boundEsc = null, this.slate = t;
  }
  /** Bind the global contextmenu handler. */
  enable() {
    this.boundContext || (this.boundContext = (t) => this.onContextMenu(t), document.addEventListener("contextmenu", this.boundContext, !0));
  }
  /** Unbind + close. */
  disable() {
    this.boundContext && (document.removeEventListener("contextmenu", this.boundContext, !0), this.boundContext = null), this.close();
  }
  // ─── Private ─────────────────────────────────────────────────────
  onContextMenu(t) {
    const e = t.target;
    if (e?.closest?.(".sb-inline-editor")) {
      this.close();
      return;
    }
    const i = e?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
    if (!i) {
      this.close();
      return;
    }
    const s = this.slate.nodes?.one?.(i);
    if (!s) return;
    if (t.preventDefault(), this.slate.governanceOf?.(s)) {
      this.close(), this.slate.selectNodes?.([s], !1);
      return;
    }
    (this.slate.getSelectedNodes?.() || []).includes(s) || this.slate.selectNodes?.([s], !1), this.open(t.clientX, t.clientY);
  }
  open(t, e) {
    this.close();
    const o = document.createElement("div");
    o.className = "sb-context-menu", o.style.cssText = "position:fixed;z-index:100000;background:#fff;border:1px solid #e3e5ea;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,0.18);padding:4px 0;min-width:180px;font:13px/1.4 system-ui,-apple-system,sans-serif;color:#222;user-select:none;", o.style.left = `${t}px`, o.style.top = `${e}px`, this.targetNodes = [...this.slate.getSelectedNodes?.() || []].filter(
      (a) => !this.slate.governanceOf?.(a)
    );
    const i = this.targetNodes.length, s = [
      { label: "Bring to front", act: () => this.forEachTarget((a) => a.toFront?.()) },
      { label: "Send to back", act: () => this.forEachTarget((a) => a.toBack?.()) },
      { label: "Duplicate", act: () => this.duplicateTargets() },
      { label: "Delete", act: () => this.deleteTargets(), danger: !0 }
    ];
    i >= 2 && s.push(
      { divider: !0 },
      { label: "Align left", act: () => this.slate.alignNodes?.("left", this.targetNodes) },
      { label: "Align center", act: () => this.slate.alignNodes?.("centerH", this.targetNodes) },
      { label: "Align right", act: () => this.slate.alignNodes?.("right", this.targetNodes) },
      { label: "Align top", act: () => this.slate.alignNodes?.("top", this.targetNodes) },
      { label: "Align middle", act: () => this.slate.alignNodes?.("middle", this.targetNodes) },
      { label: "Align bottom", act: () => this.slate.alignNodes?.("bottom", this.targetNodes) }
    ), i >= 3 && s.push(
      { label: "Distribute horizontally", act: () => this.slate.distributeNodes?.("horizontal", this.targetNodes) },
      { label: "Distribute vertically", act: () => this.slate.distributeNodes?.("vertical", this.targetNodes) }
    );
    for (const a of s) {
      if (a.divider) {
        const l = document.createElement("div");
        l.style.cssText = "height:1px;background:#e3e5ea;margin:4px 0;", o.appendChild(l);
        continue;
      }
      const c = document.createElement("div");
      c.textContent = a.label || "", c.style.cssText = "padding:7px 16px;cursor:pointer;white-space:nowrap;" + (a.danger ? "color:#d32f2f;" : ""), c.addEventListener("mouseenter", () => {
        c.style.background = a.danger ? "#fdecea" : "#f2f4f7";
      }), c.addEventListener("mouseleave", () => {
        c.style.background = "";
      }), c.addEventListener("click", (l) => {
        l.stopPropagation();
        try {
          a.act?.();
        } catch {
        }
        this.close();
      }), o.appendChild(c);
    }
    document.body.appendChild(o), this.el = o;
    const r = o.getBoundingClientRect();
    r.right > window.innerWidth && (o.style.left = `${Math.max(4, window.innerWidth - r.width - 8)}px`), r.bottom > window.innerHeight && (o.style.top = `${Math.max(4, window.innerHeight - r.height - 8)}px`), this.boundDismiss = (a) => {
      this.el && !this.el.contains(a.target) && this.close();
    }, this.boundEsc = (a) => {
      a.key === "Escape" && this.close();
    }, setTimeout(() => {
      this.boundDismiss && document.addEventListener("pointerdown", this.boundDismiss, !0), this.boundEsc && document.addEventListener("keydown", this.boundEsc, !0);
    }, 0);
  }
  close() {
    this.el && (this.el.remove(), this.el = null), this.boundDismiss && (document.removeEventListener("pointerdown", this.boundDismiss, !0), this.boundDismiss = null), this.boundEsc && (document.removeEventListener("keydown", this.boundEsc, !0), this.boundEsc = null);
  }
  forEachTarget(t) {
    for (const e of this.targetNodes) t(e);
  }
  /** Delete the target nodes (removeNode broadcasts onNodeDeleted → persists). */
  deleteTargets() {
    if (!(this.slate.isReadOnly?.() || this.slate.isCommentOnly?.())) {
      for (const t of [...this.targetNodes]) this.slate.removeNode?.(t.id);
      this.slate.clearSelection?.();
    }
  }
  /** Duplicate these notes (offset +20,+20, connections between them kept) and select the copies. */
  duplicate(t) {
    this.targetNodes = [...t], this.duplicateTargets();
  }
  /** Duplicate the target nodes offset (+20,+20); addNode broadcasts → persists. */
  duplicateTargets() {
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    const t = [], e = /* @__PURE__ */ new Map(), o = new Set(this.targetNodes.map((s) => s.id));
    for (const s of this.targetNodes) {
      let r;
      try {
        r = JSON.parse(JSON.stringify(s.options || {}));
      } catch {
        r = { ...s.options || {} };
      }
      const a = r.id;
      r.id = be(), r.x = (r.x || 0) + 20, r.y = (r.y || 0) + 20, delete r.parentArrowForChildren, delete r.noChildArrowForChildren, delete r.associations;
      try {
        const c = this.slate.addNode?.(r);
        c && (t.push(c), a && e.set(a, c));
      } catch {
      }
    }
    const i = [];
    for (const s of this.targetNodes) {
      const r = s.relationships?.assocMap;
      if (r) {
        for (const a of r.values())
          if (o.has(a.childId)) {
            let c = {};
            try {
              c = JSON.parse(JSON.stringify(a));
            } catch {
              c = { ...a };
            }
            delete c.id, delete c.childId, delete c.parentId, i.push({
              parentSrcId: s.id,
              childSrcId: a.childId,
              data: c
            });
          }
      }
    }
    if (t.length > 0) {
      const s = () => {
        this.slate.selectNodes?.(t, !1);
        for (const a of i) {
          const c = e.get(a.parentSrcId), l = e.get(a.childSrcId);
          if (c && l)
            try {
              c.relationships?.addAssociation?.(l, a.data);
            } catch {
            }
        }
      }, r = t.map((a) => a?.ready).filter(Boolean);
      r.length ? Promise.all(r).then(s).catch(s) : setTimeout(s, 120);
    }
  }
}
const zn = class zn {
  constructor(t, e = {}) {
    this.boundHandler = null, this.clipboard = [], this.clipboardEdges = [], this.pasteCount = 0, this.nudgeFrom = null, this.nudgeTimer = null, this.slate = t, this.options = {
      enabled: !0,
      nudgeDistance: 5,
      ...e
    };
  }
  /** Bind global keyboard shortcuts */
  bindGlobal() {
    this.boundHandler || (this.boundHandler = (t) => this.handleKeyDown(t), document.addEventListener("keydown", this.boundHandler), console.log("KEYBOARD_DEBUG: Global bindings active"));
  }
  /** Unbind global keyboard shortcuts */
  unbindGlobal() {
    this.boundHandler && (document.removeEventListener("keydown", this.boundHandler), this.boundHandler = null, console.log("KEYBOARD_DEBUG: Global bindings removed"));
  }
  /** Enable keyboard shortcuts */
  enable() {
    this.options.enabled = !0;
  }
  /** Disable keyboard shortcuts (keeps bindings, ignores events) */
  disable() {
    this.options.enabled = !1;
  }
  // ─── Private ─────────────────────────────────────────────────────
  handleKeyDown(t) {
    if (!this.options.enabled) return;
    const e = t.target;
    if (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable)
      return;
    const o = zn.isTypingKey(t), i = t.ctrlKey || t.metaKey;
    if (!(e instanceof Element && e !== document.body && e !== document.documentElement && !this.slate.element.contains(e) && (!i || e.closest(zn.MODAL_SURFACES))) && !this.offerKeyToPolicy(t) && !(o && t.key !== "?" && this.typeIntoSelected(t))) {
      if (i && !t.altKey) {
        const r = /^[a-z]$/i.test(t.key) ? t.key.toLowerCase() : t.code === "KeyZ" ? "z" : t.code === "KeyY" ? "y" : "";
        if (r === "z") {
          t.shiftKey ? this.redo(t) : this.undo(t);
          return;
        }
        if (r === "y" && !t.shiftKey) {
          this.redo(t);
          return;
        }
      }
      switch (t.key) {
        case "Delete":
        case "Backspace":
          this.deleteSelected(t);
          break;
        case "a":
          i && this.selectAll(t);
          break;
        case "c":
          i && this.copySelected(t);
          break;
        case "v":
          i && this.pasteClipboard(t);
          break;
        case "d":
          i && this.duplicateSelected(t);
          break;
        case "g":
        case "G":
          i && (t.preventDefault(), t.shiftKey ? this.slate.ungroupNodes?.() : this.slate.groupNodes?.());
          break;
        case "]":
          i && this.bringToFront(t);
          break;
        case "[":
          i && this.sendToBack(t);
          break;
        case "Escape":
          if (this.stopPlayingMedia()) {
            t.preventDefault();
            break;
          }
          this.deselect(t);
          break;
        case "?":
          console.log(
            `SlateboxJS Keyboard Shortcuts:
  Delete/Backspace — remove selected
  Ctrl+Z — undo
  Ctrl+Shift+Z or Ctrl+Y — redo
  Ctrl+A — select all
  Ctrl+C / Ctrl+V — copy / paste
  Ctrl+D — duplicate
  Ctrl+] / Ctrl+[ — bring to front / send to back
  Escape — deselect
  Arrow keys — nudge selected (Shift = larger step)
  Tab — focus next node
  Enter/Space — select focused node
  ? — show this help`
          ), this.slate.announce?.("Keyboard shortcuts reference logged to console");
          break;
        case "F2":
          this.startInlineEditSelected(t);
          break;
        case "Enter":
          if (t.repeat && e.matches("[data-node-id]") || this.startInlineEditSelected(t)) break;
          this.selectFocused(t);
          break;
        case " ":
          this.selectFocused(t);
          break;
        case "Tab":
          if (!t.shiftKey) {
            const r = this.slate.getSelectedNodes()[0];
            r?.svgGroup.node === e && r.focusFirstConnectionHandle() && t.preventDefault();
          }
          break;
        case "ArrowUp":
        case "ArrowDown":
        case "ArrowLeft":
        case "ArrowRight":
          this.handleArrowKey(t);
          break;
      }
    }
  }
  deleteSelected(t) {
    const e = this.slate.getSelectedNodes();
    if (e.length === 0 || this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    t.preventDefault();
    const o = [...e].filter((i) => this.caps(i).canDelete !== !1);
    if (o.length !== 0) {
      for (const i of o)
        i.options?.isComment && !this.slate.canRemoveComments?.() || this.slate.removeNode(i.id);
      this.slate.clearSelection();
    }
  }
  /** What may be done to `node` (everything, unless a host policy governs it). */
  caps(t) {
    return this.slate.capabilitiesOf?.(t) ?? {};
  }
  /** Whether a host policy governs `node`. */
  governed(t) {
    return !!this.slate.governanceOf?.(t);
  }
  /** Give a key to the policy of the single selected governed note. True when it handled the key. */
  offerKeyToPolicy(t) {
    const e = this.slate.getSelectedNodes?.() ?? [];
    if (e.length !== 1) return !1;
    const o = e[0], i = this.slate.governanceOf?.(o);
    if (!i?.policy?.onKeyDown || o.editor?.isInlineEditing?.()) return !1;
    const s = this.slate;
    if (s.options?.enabled === !1 || s.isReadOnly?.() || s.isCommentOnly?.()) return !1;
    try {
      return i.policy.onKeyDown(o, t) === !0;
    } catch (r) {
      return console.warn("DRAG_POLICY: onKeyDown threw", r), !1;
    }
  }
  undo(t) {
    t.preventDefault(), typeof this.slate.undo == "function" ? this.slate.undo() : this.slate.undoRedo?.undo();
  }
  redo(t) {
    t.preventDefault(), typeof this.slate.redo == "function" ? this.slate.redo() : this.slate.undoRedo?.redo();
  }
  selectAll(t) {
    t.preventDefault();
    const e = this.slate.nodes.allNodes;
    e.length > 0 && this.slate.selectNodes(e, !1);
  }
  /** Stop every video playing on the slate; true when one was. */
  stopPlayingMedia() {
    let t = !1;
    for (const e of this.slate.nodes?.allNodes ?? [])
      e?.media?.isPlaying?.() && (e.media.stop(), t = !0);
    return t;
  }
  deselect(t) {
    if (t.preventDefault(), this.slate.getEnteredGroupId?.()) {
      this.slate.exitGroup?.();
      return;
    }
    this.slate.clearSelection();
  }
  /**
   * A serializable snapshot of a node's paintable options — enough to recreate
   * it, minus identity (id) and relationship arrays (which reference the OLD node
   * ids and would create dangling connections on a copy).
   */
  snapshotNode(t) {
    let e = {};
    try {
      e = JSON.parse(JSON.stringify(t.options || {}));
    } catch {
      e = { ...t.options || {} };
    }
    const o = e.id;
    return delete e.id, delete e.parentArrowForChildren, delete e.noChildArrowForChildren, delete e.associations, delete e.relationships, o && (e.__srcId = o), e;
  }
  /**
   * Capture the connectors whose BOTH endpoints are within `nodes` — the internal
   * edges of a selection. Duplicating/pasting a connected group must recreate these
   * between the copies (Miro parity), or the copies come out disconnected.
   */
  internalEdges(t) {
    const e = new Set(t.map((i) => i.id)), o = [];
    for (const i of t) {
      const s = i.relationships?.assocMap;
      if (s) {
        for (const r of s.values())
          if (e.has(r.childId)) {
            let a = {};
            try {
              a = JSON.parse(JSON.stringify(r));
            } catch {
              a = { ...r };
            }
            delete a.id, delete a.childId, delete a.parentId, o.push({ parentSrcId: i.id, childSrcId: r.childId, data: a });
          }
      }
    }
    return o;
  }
  /** Ctrl/Cmd+C — copy the selected nodes to the internal clipboard. */
  copySelected(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter(
      (o) => this.caps(o).canDuplicate !== !1
    );
    e.length !== 0 && (t.preventDefault(), this.clipboard = e.map((o) => this.snapshotNode(o)), this.clipboardEdges = this.internalEdges(e), this.pasteCount = 0, this.slate.announce?.(`Copied ${this.clipboard.length} node(s)`));
  }
  /** Ctrl/Cmd+V — paste the clipboard nodes (offset), then select the copies. */
  pasteClipboard(t) {
    this.clipboard.length !== 0 && (t.preventDefault(), this.pasteCount++, this.createCopies(this.clipboard, 20 * this.pasteCount, this.clipboardEdges));
  }
  /** Ctrl/Cmd+] — bring the selected node(s) to the front of the z-order. */
  bringToFront(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter((o) => !this.governed(o));
    if (e.length !== 0) {
      t.preventDefault();
      for (const o of e) o.toFront?.();
    }
  }
  /** Ctrl/Cmd+[ — send the selected node(s) to the back of the z-order. */
  sendToBack(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter((o) => !this.governed(o));
    if (e.length !== 0) {
      t.preventDefault();
      for (const o of e) o.toBack?.();
    }
  }
  /** Ctrl/Cmd+D — duplicate the current selection in place (offset). */
  duplicateSelected(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter(
      (i) => this.caps(i).canDuplicate !== !1
    );
    if (e.length === 0) return;
    t.preventDefault();
    const o = e.map((i) => this.snapshotNode(i));
    this.createCopies(o, 20, this.internalEdges(e));
  }
  /**
   * Create fresh nodes from option snapshots, offset by (offset,offset) and each
   * given a new id, then select the new nodes. addNode() broadcasts onNodeAdded,
   * so copies persist + sync to collab peers like any other added node.
   */
  createCopies(t, e, o = []) {
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    const i = [], s = /* @__PURE__ */ new Map();
    for (const r of t) {
      const a = { ...r }, c = a.__srcId;
      delete a.__srcId, a.id = be(), a.x = (a.x || 0) + e, a.y = (a.y || 0) + e;
      try {
        const l = this.slate.addNode(a);
        l && (i.push(l), c && s.set(c, l));
      } catch {
      }
    }
    if (i.length > 0) {
      const r = () => {
        this.slate.selectNodes?.(i, !1);
        for (const c of o) {
          const l = s.get(c.parentSrcId), d = s.get(c.childSrcId);
          if (l && d)
            try {
              l.relationships?.addAssociation?.(d, c.data);
            } catch {
            }
        }
      }, a = i.map((c) => c?.ready).filter(Boolean);
      a.length ? Promise.all(a).then(r).catch(r) : setTimeout(r, 120), this.slate.announce?.(`Pasted ${i.length} node(s)`);
    }
  }
  nudge(t, e, o) {
    const i = this.slate.getSelectedNodes().filter((s) => !this.governed(s));
    if (i.length === 0) {
      o.preventDefault();
      return;
    }
    o.preventDefault(), this.nudgeTimer || (this.nudgeFrom = new Map(i.map((s) => [s, { x: s.options.x || 0, y: s.options.y || 0 }])));
    for (const s of i) {
      const r = (s.options.x || 0) + t, a = (s.options.y || 0) + e;
      s.position(r, a);
    }
    this.nudgeTimer && clearTimeout(this.nudgeTimer), this.nudgeTimer = setTimeout(() => {
      this.nudgeTimer = null;
      const s = (this.slate.getSelectedNodes?.() || []).filter((c) => !this.governed(c)), r = this.nudgeFrom;
      this.nudgeFrom = null;
      const a = s.length === 1 ? r?.get(s[0]) : void 0;
      if (a) {
        const c = s[0], l = { x: (c.options.x || 0) + (c.options.width || 0) / 2, y: (c.options.y || 0) + (c.options.height || 0) / 2 }, d = this.slate.offerFreeDrop?.(c, l, a);
        if (d === "refused" && c.position(a.x, a.y, () => this.slate.updateSelectionResizeRotate?.()), d) return;
      }
      s.length > 0 && this.slate.broadcast?.("onNodesMove", {
        nodeOptions: s.map((c) => ct(c.options))
      });
    }, 250);
  }
  handleArrowKey(t) {
    if (this.slate.getSelectedNodes().length > 0) {
      const o = this.options.nudgeDistance, i = t.shiftKey ? o * 4 : o;
      switch (t.key) {
        case "ArrowUp":
          this.nudge(0, -i, t);
          break;
        case "ArrowDown":
          this.nudge(0, i, t);
          break;
        case "ArrowLeft":
          this.nudge(-i, 0, t);
          break;
        case "ArrowRight":
          this.nudge(i, 0, t);
          break;
      }
    } else {
      const o = this.slate.getAllNodes().filter((a) => this.caps(a).canSelect !== !1);
      if (o.length === 0) return;
      const i = document.activeElement, s = o.findIndex((a) => a.svgGroup?.node === i);
      let r = s;
      t.key === "ArrowRight" || t.key === "ArrowDown" ? r = s < 0 ? 0 : Math.min(s + 1, o.length - 1) : r = s < 0 ? o.length - 1 : Math.max(s - 1, 0), r >= 0 && r < o.length && (t.preventDefault(), o[r].svgGroup?.node?.focus());
    }
  }
  selectFocused(t) {
    const e = document.activeElement, i = this.slate.getAllNodes().find((s) => s.svgGroup?.node === e);
    i && (t.preventDefault(), this.slate.selectNodes([i], !1));
  }
  /** A key press that produces one character of text, with no Ctrl/Cmd/Alt chord. */
  static isTypingKey(t) {
    return t.ctrlKey || t.metaKey || t.altKey || t.isComposing ? !1 : typeof t.key == "string" && Array.from(t.key).length === 1;
  }
  /**
   * Type-to-edit: with exactly one editable note selected and no editor open, a
   * character key opens the note's editor with the caret after its existing text and
   * types that character there. It appends; it never replaces what the note says.
   *
   * Returns false (leaving the key to its existing meaning) for read-only and
   * comment-only viewers, locked notes, comments, artwork and multi-selections, and
   * whenever keyboard focus is on some other control of the canvas.
   */
  typeIntoSelected(t) {
    if (t.defaultPrevented) return !1;
    const e = this.slate.getSelectedNodes?.() ?? this.slate.selectedNodes ?? [];
    if (e.length !== 1) return !1;
    const o = e[0];
    if (!o?.canEditTextInline?.() || o.editor?.isInlineEditing?.()) return !1;
    const i = t.target, s = o.svgGroup?.node, r = !!s && s.contains(i), a = i === document.body || i === document.documentElement || i === this.slate.element || i === this.slate.canvas?.node;
    return !r && !a || t.key === " " && !a ? !1 : (t.preventDefault(), o.editor.startInline({ caret: "end", insert: t.key, heldKey: t.key }) === !0);
  }
  /**
   * If exactly one node is selected, begin inline text editing on it.
   * Returns true when it started an edit (so callers can stop falling through).
   * Skips SVG-content nodes (they have no editable text).
   */
  startInlineEditSelected(t) {
    const e = this.slate.selectedNodes || [];
    if (e.length !== 1) return !1;
    const o = e[0];
    if (o?.media?.hasMedia?.())
      return t.preventDefault(), o.media.play(), !0;
    if (!o?.editor?.startInline || o.nestedSvg) return !1;
    const i = this.slate;
    return o.options?.isLocked || i?.capabilitiesOf?.(o).canEditText === !1 || i?.options?.enabled === !1 || i?.isReadOnly?.() || i?.isCommentOnly?.() && !o.options?.isComment ? !1 : (t.preventDefault(), o.editor.startInline(), !0);
  }
};
zn.MODAL_SURFACES = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"]';
let Bo = zn;
class Ah {
  constructor(t) {
    this.steps = [], this.currentStep = -1, this.isActive = !1, this.zoomLevel = 1.5, this._animRaf = null, this.slate = t;
  }
  /**
   * The notes a presentation may stop at. Decoration a host draws behind or beside
   * its own notes (a drag policy's `canSelect: false`: a workshop's lane columns and
   * captions) is scenery, never a stop.
   */
  stops() {
    const t = this.slate.nodes?.allNodes || [];
    return typeof this.slate.capabilitiesOf != "function" ? [...t] : t.filter((e) => this.slate.capabilitiesOf(e).canSelect !== !1);
  }
  /**
   * Extract presentation layout from current nodes.
   * Orders nodes by their _presentationIndex or by position (top-to-bottom, left-to-right).
   */
  extractLayout(t) {
    let e = this.stops();
    if (t?.nodeIds) {
      const o = new Set(t.nodeIds);
      e = e.filter((i) => o.has(i.id));
    }
    return e.sort((o, i) => {
      const s = o.options._presentationIndex, r = i.options._presentationIndex;
      if (s !== void 0 && r !== void 0) return s - r;
      const a = (o.options.y || 0) - (i.options.y || 0);
      return Math.abs(a) > 30 ? a : (o.options.x || 0) - (i.options.x || 0);
    }), this.steps = e.map((o, i) => ({
      nodeId: o.id,
      index: i
    })), this.steps;
  }
  /**
   * Build the hierarchical presentation layout (preziData) — a tree of root
   * nodes → children with per-node metrics + descriptions. This is the structure
   * the AI consumes to decide the presentation ORDER (ported from v1
   * slate.extractPresentationLayout). Bbox is relative to `orientData`'s left/top
   * when the host gives it (as v1 did: the origin of the SVG export the host
   * plays the presentation over), otherwise to the stops' own top-left.
   */
  extractPresentationLayout(t = {}) {
    const e = this.stops().filter((m) => !m.options?.isCategory);
    let o = 1 / 0, i = 1 / 0, s = -1 / 0, r = -1 / 0;
    e.forEach((m) => {
      const g = m.options || {};
      o = Math.min(o, g.x || 0), i = Math.min(i, g.y || 0), s = Math.max(s, (g.x || 0) + (g.width || 0)), r = Math.max(r, (g.y || 0) + (g.height || 0));
    }), isFinite(o) || (o = 0, i = 0, s = 0, r = 0);
    const a = t?.orientData, c = {
      left: Number.isFinite(a?.left) ? a.left : o,
      top: Number.isFinite(a?.top) ? a.top : i,
      width: s - o,
      height: r - i
    }, l = new Map(e.map((m) => [m.id, m])), d = (m) => (m.relationships?.associations || []).map((g) => g.childId).filter((g) => l.has(g)), h = new Set(e.flatMap(d)), u = /* @__PURE__ */ new Set(), f = (m) => {
      if (u.has(m.id)) return null;
      u.add(m.id);
      const g = m.options || {}, y = d(m).map((b) => l.get(b)).filter(Boolean);
      return {
        nodeId: m.id,
        metrics: {
          rotation: Math.ceil(g.rotate?.rotationAngle || 0),
          bbox: {
            x: Number(((g.x || 0) - c.left).toFixed(2)),
            y: Number(((g.y || 0) - c.top).toFixed(2)),
            width: Number((g.width || 0).toFixed(2)),
            height: Number((g.height || 0).toFixed(2))
          }
        },
        description: g.text || g.description || "",
        image: g.image,
        numberOfChildrenNodes: y.length,
        childrenNodes: y.map(f).filter(Boolean)
      };
    }, p = e.filter((m) => !h.has(m.id)).map(f);
    for (const m of e)
      u.has(m.id) || p.push(f(m));
    return {
      presentationHeight: Math.ceil(c.height),
      presentationWidth: Math.ceil(c.width),
      nodes: p
    };
  }
  /**
   * Set the step order explicitly (e.g. from the AI's returned ordering). IDs
   * that don't exist are skipped; any nodes the AI omitted are appended in the
   * default layout order so nothing is lost.
   */
  setStepOrder(t) {
    const e = new Set(this.stops().map((s) => s.id)), o = /* @__PURE__ */ new Set(), i = [];
    return (t || []).forEach((s) => {
      e.has(s) && !o.has(s) && (o.add(s), i.push(s));
    }), this.extractLayout().forEach((s) => {
      o.has(s.nodeId) || (o.add(s.nodeId), i.push(s.nodeId));
    }), this.steps = i.map((s, r) => ({ nodeId: s, index: r })), this.currentStep = -1, this.steps;
  }
  /** Start presentation mode */
  start(t = 450) {
    this.steps.length === 0 && this.extractLayout(), this.isActive = !0, this.currentStep = -1, this.next(t);
  }
  /** Stop presentation mode */
  stop() {
    this.stopMedia(), this.isActive = !1, this.currentStep = -1, this._animRaf !== null && (cancelAnimationFrame(this._animRaf), this._animRaf = null);
  }
  /** Stop every video playing on the slate (media notes play only while their step shows). */
  stopMedia() {
    for (const t of this.slate.nodes?.allNodes ?? []) t?.media?.stop?.();
  }
  /** Go to next step */
  next(t = 450) {
    return this.currentStep >= this.steps.length - 1 ? !1 : (this.currentStep++, this.goToStep(this.currentStep, t), !0);
  }
  /** Go to previous step */
  previous(t = 450) {
    return this.currentStep <= 0 ? !1 : (this.currentStep--, this.goToStep(this.currentStep, t), !0);
  }
  /**
   * Go to a specific step, smoothly panning+zooming the viewport so the step's
   * node is centered (P3). Pass duration 0 for an instant jump.
   */
  goToStep(t, e = 450) {
    if (t < 0 || t >= this.steps.length) return;
    this.stopMedia(), this.currentStep = t;
    const o = this.steps[t], i = this.slate.nodes.one(o.nodeId);
    if (i)
      try {
        const s = i.options, r = s.width || 0, a = s.height || 0, c = (s.x || 0) + r / 2, l = (s.y || 0) + a / 2, h = this.slate.canvas.viewbox(), u = this.slate.panZoom.getViewportSize(), f = (s.rotate?.rotationAngle || 0) * Math.PI / 180, p = Math.abs(Math.cos(f)), m = Math.abs(Math.sin(f)), g = Math.max(1, r * p + a * m), y = Math.max(1, a * p + r * m), b = Math.min(
          this.zoomLevel > 0 ? this.zoomLevel : 1,
          0.9 * u.w / g,
          0.9 * u.h / y
        ), _ = u.w / b, A = u.h / b, w = { x: c - _ / 2, y: l - A / 2, width: _, height: A };
        this.animateViewbox(
          { x: h.x, y: h.y, width: h.width, height: h.height },
          w,
          e
        );
      } catch {
      }
  }
  /** Tween the canvas viewbox from → to over `duration` ms (easeInOutQuad). */
  animateViewbox(t, e, o) {
    const i = this.slate.canvas, s = (l, d, h, u) => {
      try {
        i.viewbox(l, d, h, u);
      } catch {
      }
    };
    if (this._animRaf != null) {
      try {
        cancelAnimationFrame(this._animRaf);
      } catch {
      }
      this._animRaf = null;
    }
    if (!o || o <= 0 || typeof requestAnimationFrame > "u") {
      s(e.x, e.y, e.width, e.height);
      return;
    }
    const r = (l) => l < 0.5 ? 2 * l * l : 1 - Math.pow(-2 * l + 2, 2) / 2;
    let a = null;
    const c = (l) => {
      a === null && (a = l);
      const d = Math.min(1, (l - a) / o), h = r(d);
      s(
        t.x + (e.x - t.x) * h,
        t.y + (e.y - t.y) * h,
        t.width + (e.width - t.width) * h,
        t.height + (e.height - t.height) * h
      ), d < 1 ? this._animRaf = requestAnimationFrame(c) : this._animRaf = null;
    };
    this._animRaf = requestAnimationFrame(c);
  }
  /** Get current step index */
  getCurrentStep() {
    return this.currentStep;
  }
  /** Get total steps */
  getTotalSteps() {
    return this.steps.length;
  }
  /** Check if presentation is active */
  isPresenting() {
    return this.isActive;
  }
  /** Destroy the presentation, stopping if active */
  destroy() {
    this.stop(), this.steps = [], this.currentStep = -1, this.slate = null;
  }
}
const Nt = "http://www.w3.org/2000/svg", Pa = "http://www.w3.org/1999/xhtml", yn = Object.freeze({
  overlay: "media-note-overlay",
  play: "media-note-play",
  player: "media-note-player",
  close: "media-note-close",
  open: "media-note-open"
}), My = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox", Ty = "autoplay; encrypted-media; picture-in-picture; fullscreen", yo = (n, t, e) => Math.max(t, Math.min(e, n));
function Ny(n, t, e) {
  const o = Math.max(1, Math.floor(t / (e * 0.56)));
  return n.length <= o ? n : `${n.slice(0, Math.max(1, o - 1)).trimEnd()}…`;
}
class kh {
  constructor(t) {
    this.enabled = !0, this.overlay = null, this.playButton = null, this.player = null, this.closeButton = null, this.openButton = null, this.node = t;
  }
  // ─── Isolated class contract ─────────────────────────────────────
  enable() {
    this.enabled = !0;
  }
  /** Stops any playback; the poster stays drawn. */
  disable() {
    this.stop(), this.enabled = !1;
  }
  isEnabled() {
    return this.enabled;
  }
  /** Store a new video on the note and draw it. */
  updateOptions(t) {
    t ? this.node.options.media = { ...t } : delete this.node.options.media, this.render();
  }
  // ─── Reading ─────────────────────────────────────────────────────
  get() {
    const t = this.node?.options?.media;
    return t && typeof t == "object" && t.provider && t.id ? t : null;
  }
  hasMedia() {
    return this.get() !== null;
  }
  isPlaying() {
    return this.player !== null;
  }
  /**
   * Whether this note may play here. A host that draws a still picture of a slate
   * (a slate's card, a gallery tile, a draft, a presenter's overview) sets the
   * slate option `mediaPlayback: false`: the note shows its poster, play button
   * and caption, and pressing it does nothing (a press opens what the picture
   * stands for, as on any other note).
   */
  canPlay() {
    return this.enabled && this.node?.slate?.options?.mediaPlayback !== !1;
  }
  // ─── Drawing ─────────────────────────────────────────────────────
  /** Draw (or redraw, after a resize) the poster's play button and caption. */
  render() {
    this.removeOverlay();
    const t = this.get(), e = this.node?.svgGroup?.node;
    if (!t || !e) {
      this.player && this.stop();
      return;
    }
    const o = Number(this.node.options.width) || 0, i = Number(this.node.options.height) || 0;
    if (o <= 0 || i <= 0) return;
    const { x: s, y: r } = this.origin(), a = document.createElementNS(Nt, "g");
    a.setAttribute("class", yn.overlay), a.setAttribute("data-media-provider", t.provider);
    const c = yo(i * 0.075, 9, 18), l = Math.round(c * 0.8 * 10) / 10, d = yo(o * 0.03, 6, 14), h = Math.round(c * 1.35 + l * 1.35 + d), u = i >= 70 && o >= 90;
    if (u) {
      const w = document.createElementNS(Nt, "rect");
      w.setAttribute("x", String(s)), w.setAttribute("y", String(r + i - h)), w.setAttribute("width", String(o)), w.setAttribute("height", String(h)), w.setAttribute("fill", "#000000"), w.setAttribute("fill-opacity", "0.58"), w.setAttribute("pointer-events", "none"), a.appendChild(w);
      const v = Mo[t.provider] || "Video", x = Ye(t.provider), S = x ? t.author ? `${v} · ${t.author}` : v : `${v} · ${t.url.replace(/^https:\/\//, "")}`, k = [
        [t.title || (x ? `${v} video` : v), c, "700", "1"],
        [S, l, "500", "0.82"]
      ];
      let C = r + i - h + d / 2 + c;
      for (const [M, O, I, R] of k) {
        const E = document.createElementNS(Nt, "text");
        E.setAttribute("x", String(s + d)), E.setAttribute("y", String(Math.round(C * 10) / 10)), E.setAttribute("font-family", "Manrope, Arial, sans-serif"), E.setAttribute("font-size", String(O)), E.setAttribute("font-weight", I), E.setAttribute("fill", "#ffffff"), E.setAttribute("fill-opacity", R), E.setAttribute("pointer-events", "none"), E.textContent = Ny(M, o - d * 2, O), a.appendChild(E), C += O * 1.35;
      }
    }
    const f = yo(Math.min(o, i) * 0.16, 12, 36), p = s + o / 2, m = r + (u ? (i - h) / 2 : i / 2), g = this.canPlay(), y = document.createElementNS(Nt, "g");
    y.setAttribute("class", yn.play), g ? (y.setAttribute("role", "button"), y.setAttribute("tabindex", "0"), y.setAttribute("aria-label", Ye(t.provider) ? `Play ${mn(t)}` : `Open ${mn(t)} here`), y.setAttribute("style", "cursor:pointer")) : (y.setAttribute("aria-hidden", "true"), y.setAttribute("pointer-events", "none"));
    const b = document.createElementNS(Nt, "circle");
    b.setAttribute("cx", String(p)), b.setAttribute("cy", String(m)), b.setAttribute("r", String(f)), b.setAttribute("fill", "#000000"), b.setAttribute("fill-opacity", "0.62"), b.setAttribute("stroke", "#ffffff"), b.setAttribute("stroke-width", String(yo(f * 0.09, 1.5, 3))), y.appendChild(b);
    const _ = document.createElementNS(Nt, "path"), A = f * 0.42;
    _.setAttribute("d", `M ${p - A * 0.7} ${m - A} L ${p + A} ${m} L ${p - A * 0.7} ${m + A} Z`), _.setAttribute("fill", "#ffffff"), _.setAttribute("pointer-events", "none"), y.appendChild(_), a.appendChild(y), g && this.bindActivate(y, () => this.play()), e.appendChild(a), this.overlay = a, this.playButton = y, e.setAttribute("aria-label", mn(t)), e.setAttribute("data-media-note", t.provider), this.player && (a.setAttribute("display", "none"), this.sizePlayer());
  }
  /** Redraw for a new size (Node.setSize calls this). */
  update() {
    this.hasMedia() && this.render();
  }
  // ─── Playing ─────────────────────────────────────────────────────
  /** Put the player over the poster and start it. Returns false when there is nothing to play. */
  play() {
    const t = this.get(), e = this.node?.svgGroup?.node;
    if (!this.canPlay() || !t || !e) return !1;
    if (this.player) return !0;
    const o = dy(t, { play: !0 });
    if (!o) return !1;
    const i = document.createElementNS(Nt, "foreignObject");
    i.setAttribute("class", yn.player);
    const s = document.createElementNS(Pa, "div");
    s.setAttribute("style", "width:100%;height:100%;margin:0;padding:0;background:#000;overflow:hidden");
    const r = document.createElementNS(Pa, "iframe");
    r.setAttribute("src", o), r.setAttribute("title", mn(t)), r.setAttribute("sandbox", My), r.setAttribute("allow", Ty), r.setAttribute("allowfullscreen", ""), r.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), r.setAttribute("style", "width:100%;height:100%;border:0;display:block"), s.appendChild(r), i.appendChild(s), e.appendChild(i), this.player = i;
    const a = document.createElementNS(Nt, "g");
    a.setAttribute("class", yn.close), a.setAttribute("role", "button"), a.setAttribute("tabindex", "0"), a.setAttribute("aria-label", Ye(t.provider) ? "Stop the video" : `Close ${Mo[t.provider]}`), a.setAttribute("style", "cursor:pointer");
    const c = document.createElementNS(Nt, "circle");
    c.setAttribute("r", "11"), c.setAttribute("fill", "#000000"), c.setAttribute("fill-opacity", "0.72"), c.setAttribute("stroke", "#ffffff"), c.setAttribute("stroke-width", "1.5"), a.appendChild(c);
    const l = document.createElementNS(Nt, "path");
    return l.setAttribute("d", "M -4 -4 L 4 4 M 4 -4 L -4 4"), l.setAttribute("stroke", "#ffffff"), l.setAttribute("stroke-width", "2"), l.setAttribute("stroke-linecap", "round"), l.setAttribute("pointer-events", "none"), a.appendChild(l), e.appendChild(a), this.closeButton = a, this.bindActivate(a, () => this.stop()), Ye(t.provider) || this.addOpenButton(e, t), this.overlay && this.overlay.setAttribute("display", "none"), this.sizePlayer(), this.node.slate?.announce?.(`${Ye(t.provider) ? "Playing" : "Showing"} ${mn(t)}`), !0;
  }
  /** Take the player away and show the poster again. */
  stop() {
    const t = this.player !== null;
    if (this.player?.remove(), this.player = null, this.closeButton?.remove(), this.closeButton = null, this.openButton?.remove(), this.openButton = null, this.overlay && this.overlay.removeAttribute("display"), t)
      try {
        this.playButton?.focus?.({ preventScroll: !0 });
      } catch {
      }
  }
  toggle() {
    this.player ? this.stop() : this.play();
  }
  destroy() {
    this.stop(), this.removeOverlay(), this.node = null;
  }
  // ─── Private ─────────────────────────────────────────────────────
  /** Where the note's box starts inside its group (the background shape's corner). */
  origin() {
    const t = this.node.backgroundRect, e = Number(t?.x?.()) || 0, o = Number(t?.y?.()) || 0;
    return { x: e, y: o };
  }
  sizePlayer() {
    if (!this.player) return;
    const t = Number(this.node.options.width) || 0, e = Number(this.node.options.height) || 0, { x: o, y: i } = this.origin();
    this.player.setAttribute("x", String(o)), this.player.setAttribute("y", String(i)), this.player.setAttribute("width", String(t)), this.player.setAttribute("height", String(e)), this.closeButton?.setAttribute("transform", `translate(${o + t - 15} ${i + 15})`), this.openButton?.setAttribute("transform", `translate(${o + t - 32} ${i + 4})`);
  }
  /**
   * "Open in Gamma": a small button left of the close button, opening the gamma's own
   * address (the stored canonical https://gamma.app/docs/... address, never one the
   * page supplies) in a new tab with no opener.
   */
  addOpenButton(t, e) {
    const i = `Open in ${Mo[e.provider]}`, s = 96, r = document.createElementNS(Nt, "g");
    r.setAttribute("class", yn.open), r.setAttribute("role", "link"), r.setAttribute("tabindex", "0"), r.setAttribute("aria-label", `${i} (opens a new tab)`), r.setAttribute("style", "cursor:pointer");
    const a = document.createElementNS(Nt, "rect");
    a.setAttribute("x", String(-s)), a.setAttribute("y", "0"), a.setAttribute("width", String(s)), a.setAttribute("height", "22"), a.setAttribute("rx", "11"), a.setAttribute("fill", "#000000"), a.setAttribute("fill-opacity", "0.72"), a.setAttribute("stroke", "#ffffff"), a.setAttribute("stroke-width", "1.5"), r.appendChild(a);
    const c = document.createElementNS(Nt, "text");
    c.setAttribute("x", String(-s / 2)), c.setAttribute("y", "15"), c.setAttribute("text-anchor", "middle"), c.setAttribute("font-family", "Manrope, Arial, sans-serif"), c.setAttribute("font-size", "11"), c.setAttribute("font-weight", "600"), c.setAttribute("fill", "#ffffff"), c.setAttribute("pointer-events", "none"), c.textContent = `${i} ↗`, r.appendChild(c), t.appendChild(r), this.openButton = r, this.bindActivate(r, () => {
      const l = this.get()?.url;
      typeof l == "string" && /^https:\/\/gamma\.app\//.test(l) && window.open(l, "_blank", "noopener,noreferrer");
    });
  }
  removeOverlay() {
    this.overlay?.remove(), this.overlay = null, this.playButton = null;
  }
  /**
   * A button on the note: a press never starts a drag of the note, and the action
   * runs on pointerup (the drag machinery captures the pointer, so no native click
   * follows), on a synthetic click, and on Enter or Space when it has focus.
   */
  bindActivate(t, e) {
    let o = -1 / 0;
    const i = (s) => {
      s.stopPropagation(), s.preventDefault?.();
      const r = typeof performance < "u" ? performance.now() : Date.now();
      r - o < 350 || (o = r, e());
    };
    t.addEventListener("pointerdown", (s) => s.stopPropagation()), t.addEventListener("pointerup", i), t.addEventListener("click", i), t.addEventListener("keydown", (s) => {
      const r = s.key;
      (r === "Enter" || r === " ") && i(s);
    });
  }
}
const on = [100, 200, 300, 400, 500, 600, 700, 800, 900], vt = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), Oy = ["canvas", "portable", "designTools"], Da = 3 * 1024 * 1024, Ch = ["linear", "radial"], Ns = Object.freeze({ minStops: 2, maxStops: 8 }), Mr = ["e0", "e1", "e2", "e3", "e4"], Dn = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }]
}), Os = 4, Eh = ["normal", "italic"], Rs = ["none", "uppercase", "lowercase", "capitalize"], Mh = ["proportional", "tabular"], Go = ["meet", "slice", "none"], Fo = [
  "xMinYMin",
  "xMidYMin",
  "xMaxYMin",
  "xMinYMid",
  "xMidYMid",
  "xMaxYMid",
  "xMinYMax",
  "xMidYMax",
  "xMaxYMax"
], xt = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 12e4,
  maxElements: 1500,
  /** Filter elements (filter and fe*) one artwork may hold. */
  maxFilterElements: 32,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/
}), Th = Object.freeze([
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
]), Ho = [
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
], Is = "http://www.w3.org/2000/svg", Ps = "http://www.w3.org/1999/xlink", Ry = new Set(Th), Iy = /* @__PURE__ */ new Set(["title", "desc"]), Py = /* @__PURE__ */ new Set([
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
]), Dy = {
  stdDeviation: [0, 50],
  numOctaves: [0, 4],
  baseFrequency: [0, 1]
}, Ds = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, Ly = /^#[A-Za-z_][\w.-]{0,127}$/, La = /url\(\s*([^)]*?)\s*\)/gi, $y = /^#[A-Za-z_][\w.-]{0,127}$/, zy = /^[A-Za-z_][\w.-]{0,127}$/, By = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, Gy = /^[A-Za-z_][\w:.-]*$/, $a = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, za = 64, Ba = xt.maxChars * 2;
class Tr extends Error {
}
const W = (n) => {
  throw new Tr(n);
}, Ga = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function Fa(n, t) {
  return n.replace(/&([^;\s&]{1,12});|&/g, (e, o) => {
    if (!o) return W(`Artwork has a bare "&" in ${t}; write it as &amp;.`);
    if (Ga[o] !== void 0) return Ga[o];
    const i = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(o);
    if (i) {
      const s = i[1][0].toLowerCase() === "x" ? parseInt(i[1].slice(1), 16) : parseInt(i[1], 10);
      if (s > 0 && s <= 1114111 && !(s >= 55296 && s <= 57343)) return String.fromCodePoint(s);
    }
    return W(`Artwork uses the entity ${e} in ${t}, which is not allowed.`);
  });
}
const Fy = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Hy = (n) => n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function Nh(n) {
  let t = 0;
  const e = [], o = [];
  let i = 0, s = 0;
  const r = n.length;
  for (; t < r; ) {
    const a = n.indexOf("<", t), c = a === -1 ? r : a;
    if (c > t) {
      const g = n.slice(t, c), y = o[o.length - 1];
      g.trim() && (y || W("Artwork must be one <svg> element, with nothing before or after it."), Iy.has(y.name) || W(`Artwork has words inside <${y.name}>; only <title> and <desc> may hold words.`), y.children.push({ text: Fa(g, `<${y.name}>`) })), t = c;
    }
    if (a === -1) break;
    if (n.startsWith("<!--", a)) {
      const g = n.indexOf("-->", a + 4);
      g === -1 && W("Artwork has a comment that never ends."), t = g + 3;
      continue;
    }
    if (n.startsWith("<?xml", a) && !o.length && !e.length) {
      const g = n.indexOf("?>", a);
      g === -1 && W("Artwork has an XML declaration that never ends."), t = g + 2;
      continue;
    }
    if (n.startsWith("<!", a) || n.startsWith("<?", a)) {
      const g = n.startsWith("<![CDATA[", a) ? "a CDATA section" : n.startsWith("<!DOCTYPE", a) || n.startsWith("<!doctype", a) ? "a doctype" : "a processing instruction";
      W(`Artwork may not contain ${g}.`);
    }
    if (n[a + 1] === "/") {
      const g = n.indexOf(">", a);
      g === -1 && W("Artwork has a closing tag that never ends.");
      const y = n.slice(a + 2, g).trim(), b = o.pop();
      (!b || b.name !== y) && W(`Artwork closes </${y}> where ${b ? `</${b.name}>` : "nothing"} was expected.`), t = g + 1;
      continue;
    }
    let l = a + 1;
    const d = /^[^\s/>]+/.exec(n.slice(l, l + 200));
    d || W("Artwork has a tag without a name.");
    const h = d[0];
    l += h.length, Gy.test(h) || W(`Artwork has a tag with an unreadable name: <${h.slice(0, 40)}>.`), Ry.has(h) || W(`Artwork may not contain <${h}>. Allowed: ${Th.join(", ")}.`), o.length === 0 && e.length > 0 && W("Artwork must be one <svg> element, with nothing before or after it."), o.length === 0 && h !== "svg" && W(`Artwork must start with <svg>, not <${h}>.`), o.length >= za && W(`Artwork nests deeper than ${za} levels.`), i += 1, i > xt.maxElements && W(`Artwork has more than ${xt.maxElements} elements.`), (h.startsWith("fe") || h === "filter") && (s += 1, s > xt.maxFilterElements && W(`Artwork has more than ${xt.maxFilterElements} filter elements.`));
    const u = { name: h, attrs: [], children: [] }, f = /* @__PURE__ */ new Set();
    let p = !1;
    for (; ; ) {
      for (; l < r && /\s/.test(n[l]); ) l++;
      if (l >= r && W(`Artwork has a <${h}> tag that never ends.`), n[l] === ">") {
        l++;
        break;
      }
      if (n[l] === "/" && n[l + 1] === ">") {
        l += 2, p = !0;
        break;
      }
      $a.lastIndex = l;
      const g = $a.exec(n);
      g || W(`Artwork has an attribute on <${h}> without a quoted value.`);
      const y = g[1], b = g[3] ?? g[4] ?? "";
      l += g[0].length, f.has(y) && W(`Artwork gives <${h}> the attribute ${y} twice.`), f.add(y), u.attrs.push([y, jy(h, y, Fa(b, `${y} on <${h}>`))]);
    }
    const m = o[o.length - 1];
    m ? m.children.push(u) : e.push(u), p || o.push(u), t = l;
  }
  return o.length && W(`Artwork never closes <${o[o.length - 1].name}>.`), e.length !== 1 && W("Artwork must be one <svg> element."), e[0];
}
function jy(n, t, e) {
  const o = t.toLowerCase();
  if (o.startsWith("on") && W(`Artwork may not carry event attributes (${t} on <${n}>).`), (o === "style" || o === "class") && W(`Artwork may not use ${o} attributes (on <${n}>); use presentation attributes such as fill and stroke.`), t in Ds) {
    const s = Ds[t];
    return s && n !== s && W(`${t} goes on <${s}> only (found on <${n}>).`), xt.tokenName.test(e) || W(`Artwork token name "${e.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), e;
  }
  if (Py.has(t) || W(`Artwork may not use the attribute ${t} (on <${n}>).`), t === "xmlns")
    return e !== Is && W(`Artwork's xmlns must be ${Is}.`), e;
  if (t === "xmlns:xlink")
    return e !== Ps && W(`Artwork's xmlns:xlink must be ${Ps}.`), e;
  if (t === "id")
    return zy.test(e) || W(`Artwork id "${e.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), e;
  if (t === "href" || t === "xlink:href")
    return Ly.test(e) || W(`Artwork may link only to its own parts (#id); ${t} on <${n}> points elsewhere.`), e;
  const i = Dy[t];
  if (i) {
    const s = e.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    (!s.length || s.some((r) => !Number.isFinite(r) || r < i[0] || r > i[1])) && W(`Artwork's ${t} on <${n}> must be from ${i[0]} to ${i[1]}.`);
  }
  if (By.test(e) && W(`Artwork's ${t} on <${n}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(e)) {
    for (const s of e.matchAll(La)) {
      const r = s[1].replace(/^['"]|['"]$/g, "");
      $y.test(r) || W(`Artwork may use url() only for its own parts, as url(#id); ${t} on <${n}> points elsewhere.`);
    }
    (e.match(/url\s*\(/gi) || []).length !== (e.match(La) || []).length && W(`Artwork's ${t} on <${n}> has an unfinished url().`);
  }
  return e;
}
function Nr(n) {
  const t = n.attrs.map(([o, i]) => ` ${o}="${Fy(i)}"`).join("");
  if (!n.children.length) return `<${n.name}${t}/>`;
  const e = n.children.map((o) => "text" in o ? Hy(o.text) : Nr(o)).join("");
  return `<${n.name}${t}>${e}</${n.name}>`;
}
const Ha = (n, t) => n.attrs.find(([e]) => e === t)?.[1];
function Uy(n) {
  const t = Ha(n, "viewBox");
  if (t !== void 0) {
    const s = t.trim().split(/[\s,]+/).map(Number);
    return s.length !== 4 || !s.every(Number.isFinite) || s[2] <= 0 || s[3] <= 0 ? W(`Artwork's viewBox "${t.slice(0, 60)}" must be four numbers with a positive width and height.`) : s;
  }
  const e = (s) => {
    const r = Ha(n, s), a = r !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(r) : null;
    return a ? Number(a[1]) : NaN;
  }, o = e("width"), i = e("height");
  return Number.isFinite(o) && Number.isFinite(i) && o > 0 && i > 0 ? [0, 0, o, i] : W("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function Oh(n, t = /* @__PURE__ */ new Set()) {
  for (const [e, o] of n.attrs) e in Ds && t.add(o);
  for (const e of n.children) "text" in e || Oh(e, t);
  return t;
}
function Rh(n) {
  return n.attrs.some(([t]) => t === "xlink:href") || n.children.some((t) => !("text" in t) && Rh(t));
}
function Yy(n) {
  try {
    return Nh(n);
  } catch (t) {
    if (t instanceof Tr) return null;
    throw t;
  }
}
function Or(n) {
  if (typeof n != "string" || !n.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (n.length > Ba) return { ok: !1, message: `Artwork is longer than ${Ba} characters.` };
  try {
    const t = Nh(n.replace(/^﻿/, "")), e = Uy(t), o = Oh(t);
    o.size > xt.maxTokens && W(`Artwork uses ${o.size} token names; at most ${xt.maxTokens} are allowed.`);
    const i = t.attrs.filter(([r]) => r !== "xmlns" && r !== "xmlns:xlink");
    t.attrs = [["xmlns", Is], ...Rh(t) ? [["xmlns:xlink", Ps]] : [], ...i];
    const s = Nr(t);
    return s.length > xt.maxChars && W(`Artwork is ${s.length} characters once cleaned; at most ${xt.maxChars} are allowed.`), { ok: !0, svg: s, viewBox: e };
  } catch (t) {
    if (t instanceof Tr) return { ok: !1, message: t.message };
    throw t;
  }
}
const Ih = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
function Rr(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return !1;
  const t = n;
  if (!Go.includes(t.fit) || !Fo.includes(t.align) || !Array.isArray(t.viewBox) || t.viewBox.length !== 4 || !t.viewBox.every((o) => typeof o == "number" && Number.isFinite(o)) || t.viewBox[2] <= 0 || t.viewBox[3] <= 0 || !t.tokens || typeof t.tokens != "object" || Array.isArray(t.tokens)) return !1;
  const e = Object.entries(t.tokens);
  return e.length > xt.maxTokens ? !1 : e.every(([o, i]) => xt.tokenName.test(o) && typeof i == "string" && Ih.test(i.trim()));
}
function Wy(n) {
  return n.fit === "none" ? "none" : `${n.align} ${n.fit}`;
}
const qy = (n) => String(n).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note", Xy = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color"
};
function Vy(n, t, e) {
  const o = n.attrs.findIndex(([i]) => i === t);
  o === -1 ? n.attrs.push([t, e]) : n.attrs[o] = [t, e];
}
const Zy = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function Ph(n) {
  for (const t of n.children)
    "text" in t || (t.name === "defs" && (t.name = "g", t.children = t.children.filter((e) => !("text" in e) && Zy.has(e.name))), Ph(t));
}
function Dh(n, t, e) {
  const o = Yy(n);
  if (!o || !Rr(e)) return null;
  const i = `sbart-${qy(t)}-`, s = (a) => a.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (c, l, d) => `url(#${i}${d})`), r = (a) => {
    a.attrs = a.attrs.map(([c, l]) => c === "id" ? [c, i + l] : c === "href" || c === "xlink:href" ? [c, l.startsWith("#") ? `#${i}${l.slice(1)}` : l] : [c, l.includes("url(") ? s(l) : l]);
    for (const [c, l] of Object.entries(Xy)) {
      const d = a.attrs.find(([u]) => u === c)?.[1], h = d ? e.tokens[d] : void 0;
      typeof h == "string" && Ih.test(h.trim()) && Vy(a, l, h.trim());
    }
    for (const c of a.children) "text" in c || r(c);
  };
  return r(o), Ph(o), o.attrs = o.attrs.filter(([a]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(a)), o.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", e.viewBox.join(" ")],
    ["preserveAspectRatio", Wy(e)]
  ), Nr(o);
}
function Lh(n) {
  const t = n?.options?.artwork, e = n?.options?.svgContent;
  if (!n?.svgGroup || typeof e != "string" || !Rr(t)) return !1;
  const o = Dh(e, n.id, t);
  if (!o) return !1;
  const i = n.options.width || 100, s = n.options.height || 100, r = n.backgroundRect?.x?.() ?? 0, a = n.backgroundRect?.y?.() ?? 0, c = n.nestedSvg, l = n.svgGroup.nested().size(i, s).move(r, a);
  return l.attr("data-sb-artwork", ""), l.svg(o), c?.node?.parentNode && (c.node.parentNode.insertBefore(l.node, c.node), c.remove()), n.nestedSvg = l, !0;
}
function Ky(n, t) {
  const e = typeof t.svgContent == "string" ? Or(t.svgContent) : null;
  if (!e?.ok || !Rr(t.artwork)) {
    console.warn("[slatebox] ignored an artwork change that is not acceptable artwork");
    return;
  }
  if (n.options.svgContent = e.svg, n.options.artwork = { ...t.artwork, tokens: { ...t.artwork.tokens }, viewBox: [...t.artwork.viewBox] }, !n.nestedSvg) {
    try {
      n.textElement?.remove?.();
    } catch {
    }
    n.textElement = void 0, n.options.backgroundColor = "none", n.options.borderWidth = 0;
    const o = n.contentPath ?? n.backgroundRect;
    o?.fill?.("none"), o?.stroke?.({ width: 0 });
  }
  Lh(n);
}
const Ge = (n) => ({
  store: (t, e) => {
    t[n] = e;
  }
});
function $h(n) {
  if (typeof n == "number" && on.includes(n)) return n;
  if (typeof n == "string") {
    const t = n.trim().toLowerCase();
    if (t === "bold") return 700;
    const e = Number(t);
    if (on.includes(e)) return e;
  }
  return 400;
}
const ja = (n, t, e) => typeof n == "number" && Number.isFinite(n) && n >= t && n <= e, zh = {
  fontWeight: {
    spec: () => ({
      type: "custom",
      check: (n, t) => typeof n == "number" && on.includes(n) ? null : `${t} must be a font weight from 100 to 900 in steps of 100 (400 is regular, 700 bold).`,
      schema: { type: "integer", enum: [...on] }
    }),
    description: "Font weight, 100 to 900 in steps of 100 (400 regular, 600 semibold, 700 bold, 800 extra bold).",
    ...Ge("fontWeight"),
    read: (n) => $h(n.fontWeight)
  },
  fontStyle: {
    spec: () => ({ type: "enum", values: Eh }),
    description: "normal or italic.",
    ...Ge("fontStyle"),
    read: (n) => n.fontStyle === "italic" ? "italic" : "normal"
  },
  letterSpacing: {
    spec: () => ({ type: "number", min: vt.letterSpacingMin, max: vt.letterSpacingMax }),
    description: "Space added between letters, in em: 0 is the font's own spacing, 0.08 to 0.14 suits tracked small capitals, -0.02 tight display titles.",
    ...Ge("letterSpacing"),
    read: (n) => ja(n.letterSpacing, vt.letterSpacingMin, vt.letterSpacingMax) ? n.letterSpacing : 0
  },
  lineHeight: {
    spec: () => ({ type: "number", min: vt.lineHeightMin, max: vt.lineHeightMax }),
    description: "Distance between lines as a multiple of the font size (1.3 by default).",
    ...Ge("lineHeight"),
    read: (n) => ja(n.lineHeight, vt.lineHeightMin, vt.lineHeightMax) ? n.lineHeight : 1.3
  },
  textTransform: {
    spec: () => ({ type: "enum", values: Rs }),
    description: "Draw the text in capitals (uppercase), small letters (lowercase) or with each word capitalized. The stored text is kept as written.",
    ...Ge("textTransform"),
    read: (n) => Rs.includes(n.textTransform) ? n.textTransform : "none"
  },
  numeric: {
    spec: () => ({ type: "enum", values: Mh }),
    description: "tabular draws every figure the same width, so numbers in a column or a counting stat line up.",
    ...Ge("numeric"),
    read: (n) => n.numeric === "tabular" ? "tabular" : "proportional"
  }
}, Ua = Object.keys(zh);
function Jy(n, t, e) {
  if (!Ua.some((i) => t[i] !== void 0)) return [];
  const o = { id: n };
  for (const i of Ua) o[i] = e[i] ?? null;
  return [{ type: "onNodeTypeChanged", data: o }];
}
const Qy = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui"]);
function tb(n) {
  return String(n || "").split(",")[0].trim().replace(/^['"]|['"]$/g, "");
}
function Ii(n, t, e) {
  for (let o = n; o; o = o.parentElement) {
    const i = o.getAttribute(t) || o.style?.getPropertyValue?.(t) || "";
    if (i) return i;
    if (o === e) break;
  }
  return null;
}
function jo(n) {
  const t = /* @__PURE__ */ new Map();
  for (const e of Array.from(n.querySelectorAll("text"))) {
    const o = (e.textContent || "").replace(/[\r\n\t]/g, "");
    if (!o.trim()) continue;
    const i = tb(Ii(e, "font-family", n));
    if (!i || Qy.has(i.toLowerCase())) continue;
    const s = $h(Ii(e, "font-weight", n) ?? void 0), r = Ii(e, "font-style", n) === "italic" ? "italic" : "normal", a = `${i.toLowerCase()}|${s}|${r}`;
    let c = t.get(a);
    c || t.set(a, c = { family: i, weight: s, style: r, characters: "", set: /* @__PURE__ */ new Set() });
    for (const l of Array.from(o)) c.set.add(l);
  }
  return Array.from(t.values()).map(({ set: e, ...o }) => ({ ...o, characters: Array.from(e).sort().join("") })).sort((e, o) => e.family.localeCompare(o.family) || e.weight - o.weight || e.style.localeCompare(o.style));
}
const Re = "http://www.w3.org/2000/svg", eb = ["data-sb-role", "data-sb-section", "data-sb-slot", "data-sb-accent"], nb = /* @__PURE__ */ new Set([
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
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "letter-spacing",
  "word-spacing",
  "text-anchor",
  "dominant-baseline",
  "text-decoration",
  "stop-color",
  "stop-opacity",
  "clip-path",
  "clip-rule",
  "mask",
  "flood-color",
  "flood-opacity",
  "paint-order",
  "vector-effect",
  "shape-rendering"
]), ob = /* @__PURE__ */ new Set(["width", "height", "cursor", "pointer-events", "user-select", "-webkit-user-select", "touch-action", "transition", "will-change", "outline"]), ib = /^[A-Za-z0-9 _.-]{1,80}$/, sb = /^[A-Za-z0-9+/]+={0,2}$/;
function rb(n, t, e) {
  const o = t.filter((l) => {
    const d = l && ib.test(String(l.family)) && Number.isInteger(l.weight) && l.weight >= 100 && l.weight <= 900 && (l.style === "normal" || l.style === "italic") && typeof l.woff2Base64 == "string" && sb.test(l.woff2Base64);
    return d || e.push(`A font to embed was left out: ${String(l?.family ?? "unnamed").slice(0, 80)} is not a usable woff2 face.`), d;
  }), i = jo(n);
  for (const l of i)
    o.some((h) => h.family.toLowerCase() === l.family.toLowerCase() && h.weight === l.weight && h.style === l.style) || e.push(`The font ${l.family} ${l.weight}${l.style === "italic" ? " italic" : ""} is drawn but not embedded; viewers without it see a stand-in.`);
  if (!o.length) return;
  const s = o.map((l) => `@font-face{font-family:"${l.family}";font-weight:${l.weight};font-style:${l.style};src:url(data:font/woff2;base64,${l.woff2Base64}) format("woff2");}`).join(""), r = n.ownerDocument, a = r.createElementNS(Re, "defs"), c = r.createElementNS(Re, "style");
  c.textContent = s, a.appendChild(c), n.insertBefore(a, n.firstChild);
}
function ab(n, t) {
  const e = n.ownerDocument;
  n.querySelectorAll(":scope > title, :scope > desc").forEach((s) => s.remove());
  const o = e.createElementNS(Re, "title");
  o.setAttribute("id", "sb-a11y-title"), o.textContent = String(t.title ?? "");
  const i = e.createElementNS(Re, "desc");
  i.setAttribute("id", "sb-a11y-desc"), i.textContent = String(t.desc ?? ""), n.insertBefore(i, n.firstChild), n.insertBefore(o, n.firstChild), n.setAttribute("role", "img"), n.setAttribute("aria-labelledby", "sb-a11y-title sb-a11y-desc"), n.removeAttribute("aria-label"), t.lang && /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(t.lang) && n.setAttribute("lang", t.lang);
}
function cb(n, t) {
  const e = new Set(t ? eb : []);
  for (const o of [n, ...Array.from(n.querySelectorAll("*"))])
    for (const i of Array.from(o.attributes)) {
      const s = i.name;
      (s.startsWith("data-") && !e.has(s) || s.startsWith("svgjs:") || s === "xmlns:svgjs" || s === "tabindex" || s === "role" && o !== n && i.value === "button" || s === "aria-label" && o !== n && o.tagName.toLowerCase() === "g") && o.removeAttribute(s);
    }
}
const Pi = /url\(\s*(['"]?)(?!#)[^)]*\)/i;
function lb(n, t) {
  let e = 0, o = 0;
  for (const i of [n, ...Array.from(n.querySelectorAll("*"))]) {
    i.hasAttribute("mix-blend-mode") && (i.removeAttribute("mix-blend-mode"), e++);
    const s = i.style;
    s?.getPropertyValue?.("mix-blend-mode") && (s.removeProperty("mix-blend-mode"), e++);
    for (const r of Array.from(i.attributes))
      r.name === "style" || !Pi.test(r.value) || (i.removeAttribute(r.name), o++);
    if (s && Pi.test(i.getAttribute("style") || ""))
      for (const r of Array.from(s))
        Pi.test(s.getPropertyValue(r)) && (s.removeProperty(r), o++);
    i.getAttribute("style") === "" && i.removeAttribute("style");
  }
  e && t.push(`Blend modes were taken off ${e} element${e === 1 ? "" : "s"}; design tools and some viewers draw them differently.`), o && t.push(`${o} reference${o === 1 ? "" : "s"} to files outside the picture ${o === 1 ? "was" : "were"} left out.`);
}
function hb(n, t) {
  const e = Array.from(n.querySelectorAll("foreignObject"));
  e.length && (e.forEach((o) => o.remove()), t.push(`${e.length} embedded web page part${e.length === 1 ? " was" : "s were"} left out (foreignObject).`));
}
function db(n, t) {
  const e = Array.from(n.querySelectorAll("image")).filter((o) => {
    const i = o.getAttribute("href") || o.getAttribute("xlink:href") || "";
    return i && !/^data:/i.test(i);
  });
  e.length && t.push(`${e.length} picture${e.length === 1 ? " is" : "s are"} linked, not embedded; export with inlineImages to carry ${e.length === 1 ? "it" : "them"} in the file.`);
}
function ub(n, t) {
  const e = /* @__PURE__ */ new Set(), o = Array.from(n.querySelectorAll("style"));
  o.some((i) => (i.textContent || "").trim()) && t.push("Style sheets were left out: design tools read presentation attributes only."), o.forEach((i) => i.remove());
  for (const i of [n, ...Array.from(n.querySelectorAll("*"))]) {
    i.removeAttribute("class");
    const s = i.getAttribute("style");
    if (s === null) continue;
    const r = i.style, a = r && r.length ? Array.from(r).map((c) => [c, r.getPropertyValue(c)]) : s.split(";").map((c) => c.split(":")).filter((c) => c.length >= 2).map(([c, ...l]) => [c.trim().toLowerCase(), l.join(":").trim()]);
    i.removeAttribute("style");
    for (const [c, l] of a)
      l && (nb.has(c) ? i.setAttribute(c, l) : ob.has(c) || e.add(c));
  }
  e.has("font-variant-numeric") && (e.delete("font-variant-numeric"), t.push("Tabular figures are left to the font in design tools (font-variant-numeric is CSS).")), e.size && t.push(`CSS with no attribute form was left out: ${Array.from(e).sort().join(", ")}.`);
}
const Bh = (n) => /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/.exec(n || "")?.[1] ?? null, Ls = "rect,circle,ellipse,path,polygon,polyline,line,svg";
function Gh(n, t) {
  const e = n.cloneNode(!0);
  for (const o of [e, ...Array.from(e.querySelectorAll("*"))]) {
    o.removeAttribute("id"), o.removeAttribute("filter");
    for (const i of ["marker-start", "marker-mid", "marker-end"]) o.removeAttribute(i);
    if (o.matches?.(Ls) && o.tagName.toLowerCase() !== "svg") for (const [i, s] of Object.entries(t)) o.setAttribute(i, s);
  }
  return e.querySelectorAll("text").forEach((o) => o.remove()), e;
}
function Ya(n, t, e) {
  const o = n.ownerDocument;
  for (const i of t) {
    const s = o.createElementNS(Re, "g");
    s.setAttribute("transform", `translate(${i.dx} ${i.dy})`), s.appendChild(
      Gh(n, {
        fill: e,
        "fill-opacity": String(Math.round(i.opacity * 1e3) / 1e3),
        stroke: e,
        "stroke-width": String(i.blur),
        "stroke-opacity": String(Math.round(i.opacity * 500) / 1e3),
        "stroke-linejoin": "round"
      })
    ), n.parentNode.insertBefore(s, n);
  }
}
function fb(n, t, e) {
  let o = 0, i = 0;
  for (const s of Array.from(t.querySelectorAll("[filter]"))) {
    const r = Bh(s.getAttribute("filter")), a = r ? Array.from(t.querySelectorAll("filter")).find((f) => f.getAttribute("id") === r) ?? null : null;
    if (s.removeAttribute("filter"), a?.querySelector("feTurbulence")) {
      s.remove(), o++;
      continue;
    }
    const c = s.closest("[data-node-id]"), l = c ? n?.nodes?.one?.(c.getAttribute("data-node-id"))?.options : null, d = s.matches(Ls) ? s : s.querySelector(Ls);
    if (!d?.parentNode) continue;
    let h = !1;
    if (l?.glow && typeof l.glow.color == "string") {
      const f = Math.max(1, Math.min(60, Number(l.glow.radius) || 8)), p = Math.max(0, Math.min(1, Number(l.glow.opacity) || 0.5));
      d.parentNode.insertBefore(Gh(d, { fill: l.glow.color, "fill-opacity": String(p * 0.35), stroke: l.glow.color, "stroke-width": String(f), "stroke-opacity": String(p * 0.5), "stroke-linejoin": "round" }), d), h = !0;
    }
    const u = l?.elevation;
    if (u && Dn[u]?.length && (Ya(d, Dn[u], typeof l.shadowColor == "string" ? l.shadowColor : "#0b1220"), h = !0), !h && a?.querySelector("feDropShadow, feOffset")) {
      const f = a.querySelector("feDropShadow")?.getAttribute("flood-color") || "#000000";
      Ya(d, Dn.e2, f), h = !0;
    }
    (!h || !u) && i++;
  }
  t.querySelectorAll("filter").forEach((s) => s.remove()), o && e.push("Paper grain was left out: design tools have no noise filter."), i && e.push(`Effects on ${i} element${i === 1 ? " were" : "s were"} drawn as flat shapes (design tools do not keep SVG filters).`);
}
const Wa = (n, t) => Math.atan2(t.y - n.y, t.x - n.x) * 180 / Math.PI, qa = (n, t) => Math.abs(n.x - t.x) < 1e-9 && Math.abs(n.y - t.y) < 1e-9;
function Di(n) {
  const t = n.match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  if (!t) return null;
  let e = 0, o = "", i = { x: 0, y: 0 }, s = { x: 0, y: 0 }, r = null, a = null, c = null, l = null, d = !1;
  const h = () => {
    const p = t[e++], m = p === void 0 || /[A-Za-z]/.test(p) ? NaN : Number(p);
    return Number.isFinite(m) || (d = !0), m;
  }, u = (p, m) => {
    const g = i, y = [...p, m].find((_) => !qa(_, g)), b = [g, ...p].reverse().find((_) => !qa(_, m));
    !a && y && (a = y), b && (c = m, l = b), i = m;
  };
  let f = null;
  for (; e < t.length; ) {
    if (/[A-Za-z]/.test(t[e])) o = t[e++];
    else if (!o) return null;
    const p = o === o.toLowerCase(), m = (g, y) => p ? { x: i.x + g, y: i.y + y } : { x: g, y };
    switch (o.toUpperCase()) {
      case "M": {
        i = m(h(), h()), s = i, r || (r = i), o = p ? "l" : "L", f = null;
        break;
      }
      case "L":
        u([], m(h(), h())), f = null;
        break;
      case "H": {
        const g = h();
        u([], { x: p ? i.x + g : g, y: i.y }), f = null;
        break;
      }
      case "V": {
        const g = h();
        u([], { x: i.x, y: p ? i.y + g : g }), f = null;
        break;
      }
      case "C": {
        const g = m(h(), h()), y = m(h(), h()), b = m(h(), h());
        u([g, y], b), f = y;
        break;
      }
      case "S": {
        const g = f ? { x: 2 * i.x - f.x, y: 2 * i.y - f.y } : i, y = m(h(), h()), b = m(h(), h());
        u([g, y], b), f = y;
        break;
      }
      case "Q": {
        const g = m(h(), h()), y = m(h(), h());
        u([g], y), f = g;
        break;
      }
      case "T": {
        const g = f ? { x: 2 * i.x - f.x, y: 2 * i.y - f.y } : i;
        u([g], m(h(), h())), f = g;
        break;
      }
      case "A": {
        e += 5, u([], m(h(), h())), f = null;
        break;
      }
      case "Z":
        u([], s), f = null;
        break;
      default:
        return null;
    }
    if (d) return null;
  }
  return !r || !a || !c || !l ? null : { start: r, startAngle: Wa(r, a), end: c, endAngle: Wa(l, c) };
}
function pb(n) {
  const t = n.tagName.toLowerCase();
  if (t === "path") return Di(n.getAttribute("d") || "");
  if (t === "line") {
    const e = (o) => Number(n.getAttribute(o) || 0);
    return Di(`M${e("x1")} ${e("y1")}L${e("x2")} ${e("y2")}`);
  }
  if (t === "polyline" || t === "polygon") {
    const e = (n.getAttribute("points") || "").trim();
    return e ? Di(`M${e}${t === "polygon" ? "Z" : ""}`) : null;
  }
  return null;
}
function mb(n, t, e, o) {
  const i = n.ownerDocument, s = (A, w) => {
    const v = Number(n.getAttribute(A));
    return Number.isFinite(v) ? v : w;
  }, r = s("markerWidth", 3), a = s("markerHeight", 3), c = (n.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number), l = c.length === 4 && c.every(Number.isFinite) && c[2] > 0 && c[3] > 0, [d, h, u, f] = l ? c : [0, 0, r, a], p = Math.min(r / u, a / f), m = { x: (r - u * p) / 2, y: (a - f * p) / 2 }, g = { x: (s("refX", 0) - d) * p + m.x, y: (s("refY", 0) - h) * p + m.y }, y = n.getAttribute("markerUnits") === "userSpaceOnUse" ? 1 : o, b = (A) => Math.round(A * 1e3) / 1e3, _ = i.createElementNS(Re, "g");
  _.setAttribute(
    "transform",
    `translate(${b(t.x)} ${b(t.y)}) rotate(${b(e)}) scale(${b(y)}) translate(${b(-g.x)} ${b(-g.y)}) translate(${b(m.x)} ${b(m.y)}) scale(${b(p)}) translate(${b(-d)} ${b(-h)})`
  );
  for (const A of Array.from(n.children)) {
    const w = A.cloneNode(!0);
    w.removeAttribute("id"), _.appendChild(w);
  }
  return _;
}
function gb(n, t) {
  let e = 0;
  for (const o of Array.from(n.querySelectorAll("[marker-start], [marker-end], [marker-mid]"))) {
    const i = pb(o), s = Number(o.getAttribute("stroke-width")) || 1, r = [];
    for (const c of ["marker-start", "marker-end"]) {
      const l = Bh(o.getAttribute(c));
      if (!l) continue;
      const d = Array.from(n.querySelectorAll("marker")).find((m) => m.getAttribute("id") === l);
      if (!d || !i) {
        e++;
        continue;
      }
      const h = d.getAttribute("orient") || "0", u = h === "auto" || h === "auto-start-reverse", f = c === "marker-start" ? i.startAngle + (h === "auto-start-reverse" ? 180 : 0) : i.endAngle, p = u ? f : Number(h) || 0;
      r.push(mb(d, c === "marker-start" ? i.start : i.end, p, s));
    }
    o.hasAttribute("marker-mid") && e++;
    for (const c of ["marker-start", "marker-mid", "marker-end"]) o.removeAttribute(c);
    let a = o;
    for (const c of r)
      o.parentNode.insertBefore(c, a.nextSibling), a = c;
  }
  n.querySelectorAll("marker").forEach((o) => o.remove()), e && t.push(`${e} line end${e === 1 ? "" : "s"} could not be drawn as a plain shape and ${e === 1 ? "was" : "were"} left off.`);
}
function yb(n, t) {
  if (!t?.getElementById) return;
  const e = new Set(Array.from(n.querySelectorAll("[id]")).map((i) => i.getAttribute("id")));
  let o = null;
  for (let i = 0; i < 4; i++) {
    const s = /* @__PURE__ */ new Set();
    for (const a of [n, ...Array.from(n.querySelectorAll("*"))])
      for (const c of Array.from(a.attributes)) {
        const l = c.name === "href" || c.name === "xlink:href" ? [/^#(.+)$/.exec(c.value)?.[1]] : Array.from(c.value.matchAll(/url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g), (d) => d[1]);
        for (const d of l) d && !e.has(d) && s.add(d);
      }
    if (!s.size) return;
    let r = 0;
    for (const a of s) {
      const c = t.getElementById(a);
      !c || !/^(marker|filter|linearGradient|radialGradient|clipPath|mask|pattern|symbol)$/.test(c.tagName) || (o || (o = n.ownerDocument.createElementNS(Re, "defs"), n.insertBefore(o, n.firstChild)), o.appendChild(n.ownerDocument.importNode(c, !0)), e.add(a), r++);
    }
    if (!r) return;
  }
}
function bb(n) {
  n.querySelectorAll("defs").forEach((t) => {
    !t.children.length && !(t.textContent || "").trim() && t.remove();
  });
}
function wb(n, t, e, o) {
  const i = e.mode;
  if (e.a11y && ab(t, e.a11y), i === "canvas") return;
  const s = e.keepRoles !== !1;
  if (yb(t, n?.canvas?.node?.ownerDocument), i === "designTools" && (fb(n, t, o), gb(t, o)), cb(t, s), hb(t, o), lb(t, o), db(t, o), i === "portable")
    if (e.embedFonts?.length) rb(t, e.embedFonts, o);
    else {
      const r = jo(t);
      r.length && o.push(`No fonts were embedded; viewers without ${r.map((a) => a.family).filter((a, c, l) => l.indexOf(a) === c).join(", ")} see a stand-in.`);
    }
  else {
    ub(t, o), bb(t);
    const r = jo(t);
    r.length && o.push(`Fonts are not embedded for design tools; the tool needs: ${r.map((a) => `${a.family} ${a.weight}${a.style === "italic" ? " italic" : ""}`).join(", ")}.`), e.embedFonts?.length && o.push("embedFonts is for the portable export; design tools take fonts by name.");
  }
}
const vb = { startLineTool: Og }, xb = { BirdsEye: hh }, _b = { UndoRedo: $t }, Sb = { MediaInput: _h }, Ab = { ContextMenu: Sh }, kb = { Keyboard: Bo }, Cb = { Presentation: Ah }, Fh = { MediaNote: kh }, Hh = { drawArtwork: Lh, applyArtworkData: Ky, artworkMarkup: Dh }, jh = { finishForMode: wb }, Eb = () => vb, Mb = () => xb, Tb = () => _b, Nb = () => Sb, Ob = () => Ab, Rb = () => kb, Ib = () => Cb, Pb = () => Fh, Db = async () => Fh, Uh = () => Hh, Lb = async () => Hh, $b = () => jh, Ir = async () => jh, kn = /* @__PURE__ */ new Set(), Fe = /* @__PURE__ */ new Map(), zb = /* @__PURE__ */ new Set([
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
function Bb(n) {
  const t = typeof document < "u" ? document.fonts : null;
  if (!t || typeof t.forEach != "function" || typeof t.load != "function") return !1;
  const e = n.toLowerCase();
  let o = !1;
  try {
    t.forEach((i) => {
      String(i?.family ?? "").replace(/['"]/g, "").trim().toLowerCase() === e && (o = !0);
    });
  } catch {
    return !1;
  }
  return o;
}
function Pr(n) {
  const t = n.trim(), e = t.toLowerCase();
  if (zb.has(e) || kn.has(e))
    return Promise.resolve();
  if (Fe.has(e))
    return Fe.get(e);
  const o = new Promise((i, s) => {
    if (typeof document > "u") {
      i();
      return;
    }
    const r = t.split(",")[0].trim().replace(/['"]/g, "");
    try {
      if (document.fonts?.check?.(`12px "${r}"`)) {
        kn.add(e), i();
        return;
      }
    } catch {
    }
    if (Bb(r)) {
      Promise.resolve(document.fonts.load(`12px "${r}"`)).catch(() => {
      }).then(() => {
        kn.add(e), Fe.delete(e), i();
      });
      return;
    }
    const a = document.createElement("link");
    a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      r
    )}:wght@300;400;500;600;700&display=swap`, a.onload = () => {
      kn.add(e), Fe.delete(e), console.log("FONT_DEBUG: Loaded font:", r), i();
    }, a.onerror = () => {
      Fe.delete(e), console.warn("FONT_DEBUG: Failed to load font:", r), i();
    }, document.head.appendChild(a);
  });
  return Fe.set(e, o), o;
}
async function Yh(n) {
  const t = /* @__PURE__ */ new Set(), e = n.nodes?.allNodes || [];
  for (const i of e)
    i.options?.fontFamily && t.add(i.options.fontFamily);
  const o = Array.from(t).map((i) => Pr(i));
  await Promise.all(o), console.log("FONT_DEBUG: All fonts loaded:", Array.from(t));
}
function Gb(n) {
  return kn.has(n.toLowerCase().trim());
}
const Fb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  isFontLoaded: Gb,
  loadAllFonts: Yh,
  loadFont: Pr
}, Symbol.toStringTag, { value: "Module" }));
function Hb(n) {
  const t = n.textXAlign === "left" ? "left" : n.textXAlign === "right" ? "right" : "center", e = n.textYAlign === "top" ? "flex-start" : n.textYAlign === "bottom" ? "flex-end" : "center";
  return [
    "display:flex",
    `justify-content:${t === "left" ? "flex-start" : t === "right" ? "flex-end" : "center"}`,
    `align-items:${e}`,
    `text-align:${t}`
  ];
}
class Wh {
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
      const o = window.getSelection();
      if (o && o.rangeCount && t.contains(o.anchorNode)) {
        const i = o.getRangeAt(0), s = i.cloneRange();
        s.selectNodeContents(t), s.setEnd(i.startContainer, i.startOffset);
        const r = s.toString().length;
        e = { start: r, end: r + i.toString().length };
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
    const o = e.svgGroup?.node;
    if (!o) return !1;
    const i = t.returnFocus ?? document.activeElement === o, s = e.options.width || 100, r = e.options.height || 60, c = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "foreignObject"
    );
    c.setAttribute("x", "0"), c.setAttribute("y", "0"), c.setAttribute("width", String(s)), c.setAttribute("height", String(r)), c.style.overflow = "visible";
    const l = document.createElement("div");
    l.setAttribute("contenteditable", "true"), l.className = "sb-inline-editor", l.textContent = t.text ?? (e.options.text || "") + (t.insert ?? ""), l.style.cssText = [
      `width:${s}px`,
      `height:${r}px`,
      "box-sizing:border-box",
      // The box sits where the note draws its text, so typing never jumps to the centre.
      ...Hb(e.options),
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
    ].join(";"), c.appendChild(l), o.appendChild(c), this._inlineFO = c, this._inlineDiv = l, this._returnFocus = i, this._inlineEditing = !0, e.textElement?.hide?.();
    const d = (f, p = !1) => {
      if (!this._inlineEditing) return;
      this._inlineEditing = !1;
      const m = (l.innerText || "").replace(/\n+$/, ""), g = p && i && document.activeElement === l;
      try {
        c.remove();
      } catch {
      }
      if (this._inlineFO = null, this._inlineDiv = null, e.textElement?.show?.(), g)
        try {
          o.focus({ preventScroll: !0 });
        } catch {
        }
      const y = e.slate?.governanceOf?.(e);
      if (y) {
        const b = e.options.text || "";
        if (!f || m === b) return;
        let _;
        try {
          _ = y.policy.onTextCommit?.(e, m, b);
        } catch (w) {
          console.warn("DRAG_POLICY: onTextCommit threw; keeping the old text", w), _ = !1;
        }
        if (_ === !1) return;
        const A = typeof _ == "string" ? _ : m;
        (e.options.text || "") !== A && e.setText?.(A);
        return;
      }
      if (f && m !== (e.options.text || "")) {
        const b = {
          type: "onNodeTextChanged",
          data: { id: e.id, text: m }
        }, _ = e.slate, A = _?.collab;
        A?.invoke ? (A.invoke(b), typeof _.broadcast == "function" ? _.broadcast("onNodeTextChanged", b.data) : A.send?.(b)) : e.setText?.(m), _?.offerFreeTextCommit?.(e);
      }
    }, h = new Set(t.heldKey ? [t.heldKey] : []);
    l.addEventListener("keydown", (f) => {
      if (f.stopPropagation(), f.repeat && !h.has(f.key)) {
        f.preventDefault();
        return;
      }
      h.add(f.key), f.key === "Enter" && !f.shiftKey ? (f.preventDefault(), d(!0, !0)) : f.key === "Escape" && (f.preventDefault(), d(!1, !0));
    }), l.addEventListener("keyup", (f) => h.delete(f.key)), l.addEventListener("blur", () => d(!0));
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
  async set(t, e, o, i, s, r, a) {
    t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), i !== void 0 && (this.node.options.fontColor = i), s !== void 0 && (this.node.options.textOpacity = s), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), o !== void 0 && o !== this.node.options.fontFamily && (this.node.options.fontFamily = o, await Pr(o)), this.applyText();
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
      const t = this.node.textElement.bbox(), e = this.node.options.width || 100, o = this.node.options.height || 60;
      return {
        x: (e - t.width) / 2,
        y: (o - t.height) / 2
      };
    } catch {
      return { x: 0, y: 0 };
    }
  }
  // ─── Private ─────────────────────────────────────────────────────
  applyText() {
    if (!this.node.textElement) return;
    const { text: t, fontSize: e, fontFamily: o, fontColor: i, textOpacity: s } = this.node.options;
    this.node.textElement.text(t || ""), this.node.textElement.font({
      family: o || "Arial, sans-serif",
      size: e || 14,
      fill: i || "#000000",
      opacity: s ?? 1
    }), this.node.textElement.attr?.("font-weight", this.node.options.fontWeight === "bold" ? "bold" : null), typeof this.node.centerText == "function" && this.node.centerText(), this.node.slate?.options?.autoResizeNodesBasedOnText && this.autoResize();
  }
  autoResize() {
    if (this.node.textElement)
      try {
        const t = this.node.textElement.bbox(), e = 20, o = t.width + e * 2, i = t.height + e * 2, s = this.node.options.width || 100, r = this.node.options.height || 60;
        if (o > s || i > r) {
          const a = Math.max(s, o), c = Math.max(r, i);
          this.node.setSize(a, c);
        }
      } catch {
      }
  }
}
class qh {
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
    }, this.node.options.link = { ...this.linkData }, this.node.updateLinkIndicator?.(), console.log("LINKS_DEBUG: Set link on", this.node.id, this.linkData), e && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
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
    this.linkData = null, this.node.options.link = void 0, this.node.updateLinkIndicator?.(), console.log("LINKS_DEBUG: Removed link from", this.node.id), t && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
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
      } catch (o) {
        console.warn("LINKS: the host could not follow the link", o);
      }
    switch (this.linkData.type) {
      case "url":
        this.linkData.data && typeof window < "u" && window.open(this.linkData.data, "_blank");
        break;
      case "currentSlate":
      case "externalSlate":
        console.log(
          "LINKS_DEBUG: Navigate to slate",
          this.linkData.data
        );
        break;
    }
  }
  /** Destroy the links instance, unsetting any active link */
  destroy() {
    this.linkData && this.unset(!1), this.linkData = null, this.node = null;
  }
}
const _e = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", pi = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${_e}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${_e}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${_e}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${_e}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${_e}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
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
    css: `.sb-animation-smoke{animation:sb-smoke ${_e}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${_e}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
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
}, jb = ".sb-node-animation{transform-box:fill-box;transform-origin:center}", Dr = "data-sb-animation-host", Ub = "http://www.w3.org/2000/svg";
function Yb(n, t) {
  return t.css + `svg.${zr(n)}{animation:none}`;
}
function Xh(n) {
  return !!n && n.tagName?.toLowerCase() === "svg" && !!n.ownerSVGElement;
}
function Lr(n) {
  const e = (n?.node ?? n)?.parentNode;
  return e && e.nodeType === 1 && e.hasAttribute?.(Dr) ? e : null;
}
function Wb(n) {
  const t = Lr(n);
  if (t) return t;
  const e = n.ownerDocument.createElementNS(Ub, "g");
  return e.setAttribute(Dr, "1"), n.parentNode.insertBefore(e, n), e.appendChild(n), e;
}
function qb(n) {
  const t = Lr(n);
  !t || !t.parentNode || (t.parentNode.insertBefore(n, t), t.remove());
}
function Xb(n) {
  const t = Lr(n);
  n?.remove?.(), t?.remove();
}
function Vb(n) {
  if (!n || typeof n.getScreenCTM != "function") return null;
  const t = n.getScreenCTM();
  if (!t) return null;
  try {
    let e = n;
    for (; e && e.nodeType === 1; ) {
      if (e.hasAttribute?.(Dr)) {
        const o = e, i = o.getScreenCTM(), s = o.parentNode?.getScreenCTM?.();
        return !i || !s ? t : s.multiply(i.inverse()).multiply(t);
      }
      if (e.tagName?.toLowerCase() === "svg" && !e.ownerSVGElement) break;
      e = e.parentNode;
    }
    if (n.classList?.contains("sb-node-animation") && !Xh(n)) {
      const o = n.parentNode?.getScreenCTM?.();
      if (!o) return t;
      const i = n.transform?.baseVal?.consolidate?.()?.matrix;
      return i ? o.multiply(DOMMatrix.fromMatrix(i)) : o;
    }
  } catch {
  }
  return t;
}
function $r() {
  return { ...pi };
}
function zr(n) {
  return `sb-animation-${n}`;
}
function Zb(n) {
  const e = n?.root?.()?.defs?.();
  if (!e || e.findOne?.("#sb-node-animation-styles")) return;
  const o = e.element("style").id("sb-node-animation-styles");
  o.attr("type", "text/css"), o.node.textContent = jb + Object.entries(pi).map(([i, s]) => Yb(i, s)).join("");
}
function Kb(n, t) {
  if (!n || !pi[t]) return !1;
  Zb(n), Vh(n);
  const e = n.node;
  if (e) {
    const o = ["sb-node-animation", zr(t)];
    if (Xh(e) && e.parentNode) {
      const i = Wb(e);
      i.getBBox?.(), i.classList.add(...o);
    } else
      e.getBBox?.();
    e.classList.add(...o);
  }
  return !0;
}
function Vh(n) {
  const t = n?.node;
  if (t) {
    for (const e of Object.keys(pi)) t.classList.remove(zr(e));
    t.classList.remove("sb-node-animation"), qb(t);
  }
}
const Ze = 240;
function Jb(n) {
  if (!n || typeof n != "object") return "";
  const t = n, e = (a, c, l, d) => typeof a == "number" && Number.isFinite(a) ? Math.min(Math.max(a, c), l) : d, o = e(t.opacity, 0, 0.3, 0);
  if (!o) return "";
  const i = e(t.frequency, 0.2, 2, 0.9), s = Math.round(e(t.seed, 0, 9999, 1)), r = `<svg xmlns="http://www.w3.org/2000/svg" width="${Ze}" height="${Ze}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${i}" numOctaves="2" seed="${s}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${o}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(r)}")`;
}
function Qb(n) {
  let t = 0, e = 1;
  for (const o of n)
    o === "(" ? t++ : o === ")" ? t = Math.max(0, t - 1) : o === "," && t === 0 && e++;
  return e;
}
function t0(n, t) {
  const e = Jb(t);
  if (!e) return n;
  if (!n.image) return { image: e, size: `${Ze}px ${Ze}px`, repeat: "repeat", position: "0 0" };
  const o = Qb(n.image), i = (s, r) => s || Array(o).fill(r).join(", ");
  return {
    image: `${e}, ${n.image}`,
    size: `${Ze}px ${Ze}px, ${i(n.size, "auto")}`,
    repeat: `repeat, ${i(n.repeat, "repeat")}`,
    position: `0 0, ${i(n.position, "0% 0%")}`
  };
}
const rt = Object.freeze({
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
}), Uo = {
  empty: "The shape has no path.",
  bad_character: "The shape path may hold only path commands and plain numbers.",
  bad_syntax: "The shape path could not be read.",
  too_long: `The shape path is too long (at most ${rt.maxInput} characters).`,
  too_many_segments: `The shape has too many segments (at most ${rt.maxSegments}).`,
  too_many_parts: `The shape has too many parts (at most ${rt.maxParts}).`,
  bad_number: `The shape path has a number out of range (at most ${rt.maxMagnitude} either way).`,
  not_closed: "Every part of the shape must be closed.",
  degenerate: "The shape is too flat to hold a note.",
  too_thin: "The shape is too thin to hold a note.",
  bad_fill_rule: "The fill rule must be nonzero or evenodd.",
  bad_name: `The shape needs a name of 1 to ${rt.maxName} characters.`
}, bn = (n) => ({ ok: !1, code: n, message: Uo[n] });
class at extends Error {
  constructor(t) {
    super(Uo[t]), this.code = t;
  }
}
const e0 = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]*$/, n0 = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
function o0(n) {
  const t = [], e = /([MmLlHhVvCcSsQqTtAaZz])|([+-]?(?:\d+\.?\d*|\.\d+))|([\s,]+)/y;
  let o = 0;
  for (; o < n.length; ) {
    e.lastIndex = o;
    const i = e.exec(n);
    if (!i || i[0].length === 0) throw new at("bad_syntax");
    i[1] ? t.push(i[1]) : i[2] && t.push(i[2]), o = e.lastIndex;
  }
  return t;
}
function Yo(n) {
  if (typeof n != "string" || !n.trim()) throw new at("empty");
  if (n.length > rt.maxInput) throw new at("too_long");
  if (!e0.test(n)) throw new at("bad_character");
  const t = o0(n), e = [];
  let o = null, i = 0, s = 0, r = 0, a = 0, c = null, l = null, d = 0, h = "", u = 0;
  const f = (y) => typeof y == "string" && /^[A-Za-z]$/.test(y), p = () => {
    const y = t[d];
    if (y === void 0 || f(y)) throw new at("bad_syntax");
    d++;
    const b = Number(y);
    if (!Number.isFinite(b)) throw new at("bad_syntax");
    if (Math.abs(b) > rt.maxMagnitude) throw new at("bad_number");
    return b;
  }, m = () => {
    const y = t[d];
    if (typeof y != "string" || f(y)) throw new at("bad_syntax");
    const b = y.replace(/^\+/, "")[0];
    if (b !== "0" && b !== "1") throw new at("bad_syntax");
    const _ = y.replace(/^\+/, "").slice(1);
    return _ ? t[d] = _ : d++, b === "1" ? 1 : 0;
  }, g = (y) => {
    if (!o) throw new at("bad_syntax");
    if (o.push(y), ++u > rt.maxSegments) throw new at("too_many_segments");
  };
  for (; d < t.length; ) {
    const y = t[d];
    if (f(y))
      h = y, d++;
    else if (!h)
      throw new at("bad_syntax");
    const b = h === h.toLowerCase(), _ = h.toUpperCase(), A = n0[_];
    if (_ === "Z") {
      g({ c: "Z" }), i = r, s = a, c = l = null, h = "";
      continue;
    }
    if (d >= t.length || f(t[d])) throw new at("bad_syntax");
    let w = !0;
    for (; d < t.length && !f(t[d]); ) {
      const v = b ? i : 0, x = b ? s : 0;
      switch (_) {
        case "M": {
          const S = p() + v, k = p() + x;
          if (w) {
            if (e.length >= rt.maxParts) throw new at("too_many_parts");
            o = [], e.push(o), g({ c: "M", x: S, y: k }), r = S, a = k;
          } else
            g({ c: "L", x: S, y: k });
          i = S, s = k, c = l = null;
          break;
        }
        case "L": {
          const S = p() + v, k = p() + x;
          g({ c: "L", x: S, y: k }), i = S, s = k, c = l = null;
          break;
        }
        case "H": {
          const S = p() + v;
          g({ c: "L", x: S, y: s }), i = S, c = l = null;
          break;
        }
        case "V": {
          const S = p() + x;
          g({ c: "L", x: i, y: S }), s = S, c = l = null;
          break;
        }
        case "C": {
          const S = p() + v, k = p() + x, C = p() + v, M = p() + x, O = p() + v, I = p() + x;
          g({ c: "C", x1: S, y1: k, x2: C, y2: M, x: O, y: I }), c = { x: C, y: M }, l = null, i = O, s = I;
          break;
        }
        case "S": {
          const S = c ? 2 * i - c.x : i, k = c ? 2 * s - c.y : s, C = p() + v, M = p() + x, O = p() + v, I = p() + x;
          g({ c: "C", x1: S, y1: k, x2: C, y2: M, x: O, y: I }), c = { x: C, y: M }, l = null, i = O, s = I;
          break;
        }
        case "Q": {
          const S = p() + v, k = p() + x, C = p() + v, M = p() + x;
          g({ c: "Q", x1: S, y1: k, x: C, y: M }), l = { x: S, y: k }, c = null, i = C, s = M;
          break;
        }
        case "T": {
          const S = l ? 2 * i - l.x : i, k = l ? 2 * s - l.y : s, C = p() + v, M = p() + x;
          g({ c: "Q", x1: S, y1: k, x: C, y: M }), l = { x: S, y: k }, c = null, i = C, s = M;
          break;
        }
        case "A": {
          const S = Math.abs(p()), k = Math.abs(p()), C = p(), M = m(), O = m(), I = p() + v, R = p() + x;
          g({ c: "A", rx: S, ry: k, rot: C, large: M, sweep: O, x: I, y: R }), i = I, s = R, c = l = null;
          break;
        }
        default:
          throw new at("bad_syntax");
      }
      if (w = !1, A === 0) break;
    }
  }
  if (!e.length) throw new at("bad_syntax");
  return e;
}
function i0(n, t, e, o = 12) {
  let { rx: i, ry: s } = e;
  const { x: r, y: a } = e;
  if (i === 0 || s === 0 || n === r && t === a) return [[r, a]];
  const c = e.rot * Math.PI / 180, l = Math.cos(c), d = Math.sin(c), h = (n - r) / 2, u = (t - a) / 2, f = l * h + d * u, p = -d * h + l * u, m = f * f / (i * i) + p * p / (s * s);
  if (m > 1) {
    const O = Math.sqrt(m);
    i *= O, s *= O;
  }
  const g = i * i * s * s - i * i * p * p - s * s * f * f, y = i * i * p * p + s * s * f * f;
  let b = Math.sqrt(Math.max(0, g / y));
  e.large === e.sweep && (b = -b);
  const _ = b * i * p / s, A = -b * s * f / i, w = l * _ - d * A + (n + r) / 2, v = d * _ + l * A + (t + a) / 2, x = (O, I, R, E) => Math.atan2(O * E - I * R, O * R + I * E), S = x(1, 0, (f - _) / i, (p - A) / s);
  let k = x((f - _) / i, (p - A) / s, (-f - _) / i, (-p - A) / s);
  !e.sweep && k > 0 && (k -= 2 * Math.PI), e.sweep && k < 0 && (k += 2 * Math.PI);
  const C = Math.max(2, Math.ceil(Math.abs(k) / (Math.PI / 2) * o)), M = [];
  for (let O = 1; O <= C; O++) {
    const I = S + k * O / C, R = i * Math.cos(I), E = s * Math.sin(I);
    M.push([l * R - d * E + w, d * R + l * E + v]);
  }
  return M[M.length - 1] = [r, a], M;
}
function Wo(n) {
  let t = 0, e = 0, o = 0;
  for (const d of n) for (const h of d)
    h.c === "C" || h.c === "Q" ? t++ : h.c === "A" ? e++ : h.c !== "Z" && o++;
  const i = o + t * 16 + e * 48, s = i > rt.maxPoints ? Math.max(0, rt.maxPoints - o) / Math.max(1, i - o) : 1, r = Math.max(2, Math.floor(16 * s)), a = Math.max(2, Math.floor(12 * s)), c = Math.max(0.5, 12 * s), l = [];
  for (const d of n) {
    const h = [];
    let u = 0, f = 0;
    for (const p of d) {
      switch (p.c) {
        case "M":
        case "L":
          h.push([p.x, p.y]);
          break;
        case "C":
          for (let m = 1; m <= r; m++) {
            const g = m / r, y = 1 - g;
            h.push([
              y * y * y * u + 3 * y * y * g * p.x1 + 3 * y * g * g * p.x2 + g * g * g * p.x,
              y * y * y * f + 3 * y * y * g * p.y1 + 3 * y * g * g * p.y2 + g * g * g * p.y
            ]);
          }
          break;
        case "Q":
          for (let m = 1; m <= a; m++) {
            const g = m / a, y = 1 - g;
            h.push([y * y * u + 2 * y * g * p.x1 + g * g * p.x, y * y * f + 2 * y * g * p.y1 + g * g * p.y]);
          }
          break;
        case "A":
          h.push(...i0(u, f, p, c));
          break;
      }
      p.c !== "Z" ? (u = p.x, f = p.y) : h.length && ([u, f] = h[0]);
    }
    h.length && l.push(h);
  }
  return l;
}
function qn(n) {
  let t = 1 / 0, e = 1 / 0, o = -1 / 0, i = -1 / 0;
  for (const s of n)
    for (const [r, a] of s)
      r < t && (t = r), a < e && (e = a), r > o && (o = r), a > i && (i = a);
  return { x: t, y: e, w: o - t, h: i - e };
}
const st = 48;
function $s(n, t, e, o) {
  const i = [];
  for (const l of n)
    for (let d = 0, h = l.length; d < h; d++) {
      const [u, f] = l[d], [p, m] = l[(d + 1) % h];
      let g = 0;
      f <= t ? m > t && (g = 1) : m <= t && (g = -1), g && i.push([u + (t - f) * (p - u) / (m - f), g]);
    }
  i.sort((l, d) => l[0] - d[0]);
  const s = new Array(e.length);
  let r = 0, a = 0, c = i.length - 1;
  for (let l = e.length - 1; l >= 0; l--) {
    for (; c >= 0 && i[c][0] > e[l]; )
      r += i[c][1], a++, c--;
    s[l] = o === "evenodd" ? a % 2 === 1 : r !== 0;
  }
  return s;
}
function s0(n, t) {
  const e = qn(n), o = (c) => Math.min(c, 0.99999) || 1e-5, i = Array.from({ length: st + 1 }, (c, l) => e.x + o(l / st) * e.w), s = Array.from({ length: st }, (c, l) => e.x + (l + 0.5) / st * e.w), r = [];
  for (let c = 0; c <= st; c++) r[c] = $s(n, e.y + o(c / st) * e.h, i, t);
  const a = [];
  for (let c = 0; c < st; c++) {
    const l = $s(n, e.y + (c + 0.5) / st * e.h, s, t);
    a[c] = [];
    for (let d = 0; d < st; d++)
      a[c][d] = r[c][d] && r[c][d + 1] && r[c + 1][d] && r[c + 1][d + 1] && l[d];
  }
  return a;
}
function r0(n, t) {
  const e = qn(n), o = Array.from({ length: st }, (s, r) => e.x + (r + 0.5) / st * e.w);
  let i = 0;
  for (let s = 0; s < st; s++)
    for (const r of $s(n, e.y + (s + 0.5) / st * e.h, o, t)) r && i++;
  return i / (st * st);
}
const Xa = (n) => n === "nonzero" || n === "evenodd";
function Zh(n, t) {
  for (const e of n) {
    const o = e[e.length - 1];
    if (o.c === "Z") continue;
    const i = e[0], s = o;
    if (Math.hypot(s.x - i.x, s.y - i.y) > rt.closeTolerance * t) return !1;
    e.push({ c: "Z" });
  }
  return !0;
}
function a0(n, t = {}) {
  if (t.fillRule !== void 0 && !Xa(t.fillRule)) return bn("bad_fill_rule");
  const e = Xa(t.fillRule) ? t.fillRule : "nonzero";
  let o;
  try {
    o = Yo(n);
  } catch (r) {
    return bn(r instanceof at ? r.code : "bad_syntax");
  }
  const i = Wo(o), s = qn(i);
  return !(s.w > 0) || !(s.h > 0) || Math.min(s.w, s.h) < rt.minSideRatio * Math.max(s.w, s.h) ? bn("degenerate") : Zh(o, Math.max(s.w, s.h)) ? r0(i, e) < rt.minFill ? bn("too_thin") : { ok: !0 } : bn("not_closed");
}
const c0 = (n) => {
  const t = Math.round(n * 10) / 10;
  return Object.is(t, -0) ? 0 : t;
}, wn = (n) => String(c0(n));
function l0(n, t, e) {
  let o = "";
  const i = (s, r) => {
    const [a, c] = t(s, r);
    return `${wn(a)} ${wn(c)}`;
  };
  for (const s of n)
    for (const r of s)
      switch (r.c) {
        case "M":
        case "L":
          o += `${r.c}${i(r.x, r.y)}`;
          break;
        case "C":
          o += `C${i(r.x1, r.y1)} ${i(r.x2, r.y2)} ${i(r.x, r.y)}`;
          break;
        case "Q":
          o += `Q${i(r.x1, r.y1)} ${i(r.x, r.y)}`;
          break;
        case "A":
          o += `A${wn(r.rx * e)} ${wn(r.ry * e)} ${wn(r.rot)} ${r.large} ${r.sweep} ${i(r.x, r.y)}`;
          break;
        case "Z":
          o += "Z";
          break;
      }
  return o;
}
function h0(n) {
  const t = Yo(n), e = Wo(t), o = qn(e);
  if (!(o.w > 0) || !(o.h > 0)) throw new at("degenerate");
  if (!Zh(t, Math.max(o.w, o.h))) throw new at("not_closed");
  const i = Math.max(o.w, o.h), s = Math.abs(o.x) <= 0.15 && Math.abs(o.y) <= 0.15 && Math.abs(i - 100) <= 0.3, r = s ? 1 : 100 / i, c = l0(t, s ? (d, h) => [d, h] : (d, h) => [(d - o.x) * r, (h - o.y) * r], r);
  if (c.length > rt.maxNormalized) throw new at("too_long");
  const l = qn(Wo(Yo(c)));
  if (!(l.w > 0) || !(l.h > 0) || l.w * l.h < o.w * r * (o.h * r) * 0.25) throw new at("degenerate");
  return { d: c, aspect: o.w / o.h };
}
function Kh(n, t = "nonzero") {
  let e;
  try {
    e = Wo(Yo(n));
  } catch {
    return null;
  }
  const i = s0(e, t === "evenodd" ? "evenodd" : "nonzero"), s = new Array(st).fill(0);
  let r = null;
  for (let f = 0; f < st; f++) {
    for (let p = 0; p < st; p++) s[p] = i[f][p] ? s[p] + 1 : 0;
    for (let p = 0; p < st; p++) {
      let m = 1 / 0;
      for (let g = p; g < st && s[g] > 0; g++) {
        m = Math.min(m, s[g]);
        const y = (g - p + 1) / st, b = m / st, _ = y * b * Math.min(1, y / b);
        (!r || _ > r.score) && (r = { score: _, x: p / st, y: (f - m + 1) / st, w: y, h: b });
      }
    }
  }
  if (!r || r.w < rt.minTextBox || r.h < rt.minTextBox) return null;
  const a = rt.textBoxCap;
  let { x: c, y: l, w: d, h } = r;
  d > a && (c += (d - a) / 2, d = a), h > a && (l += (h - a) / 2, h = a);
  const u = (f) => Math.round(f * 1e3) / 1e3;
  return { x: u(c), y: u(l), w: u(d), h: u(h) };
}
function Li(n) {
  if (typeof n != "string") return null;
  const t = n.replace(/[<>"'`\\\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim();
  return t && t.length <= rt.maxName ? t : null;
}
const vn = /* @__PURE__ */ new Map(), d0 = 32;
function Br(n) {
  let t = null;
  try {
    t = JSON.stringify([n?.name ?? null, n?.d ?? null, n?.fillRule ?? null, n?.ref ?? null]);
  } catch {
    t = null;
  }
  if (t !== null && t.length <= rt.maxInput * 2 + 400) {
    const e = vn.get(t);
    if (e) return Va(e);
    const o = Za(n);
    return vn.size >= d0 && vn.delete(vn.keys().next().value), vn.set(t, o), Va(o);
  }
  return Za(n);
}
function Va(n) {
  if (!n.ok) return { ...n };
  const { shape: t } = n;
  return {
    ok: !0,
    shape: { ...t, textBox: t.textBox ? { ...t.textBox } : null, ...t.ref ? { ref: { ...t.ref } } : {} }
  };
}
function Za(n) {
  const t = Li(n?.name ?? "custom");
  if (!t) return { ok: !1, code: "bad_name", message: Uo.bad_name };
  const e = a0(n?.d, { fillRule: n?.fillRule });
  if (!e.ok) return e;
  const o = n.fillRule === "evenodd" ? "evenodd" : "nonzero";
  let i;
  try {
    i = h0(n.d);
  } catch (r) {
    const a = r instanceof at ? r.code : "bad_syntax";
    return { ok: !1, code: a, message: Uo[a] };
  }
  const s = n.ref && typeof n.ref == "object" && typeof n.ref.id == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(n.ref.id) ? { id: n.ref.id, ...Li(n.ref.name) ? { name: Li(n.ref.name) } : {} } : void 0;
  return {
    ok: !0,
    shape: {
      name: t,
      d: i.d,
      fillRule: o,
      aspect: Math.round(i.aspect * 1e3) / 1e3,
      textBox: Kh(i.d, o),
      ...s ? { ref: s } : {}
    }
  };
}
function u0(n, t) {
  n.shape = "custom", n.shapeHint = "custom", n.vectorPath = t.d, n.fillRule = t.fillRule, n.textBox = t.textBox, n.shapeRef = { ...t.ref || {}, name: t.name }, t.ref || delete n.shapeRef.id;
}
function q(n) {
  return !!n && typeof n == "object" && !Array.isArray(n);
}
const Ka = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, f0 = /^https?:\/\/[^\s]+$/i, Jh = 2e3, p0 = /^[A-Za-z0-9_-]{1,64}$/;
function qo(n, t) {
  if (typeof t != "string") return;
  const e = t.trim().toLowerCase();
  return n.find((o) => o.toLowerCase() === e);
}
function et(n, t, e) {
  switch (n.type) {
    case "string":
      return t === null && n.nullable ? null : typeof t != "string" ? `${e} must be a string.` : t.length > n.maxLength ? `${e} must be at most ${n.maxLength} characters.` : n.minLength && t.trim().length < n.minLength ? `${e} must not be empty.` : null;
    case "number":
      return typeof t != "number" || !Number.isFinite(t) || t < n.min || t > n.max ? `${e} must be a number from ${n.min} to ${n.max}.` : null;
    case "boolean":
      return typeof t == "boolean" ? null : `${e} must be true or false.`;
    case "enum":
      return t === null && n.nullable || (n.caseless ? qo(n.values, t) : n.values.find((i) => i === t)) !== void 0 ? null : `${e} must be one of: ${n.values.join(", ")}.`;
    case "shape": {
      if (t && typeof t == "object" && !Array.isArray(t)) {
        const o = Br(t);
        return o.ok ? null : `${e} is not a usable custom shape: ${o.message}`;
      }
      return qo(n.values, t) !== void 0 ? null : `${e} must be one of: ${n.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(t) && t.every((o) => typeof o == "string" && n.values.includes(o)) && new Set(t).size === t.length ? null : `${e} must be a list of different values from: ${n.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof t == "string" && Ka.test(t.trim()) ? null : `${e} must be a colour such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return q(t) && Object.keys(t).every((o) => o === "x" || o === "y") && [t.x, t.y].every((o) => typeof o == "number" && Number.isFinite(o) && Math.abs(o) <= 1e6) ? null : `${e} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return q(t) ? null : `${e} must be an object.`;
    case "lineStyles": {
      const o = `${e} must be a list of at most ${n.max} paragraph styles, each null or {fontSize (1 to 500), color, weight ("normal" or "bold")}.`;
      if (!Array.isArray(t) || t.length > n.max) return o;
      for (const i of t)
        if (i !== null && (!q(i) || !Object.keys(i).every((s) => s === "fontSize" || s === "color" || s === "weight") || i.fontSize !== void 0 && (typeof i.fontSize != "number" || !Number.isFinite(i.fontSize) || i.fontSize < 1 || i.fontSize > 500) || i.color !== void 0 && (typeof i.color != "string" || !Ka.test(i.color.trim())) || i.weight !== void 0 && i.weight !== "normal" && i.weight !== "bold"))
          return o;
      return null;
    }
    case "url":
      return t === null && n.nullable || typeof t == "string" && t.length <= Jh && f0.test(t.trim()) ? null : `${e} must be an http or https address${n.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return t === null && n.nullable || typeof t == "string" && p0.test(t) ? null : `${e} must be 1 to 64 letters, digits, _ or -${n.nullable ? ", or null" : ""}.`;
    case "custom":
      return n.check(t, e);
  }
}
function Rt(n) {
  switch (n.type) {
    case "string":
      return { type: n.nullable ? ["string", "null"] : "string", maxLength: n.maxLength, ...n.minLength ? { minLength: n.minLength } : {} };
    case "number":
      return { type: "number", minimum: n.min, maximum: n.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return n.nullable ? { type: ["string", "null"], enum: [...n.values, null] } : { type: "string", enum: [...n.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...n.values] }, m0()] };
    case "list":
      return { type: "array", items: { type: "string", enum: [...n.values] } };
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
    case "lineStyles":
      return {
        type: "array",
        maxItems: n.max,
        items: {
          type: ["object", "null"],
          additionalProperties: !1,
          properties: {
            fontSize: { type: "number", minimum: 1, maximum: 500 },
            color: { type: "string", maxLength: 64 },
            weight: { type: "string", enum: ["normal", "bold"] }
          }
        }
      };
    case "url":
      return {
        type: n.nullable ? ["string", "null"] : "string",
        maxLength: Jh,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: n.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return n.schema;
  }
}
function m0() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: rt.maxName },
      d: { type: "string", minLength: 1, maxLength: rt.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: rt.maxName } }
      }
    }
  };
}
function g0(n) {
  return Array.isArray(n.oneOf) && n.oneOf[0]?.type === "string" && n.oneOf[0]?.enum ? { ...n.oneOf[0], ...Object.fromEntries(Object.entries(n).filter(([t]) => t !== "oneOf")) } : n;
}
const zs = "#0b1220", Ke = Object.freeze({ minRadius: 1, maxRadius: 60 }), y0 = ["type", "angle", "center", "radius", "stops"], b0 = ["offset", "color", "opacity"], w0 = ["color", "radius", "opacity"], v0 = (n) => typeof n == "number" && Number.isFinite(n), Oe = (n, t, e) => v0(n) && n >= t && n <= e;
function x0(n, t) {
  if (!q(n)) return `${t} must be an object {offset, color, opacity?}.`;
  const e = Object.keys(n).find((i) => !b0.includes(i));
  if (e) return `${t} has an unknown field: ${e}.`;
  if (!Oe(n.offset, 0, 1)) return `${t}.offset must be a number from 0 to 1.`;
  const o = et({ type: "color" }, n.color, `${t}.color`);
  return o || (n.opacity !== void 0 && !Oe(n.opacity, 0, 1) ? `${t}.opacity must be a number from 0 to 1.` : null);
}
function Qh(n, t) {
  const { minStops: e, maxStops: o } = Ns;
  if (!Array.isArray(n) || n.length < e || n.length > o)
    return `${t} must list ${e} to ${o} stops {offset, color, opacity?}.`;
  for (let i = 0; i < n.length; i++) {
    const s = x0(n[i], `${t}[${i}]`);
    if (s) return s;
    if (i > 0 && n[i].offset < n[i - 1].offset) return `${t} must be in ascending offset order (${t}[${i}] comes before the stop above it).`;
  }
  return null;
}
function _0(n, t) {
  if (n === null) return null;
  if (!q(n)) return `${t} must be a gradient {type, stops, angle?, center?, radius?}, or null to remove it.`;
  const e = Object.keys(n).find((s) => !y0.includes(s));
  if (e) return `${t} has an unknown field: ${e}.`;
  const o = et({ type: "enum", values: Ch }, n.type, `${t}.type`);
  if (o) return o;
  const i = Qh(n.stops, `${t}.stops`);
  if (i) return i;
  if (n.type === "linear") {
    if (n.center !== void 0 || n.radius !== void 0) return `${t}: center and radius are for a radial gradient only.`;
    if (n.angle !== void 0 && !(Number.isInteger(n.angle) && n.angle >= 0 && n.angle <= 359))
      return `${t}.angle must be a whole number of degrees from 0 to 359.`;
  } else {
    if (n.angle !== void 0) return `${t}: angle is for a linear gradient only.`;
    if (n.center !== void 0) {
      const s = n.center;
      if (!q(s) || Object.keys(s).some((r) => r !== "x" && r !== "y") || !Oe(s.x, 0, 1) || !Oe(s.y, 0, 1))
        return `${t}.center must be {x, y}, each a number from 0 to 1.`;
    }
    if (n.radius !== void 0 && !Oe(n.radius, 0.05, 1.5)) return `${t}.radius must be a number from 0.05 to 1.5.`;
  }
  return null;
}
function S0(n, t) {
  if (n === null) return null;
  if (!q(n)) return `${t} must be a glow {color, radius, opacity}, or null to remove it.`;
  const e = Object.keys(n).find((i) => !w0.includes(i));
  if (e) return `${t} has an unknown field: ${e}.`;
  const o = et({ type: "color" }, n.color, `${t}.color`);
  return o || (Oe(n.radius, Ke.minRadius, Ke.maxRadius) ? Oe(n.opacity, 0, 1) ? null : `${t}.opacity must be a number from 0 to 1.` : `${t}.radius must be a number from ${Ke.minRadius} to ${Ke.maxRadius}.`);
}
function td() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["offset", "color"],
    properties: {
      offset: { type: "number", minimum: 0, maximum: 1, description: "Where the stop sits, 0 to 1; stops in ascending order." },
      color: Rt({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function A0() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["type", "stops"],
    description: "A gradient fill that wins over backgroundColor (which stays the plain fallback color), or null to remove it. Linear: angle in whole degrees clockwise from left to right (90 runs top to bottom). Radial: center {x, y} and radius as shares of the note's box.",
    properties: {
      type: { type: "string", enum: [...Ch] },
      angle: { type: "integer", minimum: 0, maximum: 359 },
      center: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number", minimum: 0, maximum: 1 }, y: { type: "number", minimum: 0, maximum: 1 } }
      },
      radius: { type: "number", minimum: 0.05, maximum: 1.5 },
      stops: { type: "array", minItems: Ns.minStops, maxItems: Ns.maxStops, items: td() }
    }
  };
}
function k0() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["color", "radius", "opacity"],
    description: "A soft colored glow around the note's shape, or null to remove it.",
    properties: {
      color: Rt({ type: "color" }),
      radius: { type: "number", minimum: Ke.minRadius, maximum: Ke.maxRadius },
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
const C0 = (n) => ({
  type: n.type,
  ...n.type === "linear" && n.angle !== void 0 ? { angle: n.angle } : {},
  ...n.type === "radial" && n.center ? { center: { x: n.center.x, y: n.center.y } } : {},
  ...n.type === "radial" && n.radius !== void 0 ? { radius: n.radius } : {},
  stops: n.stops.map((t) => ({ offset: t.offset, color: t.color.trim(), ...t.opacity !== void 0 ? { opacity: t.opacity } : {} }))
}), bo = (n, t = (e) => e) => ({
  store: (e, o) => {
    o === null ? delete e[n] : e[n] = t(o);
  },
  read: (e) => e[n] ?? null
}), Gr = {
  fillGradient: {
    spec: () => ({ type: "custom", check: _0, schema: A0() }),
    description: "A linear or radial gradient fill with 2 to 8 stops, or null to remove it. It wins over backgroundColor, which stays the plain fallback color (text contrast and flat exports use it).",
    ...bo("fillGradient", C0)
  },
  elevation: {
    spec: () => ({ type: "enum", values: Mr, nullable: !0 }),
    description: "A soft two-layer shadow under the note's shape, e0 (flat) to e4 (highest), or null for none.",
    ...bo("elevation")
  },
  shadowColor: {
    spec: () => ({ type: "custom", check: (n, t) => n === null ? null : et({ type: "color" }, n, t), schema: { ...Rt({ type: "color" }), type: ["string", "null"] } }),
    description: `The color of the elevation shadow (default ${zs}), or null for the default.`,
    ...bo("shadowColor", (n) => n.trim())
  },
  glow: {
    spec: () => ({ type: "custom", check: S0, schema: k0() }),
    description: "A soft colored glow around the note's shape {color, radius 1 to 60, opacity 0 to 1}, or null to remove it.",
    ...bo("glow", (n) => ({ color: n.color.trim(), radius: n.radius, opacity: n.opacity }))
  }
}, Ja = Object.keys(Gr);
function E0(n, t, e) {
  if (!Ja.some((i) => t[i] !== void 0)) return [];
  const o = { id: n };
  for (const i of Ja) {
    const s = Gr[i].read(e);
    o[i] = s == null ? null : JSON.parse(JSON.stringify(s));
  }
  return [{ type: "onNodePaintChanged", data: o }];
}
const M0 = {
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
function ed(n) {
  if (typeof n != "string") return null;
  const t = n.trim().toLowerCase(), e = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t);
  if (e) {
    const i = e[1].length <= 4 ? e[1].slice(0, 3).split("").map((s) => s + s).join("") : e[1].slice(0, 6);
    return [0, 2, 4].map((s) => parseInt(i.slice(s, s + 2), 16));
  }
  const o = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(t);
  return o ? [o[1], o[2], o[3]].map((i) => Math.max(0, Math.min(255, Math.round(Number(i))))) : M0[t] ?? null;
}
function nd([n, t, e]) {
  return "#" + [n, t, e].map((o) => Math.round(o).toString(16).padStart(2, "0")).join("");
}
function od(n) {
  const t = (n?.stops ?? []).map((o) => ed(o.color)).filter((o) => o !== null);
  if (!t.length) return null;
  const e = t.reduce((o, i) => [o[0] + i[0], o[1] + i[1], o[2] + i[2]], [0, 0, 0]);
  return nd(e.map((o) => o / t.length));
}
function T0(n = 90) {
  const t = n * Math.PI / 180, [e, o] = [Math.cos(t), Math.sin(t)], i = (Math.abs(e) + Math.abs(o)) / 2, s = (r) => Math.round(r * 1e4) / 1e4 + 0;
  return { x1: s(0.5 - e * i), y1: s(0.5 - o * i), x2: s(0.5 + e * i), y2: s(0.5 + o * i) };
}
const Fr = "http://www.w3.org/2000/svg", N0 = ["fillGradient", "elevation", "shadowColor", "glow"];
function Hr(n) {
  return String(n ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const Xo = (n) => `sb-g-${Hr(n)}`, Bs = (n) => `sb-glow-${Hr(n)}`, To = (n) => `sb-elev-${Hr(n)}`;
function id(n) {
  const t = ed(n ?? zs);
  return t ? nd(t) : zs;
}
const ut = (n) => String(Math.round(n * 1e4) / 1e4);
function sn(n, t = !0) {
  if (!t) {
    const e = n?.node;
    return (e?.children ? Array.from(e.children).find((o) => o.tagName.toLowerCase() === "defs") : null) ?? null;
  }
  try {
    return n?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function mi(n) {
  return n?.slate?.canvas ?? n?.backgroundRect?.root?.() ?? null;
}
function jr(n, t, e) {
  const o = n.ownerDocument, i = n.querySelector(`[id="${t}"]`), s = o.createElementNS(Fr, e);
  return s.setAttribute("id", t), i ? i.replaceWith(s) : n.appendChild(s), s;
}
function Pt(n, t, e) {
  const o = n.ownerDocument.createElementNS(Fr, t);
  for (const [i, s] of Object.entries(e)) o.setAttribute(i, String(s));
  return n.appendChild(o), o;
}
function O0(n, t, e) {
  const o = e.type === "radial", i = jr(n, t, o ? "radialGradient" : "linearGradient");
  if (i.setAttribute("gradientUnits", "objectBoundingBox"), o)
    i.setAttribute("cx", ut(e.center?.x ?? 0.5)), i.setAttribute("cy", ut(e.center?.y ?? 0.5)), i.setAttribute("r", ut(e.radius ?? 0.5));
  else {
    const s = T0(e.angle ?? 90);
    for (const [r, a] of Object.entries(s)) i.setAttribute(r, ut(a));
  }
  for (const s of e.stops) {
    const r = { offset: ut(s.offset), "stop-color": s.color };
    s.opacity !== void 0 && s.opacity !== 1 && (r["stop-opacity"] = ut(s.opacity)), Pt(i, "stop", r);
  }
  return i;
}
const sd = (n) => n?.contentPath ?? n?.backgroundRect;
function rd(n, t = sd(n)) {
  const e = n?.options?.fillGradient;
  if (!e || !t) return !1;
  const o = sn(mi(n));
  if (!o) return !1;
  const i = Xo(n.id);
  O0(o, i, e);
  try {
    typeof t.attr == "function" ? t.attr("fill", `url(#${i})`) : t.setAttribute?.("fill", `url(#${i})`);
  } catch {
    return !1;
  }
  return !0;
}
function ad(n) {
  const t = n ? Dn[n] ?? [] : [];
  let [e, o, i, s] = [0, 0, 0, 0];
  for (const r of t) {
    const a = r.blur * 2.5;
    e = Math.max(e, a - r.dy), i = Math.max(i, a + r.dy), s = Math.max(s, a - r.dx), o = Math.max(o, a + r.dx);
  }
  return { top: e, right: o, bottom: i, left: s };
}
const Qa = (n) => ({ width: Math.max(Number(n?.width) || 160, 1), height: Math.max(Number(n?.height) || 160, 1) });
function R0(n, t) {
  const e = (a, c) => Math.ceil(Math.max(0.05, a / c) * 1e3) / 1e3, [o, i, s, r] = [e(n.left, t.width), e(n.right, t.width), e(n.top, t.height), e(n.bottom, t.height)];
  return { x: ut(-o), y: ut(-s), width: ut(1 + o + i), height: ut(1 + s + r) };
}
function cd(n, t, e, o) {
  const i = jr(n, t, "filter");
  i.setAttribute("filterUnits", "objectBoundingBox"), i.setAttribute("primitiveUnits", "objectBoundingBox"), i.setAttribute("color-interpolation-filters", "sRGB");
  for (const [s, r] of Object.entries(R0(e, o))) i.setAttribute(s, r);
  return i;
}
const ld = (n, t) => `${ut(n / t.width)} ${ut(n / t.height)}`;
function hd(n, t, e, o) {
  const i = [];
  return (t ? Dn[t] ?? [] : []).forEach((s, r) => {
    const a = `s${r}`;
    Pt(n, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: ld(s.blur, o), result: `${a}b` }), Pt(n, "feOffset", { in: `${a}b`, dx: ut(s.dx / o.width), dy: ut(s.dy / o.height), result: `${a}o` }), Pt(n, "feFlood", { "flood-color": e, "flood-opacity": ut(s.opacity), result: `${a}c` }), Pt(n, "feComposite", { in: `${a}c`, in2: `${a}o`, operator: "in", result: a }), i.push(a);
  }), i.reverse();
}
function dd(n, t) {
  const e = Pt(n, "feMerge", {});
  for (const o of [...t, "SourceGraphic"]) Pt(e, "feMergeNode", { in: o });
}
function I0(n, t, e, o, i) {
  if (e === "e0" || !Mr.includes(e)) return null;
  const s = cd(n, t, ad(e), i);
  return dd(s, hd(s, e, id(o), i)), t;
}
function P0(n, t, e, o, i, s) {
  const r = ad(o), a = e.radius * 2.5, c = { top: Math.max(r.top, a), right: Math.max(r.right, a), bottom: Math.max(r.bottom, a), left: Math.max(r.left, a) }, l = cd(n, t, c, s), d = hd(l, o && o !== "e0" ? o : null, id(i), s);
  return Pt(l, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: ld(e.radius / 2, s), result: "gb" }), Pt(l, "feFlood", { "flood-color": e.color, "flood-opacity": ut(e.opacity), result: "gc" }), Pt(l, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), dd(l, [...d, "glow"]), t;
}
const tc = (n) => /^url\(#sb-(elev|glow)-/.test(String(n ?? ""));
function D0(n) {
  const t = n?.options ?? {}, e = Mr.includes(t.elevation) ? t.elevation : null, o = sn(mi(n), !!(t.glow || e && e !== "e0"));
  return o ? t.glow ? (o.querySelector(`[id="${To(n.id)}"]`)?.remove(), P0(o, Bs(n.id), t.glow, e, t.shadowColor, Qa(t))) : (o.querySelector(`[id="${Bs(n.id)}"]`)?.remove(), !e || e === "e0" ? (o.querySelector(`[id="${To(n.id)}"]`)?.remove(), null) : I0(o, To(n.id), e, t.shadowColor, Qa(t))) : null;
}
function Ln(n) {
  const t = n?.backgroundRect;
  if (!t?.attr) return;
  const e = D0(n);
  if (e) {
    try {
      t.attr("filter", `url(#${e})`);
    } catch {
    }
    return;
  }
  let o;
  try {
    o = t.attr("filter");
  } catch {
  }
  if (tc(o))
    try {
      t.attr("filter", null);
    } catch {
    }
  const i = n.options?.filters?.vect;
  i && tc(o) && n.filters?.apply?.(i, "vect");
}
const L0 = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function $0(n) {
  const t = od(n?.options?.fillGradient);
  if (!t || !n.textElement) return;
  const e = String(n.options.fontColor || "").toLowerCase();
  if (!L0.includes(e) || Er(n.options.fontColor || "#000000", t) >= 3) return;
  const o = fi(t);
  n.options.fontColor = o;
  try {
    n.textElement.font({ fill: o });
  } catch {
  }
}
function z0(n) {
  return od(n?.fillGradient) ?? n?.backgroundColor;
}
function ud(n) {
  if (!n?.backgroundRect) return;
  const t = sd(n);
  if (n.options?.fillGradient)
    rd(n, t) && $0(n);
  else {
    sn(mi(n), !1)?.querySelector(`[id="${Xo(n.id)}"]`)?.remove();
    const e = (() => {
      try {
        return t?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(e ?? "").startsWith(`url(#${Xo(n.id)})`) && n.applyShapeFill?.(t, n.options.backgroundColor);
  }
  Ln(n);
}
function ec(n) {
  const t = sn(mi(n), !1);
  if (t)
    for (const e of [Xo(n.id), Bs(n.id), To(n.id)]) t.querySelector(`[id="${e}"]`)?.remove();
}
function B0(n) {
  const t = n?.options;
  (t?.glow || t?.elevation && t.elevation !== "e0") && Ln(n);
}
function G0(n, t) {
  const e = t?.data ?? {}, o = n?.nodes?.one?.(e.id);
  if (o) {
    for (const i of N0) {
      if (!(i in e)) continue;
      const s = e[i];
      s == null ? delete o.options[i] : o.options[i] = typeof s == "object" ? JSON.parse(JSON.stringify(s)) : s;
    }
    ud(o);
  }
}
const nc = "data-sb-backdrop";
function F0(n, t) {
  const e = n?.node;
  if (!e?.querySelector) return;
  e.querySelector(`g[${nc}]`)?.remove();
  const o = sn(n, !1);
  if (o) for (const l of Array.from(o.querySelectorAll('[id^="sb-bg-glow-"]'))) l.remove();
  const i = Array.isArray(t) ? t.filter((l) => l && [l.x, l.y, l.radius, l.opacity].every((d) => Number.isFinite(d)) && typeof l.color == "string") : [];
  if (!i.length) return;
  const s = sn(n);
  if (!s) return;
  const a = e.ownerDocument.createElementNS(Fr, "g");
  a.setAttribute(nc, ""), a.setAttribute("pointer-events", "none"), i.forEach((l, d) => {
    const h = `sb-bg-glow-${d}`, u = jr(s, h, "radialGradient");
    Pt(u, "stop", { offset: 0, "stop-color": l.color, "stop-opacity": ut(l.opacity) }), Pt(u, "stop", { offset: 1, "stop-color": l.color, "stop-opacity": 0 }), Pt(a, "circle", { cx: ut(l.x), cy: ut(l.y), r: ut(l.radius), fill: `url(#${h})` });
  });
  const c = Array.from(e.childNodes).find((l) => l.tagName?.toLowerCase?.() !== "defs") ?? null;
  e.insertBefore(a, c);
}
function H0(n, t, e) {
  return t0(n, t);
}
const $i = (n) => !!(n?.options?.glow || n?.options?.elevation && n.options.elevation !== "e0"), jt = /* @__PURE__ */ new Map(), Ur = (n) => {
  try {
    n.attr("filter", null);
  } catch {
  }
}, j0 = (n, t) => ({
  name: n,
  types: ["text", "vect", "image", "line"],
  apply: (e) => {
    try {
      e.attr("filter", t);
    } catch {
    }
  },
  remove: Ur
}), fd = (n, t, e, o) => ({
  name: n,
  types: ["text", "vect", "image", "line"],
  apply: (i) => {
    try {
      const s = i.root?.()?.defs?.()?.node;
      if (!s) {
        i.attr("filter", o);
        return;
      }
      s.querySelector(`[id="${t}"]`) || s.appendChild(U0(s.ownerDocument, t, e)), i.attr("filter", `url(#${t})`);
    } catch {
      try {
        i.attr("filter", o);
      } catch {
      }
    }
  },
  remove: Ur
}), zi = "http://www.w3.org/2000/svg";
function U0(n, t, e) {
  const o = n.createElementNS(zi, "filter");
  o.setAttribute("id", t), o.setAttribute("x", "-25%"), o.setAttribute("y", "-25%"), o.setAttribute("width", "160%"), o.setAttribute("height", "170%"), o.setAttribute("color-interpolation-filters", "sRGB");
  const i = (r, a) => {
    const c = n.createElementNS(zi, r);
    for (const [l, d] of Object.entries(a)) c.setAttribute(l, String(d));
    return o.appendChild(c), c;
  };
  i("feGaussianBlur", { in: "SourceAlpha", stdDeviation: e.blur / 2, result: "b" }), i("feOffset", { in: "b", dx: e.dx, dy: e.dy, result: "o" }), i("feFlood", { "flood-color": "#000000", "flood-opacity": e.opacity, result: "c" }), i("feComposite", { in: "c", in2: "o", operator: "in", result: "s" });
  const s = i("feMerge", {});
  for (const r of ["s", "SourceGraphic"]) {
    const a = n.createElementNS(zi, "feMergeNode");
    a.setAttribute("in", r), s.appendChild(a);
  }
  return o;
}
jt.set("dropShadow", fd("dropShadow", "sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
jt.set("blur", j0("blur", "blur(2px)"));
jt.set("outline", {
  name: "outline",
  types: ["text", "vect"],
  apply: (n) => {
    try {
      const t = n.attr("stroke"), e = n.attr("stroke-width");
      n.data("original-stroke", t || "#333"), n.data("original-stroke-width", e || 2);
      const o = n.attr("fill"), i = typeof o == "string" && /^#[0-9a-fA-F]{3,6}$/.test(o) ? fi(o) : "#ffffff";
      n.stroke({ color: i, width: 3 }), n.type === "text" && n.attr("paint-order", "stroke");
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
jt.set("postItNote", fd("postItNote", "sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
jt.set("pencil", {
  name: "pencil",
  types: ["text", "vect", "image"],
  apply: (n) => {
    try {
      const e = n.root?.()?.defs?.();
      if (e && !e.findOne?.("#sb-pencil-filter")) {
        const o = e.element("filter").id("sb-pencil-filter");
        o.attr({
          x: "-10%",
          y: "-10%",
          width: "120%",
          height: "120%"
        }), o.node.innerHTML = '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="1" result="noise"/><feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="3" in="SourceGraphic" in2="noise"/>';
      }
      n.attr("filter", "url(#sb-pencil-filter)");
    } catch {
    }
  },
  remove: Ur
});
class pd {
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
    const o = jt.get(t);
    if (!o) {
      console.warn("FILTERS_DEBUG: Unknown filter:", t);
      return;
    }
    (e === "vect" || e === "both") && this.node.backgroundRect && (o.apply(this.node.backgroundRect), $i(this.node) && Ln(this.node)), (e === "text" || e === "both") && this.node.textElement && o.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), console.log(
      "FILTERS_DEBUG: Applied",
      t,
      "to",
      this.node.id,
      "target:",
      e
    );
  }
  /**
   * Remove a specific filter from the node.
   */
  remove(t) {
    const e = jt.get(t);
    e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), $i(this.node) && Ln(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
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
    const o = e === "text" ? this.node.textElement : this.node.backgroundRect;
    return Kb(o, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
  }
  /** Clear the animation from a node element without affecting filter effects. */
  removeAnimation(t) {
    const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
    Vh(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
  }
  /**
   * Toggle filter visibility (hide/show without removing).
   */
  toggleVisibility(t) {
    if (this.hidden = t, t)
      for (const e of this.activeFilters) {
        const o = jt.get(e);
        o && (this.node.backgroundRect && o.remove(this.node.backgroundRect), this.node.textElement && o.remove(this.node.textElement));
      }
    else
      for (const e of this.activeFilters) {
        const o = jt.get(e);
        o && (this.node.backgroundRect && o.apply(this.node.backgroundRect), this.node.textElement && o.apply(this.node.textElement));
      }
    this.node.backgroundRect && $i(this.node) && Ln(this.node);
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
function i_(n) {
  jt.set(n.name, n);
}
function s_() {
  return Array.from(jt.keys());
}
function md() {
  const n = {};
  for (const [t, e] of jt)
    n[t] = { types: e.types || ["text", "vect"] };
  return n;
}
class gd {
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
      this.isOpen = !1, console.log("MENU_DEBUG: Menu closed for", this.node.id);
    })) : this.isOpen = !1, console.log(
      "MENU_DEBUG: Menu opened for",
      this.node.id,
      "tabs:",
      t
    );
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
const Y0 = (n) => typeof n == "string" && /^\s*[Mm]/.test(n);
function Gs(n) {
  if (!Y0(n)) return !1;
  try {
    const t = ao(n);
    if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
    const e = Math.max(t.width, t.height, 1);
    return Math.abs(t.x) > e || Math.abs(t.y) > e;
  } catch {
    return !1;
  }
}
function oc(n) {
  if (!Gs(n)) return n;
  try {
    const t = ao(n);
    return vr(n, `T${-t.x},${-t.y}`) || n;
  } catch {
    return n;
  }
}
function ic(n) {
  return n && (Gs(n.vectorPath) && (n.vectorPath = oc(n.vectorPath)), Gs(n.shape) && (n.shape = oc(n.shape)), n);
}
const Bi = Object.freeze({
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
}), sc = Object.freeze({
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
function No() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
function W0(n, t) {
  for (const e of n) {
    let o;
    try {
      o = e.governs(t);
    } catch (i) {
      console.warn("DRAG_POLICY: governs() threw; treating the note as governed", i), o = !0;
    }
    if (o)
      return {
        policy: e,
        capabilities: o === !0 ? sc : { ...sc, ...o }
      };
  }
  return null;
}
function q0(n, t, e = 0) {
  let o = null;
  for (const i of t) {
    const s = i?.options;
    if (!s) continue;
    const r = s.width || 0, a = s.height || 0, c = (s.x || 0) + r / 2, l = (s.y || 0) + a / 2;
    let d = n.x - c, h = n.y - l;
    const u = s.rotate?.rotationAngle || 0;
    if (u) {
      const f = -u * Math.PI / 180, p = d * Math.cos(f) - h * Math.sin(f), m = d * Math.sin(f) + h * Math.cos(f);
      d = p, h = m;
    }
    Math.abs(d) > r / 2 + e || Math.abs(h) > a / 2 + e || (!o || X0(i, o)) && (o = i);
  }
  return o;
}
function X0(n, t) {
  const e = n.svgGroup?.node, o = t.svgGroup?.node;
  return !e || !o || typeof o.compareDocumentPosition != "function" ? !0 : (o.compareDocumentPosition(e) & 4) !== 0;
}
const He = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0"
}), V0 = Object.freeze({
  text: Object.freeze({
    shape: "rectangle",
    width: 270,
    height: 40,
    style: Object.freeze({
      opacity: 0,
      borderOpacity: 0,
      textOpacity: 1,
      backgroundColor: "#ffffff",
      foregroundColor: "#000000",
      fontSize: 20
    })
  }),
  sticky: Object.freeze({
    shape: "roundedrectangle",
    width: 160,
    height: 68,
    style: Object.freeze({
      borderOpacity: 0,
      borderWidth: 0,
      effect: "postItNote",
      backgroundColor: "#fdeea6",
      foregroundColor: "#1b1f1d"
    })
  })
}), rc = 0.3, Z0 = 0.5, K0 = /(?<=[/.\-_?&=#])(?=.)/u;
function ac(n, t, e) {
  if (!n) return { text: n, lines: [], scale: 1 };
  const o = Math.max(1, t), i = o / rc, s = (h) => {
    const u = [];
    let f = "";
    for (const p of h)
      f && e(f + p) > o ? (u.push(f), f = p) : f += p;
    return f && u.push(f), u;
  }, r = String(n).split(`
`).map((h) => {
    const u = [];
    for (const f of h.split(/\s+/).filter(Boolean)) {
      if (e(f) <= o / Z0) {
        u.push({ text: f, joined: !1 });
        continue;
      }
      const m = f.split(K0).filter(Boolean);
      (m.length > 1 ? m : [f]).forEach((y, b) => {
        (e(y) <= i ? [y] : s(y)).forEach(
          (A, w) => u.push({ text: A, joined: b > 0 || w > 0 })
        );
      });
    }
    return u;
  }), a = Math.max(
    0,
    ...r.flat().map((h) => e(h.text))
  ), c = Math.min(Math.max(o, a), i), l = Math.max(rc, Math.min(1, o / c)), d = [];
  for (const h of r) {
    if (!h.length) {
      d.push("");
      continue;
    }
    let u = "";
    for (const f of h) {
      const p = u ? f.joined ? u + f.text : `${u} ${f.text}` : f.text;
      u && e(p) > c ? (d.push(u), u = f.text) : u = p;
    }
    u && d.push(u);
  }
  return { text: d.join(`
`), lines: d, scale: l };
}
const yd = 1.3, Vo = (n, t, e) => typeof n == "number" && Number.isFinite(n) && n >= t && n <= e;
function Yr(n) {
  if (n === "bold") return "bold";
  const t = typeof n == "number" ? n : typeof n == "string" && /^\d{3}$/.test(n.trim()) ? Number(n) : NaN;
  return !on.includes(t) || t === 400 ? null : String(t);
}
function bd(n) {
  return Vo(n.lineHeight, vt.lineHeightMin, vt.lineHeightMax) ? n.lineHeight : yd;
}
function Fs(n) {
  return Vo(n.letterSpacing, vt.letterSpacingMin, vt.letterSpacingMax) ? n.letterSpacing : 0;
}
function cc(n, t) {
  if (!n) return n;
  switch (t) {
    case "uppercase":
      return n.toUpperCase();
    case "lowercase":
      return n.toLowerCase();
    case "capitalize":
      return n.replace(/(^|[\s\-‐-―([{"'“‘/])(\p{Ll})/gu, (e, o, i) => o + i.toUpperCase());
    default:
      return n;
  }
}
function J0(n, t, e) {
  const o = Yr(n.fontWeight);
  return `${n.fontStyle === "italic" ? "italic " : ""}${o ? `${o} ` : ""}${t}px ${e}`;
}
function lc(n, t) {
  if (!n) return;
  const e = Fs(t);
  n.attr({
    "font-weight": Yr(t.fontWeight),
    "font-style": t.fontStyle || null,
    "letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
  });
  const o = n.node, i = t.numeric === "tabular" ? "tabular-nums" : "";
  o?.style && (i || o.style.fontVariantNumeric) && (o.style.fontVariantNumeric = i, !i && typeof o.getAttribute == "function" && !o.getAttribute("style") && o.removeAttribute("style"));
  const s = bd(t), r = Number(n.dom?.leading ?? yd);
  typeof n.leading == "function" && Math.abs(r - s) > 1e-9 && n.leading(s);
}
const Q0 = ["section", "slot", "index", "manual"], tw = /^[A-Za-z0-9_-]{1,64}$/, ew = /^[a-z0-9-]{1,40}$/, nw = (n) => !!n && typeof n == "object" && !Array.isArray(n);
function wd(n, t) {
  if (n === null) return null;
  if (!nw(n)) return `${t} must be an object {section, slot, index?, manual?}, or null.`;
  const e = Object.keys(n).filter((o) => !Q0.includes(o));
  return e.length ? `${t} has an unknown field: ${e.join(", ")}.` : typeof n.section != "string" || !tw.test(n.section) ? `${t}.section must be 1 to 64 letters, digits, _ or -.` : typeof n.slot != "string" || !ew.test(n.slot) ? `${t}.slot must be 1 to 40 of a-z, 0-9 and -.` : n.index !== void 0 && !(Number.isInteger(n.index) && n.index >= 0 && n.index <= 999) ? `${t}.index must be a whole number from 0 to 999.` : n.manual !== void 0 && typeof n.manual != "boolean" ? `${t}.manual must be true or false.` : null;
}
const vd = (n) => n !== null && wd(n, "part") === null, ow = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|object|embed|handler|set|animate\w*|feImage)\b|\son[a-z]+\s*=|javascript\s*:|&#|<!ENTITY|<!DOCTYPE/i;
function xd(n) {
  return typeof n == "string" && !ow.test(n);
}
const iw = /^[a-z][a-z0-9-]{0,23}$/, sw = /^[A-Za-z0-9_-]{1,64}$/, rw = /^[a-z0-9-]{1,40}$/;
function _d(n) {
  const t = Uh();
  if (t) {
    n(t);
    return;
  }
  Lb().then(n, (e) => console.warn("[slatebox] could not load the artwork drawing", e));
}
function aw(n) {
  _d((t) => {
    n?.isRemoved || t.drawArtwork(n);
  });
}
function cw(n) {
  const t = n?.options || {}, e = t.svgContent;
  if (typeof e != "string" || !e) return null;
  if (t.artwork) {
    const o = Uh();
    return o ? o.artworkMarkup(e, String(n.id ?? t.id ?? "note"), t.artwork) : null;
  }
  return xd(e) ? e : null;
}
function Sd(n) {
  const t = n?.svgGroup?.node;
  if (!t || typeof t.setAttribute != "function") return;
  const e = n.options || {}, o = (r, a) => {
    a !== null ? t.setAttribute(r, a) : typeof t.hasAttribute == "function" && t.hasAttribute(r) && t.removeAttribute(r);
  };
  o("data-sb-role", Ho.includes(e.sbRole) ? e.sbRole : null);
  const i = e.sbPart, s = i && typeof i == "object" && sw.test(String(i.section)) && rw.test(String(i.slot));
  o("data-sb-section", s ? String(i.section) : null), o("data-sb-slot", s ? String(i.slot) : null), o("data-sb-index", s && Number.isInteger(i.index) ? String(i.index) : null), o("data-sb-accent", typeof e.sbAccent == "string" && iw.test(e.sbAccent) ? e.sbAccent : null);
}
function lw(n, t) {
  const e = t?.data || {}, o = n?.nodes?.one?.(e.id);
  if (o) {
    if (e.svgContent == null || e.artwork == null) {
      if (!o.options.artwork) return;
      o.nestedSvg?.remove?.(), o.nestedSvg = void 0, delete o.options.svgContent, delete o.options.artwork;
      return;
    }
    _d((i) => {
      o.isRemoved || i.applyArtworkData(o, e);
    });
  }
}
const hw = {
  fontWeight: (n) => typeof n == "number" && on.includes(n),
  fontStyle: (n) => Eh.includes(n),
  letterSpacing: (n) => Vo(n, vt.letterSpacingMin, vt.letterSpacingMax),
  lineHeight: (n) => Vo(n, vt.lineHeightMin, vt.lineHeightMax),
  textTransform: (n) => Rs.includes(n),
  numeric: (n) => Mh.includes(n)
};
function dw(n, t) {
  const e = t?.data || {}, o = n?.nodes?.one?.(e.id);
  if (o) {
    for (const [i, s] of Object.entries(hw)) {
      if (!(i in e)) continue;
      const r = e[i];
      r == null ? delete o.options[i] : s(r) && (o.options[i] = r);
    }
    o.applyTextStyle?.();
  }
}
const uw = {
  sbRole: (n) => typeof n == "string" && Ho.includes(n),
  sbPart: vd
};
function fw(n, t) {
  if (!(!n || !t || !("sbRole" in t || "sbPart" in t))) {
    for (const [e, o] of Object.entries(uw)) {
      if (!(e in t)) continue;
      const i = t[e];
      i == null ? delete n.options[e] : o(i) && (n.options[e] = i);
    }
    Sd(n);
  }
}
const Gi = /* @__PURE__ */ new Map(), pw = 4, mw = 56, gw = 900, wo = ["top", "right", "bottom", "left"], yw = {
  top: "Add connected note above",
  right: "Add connected note to the right",
  bottom: "Add connected note below",
  left: "Add connected note to the left"
};
function bw(n, t, e = 8) {
  const { x: o, y: i, width: s, height: r } = n, a = [o, o + s / 2, o + s], c = [i, i + r / 2, i + r];
  let l = o, d = i, h = e, u = e;
  for (const f of t) {
    const p = [f.x, f.x + f.width / 2, f.x + f.width], m = [f.y, f.y + f.height / 2, f.y + f.height];
    for (const g of a)
      for (const y of p) {
        const b = Math.abs(g - y);
        b < h && (h = b, l = o + (y - g));
      }
    for (const g of c)
      for (const y of m) {
        const b = Math.abs(g - y);
        b < u && (u = b, d = i + (y - g));
      }
  }
  return { x: l, y: d };
}
function hc(n) {
  return Yr(n);
}
function ww(n, t = 1.3) {
  const e = String(n ?? "").trim().toLowerCase();
  let o = typeof n == "number" ? n : parseFloat(e);
  return typeof n != "number" && e.endsWith("pt") && (o = o * 4 / 3), (Number.isFinite(o) && o > 0 ? o : 14) * t;
}
const vw = /* @__PURE__ */ new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
function xw(n, t, e, o = !1, i = 12, s = null) {
  const r = String(n || "rectangle").toLowerCase();
  return !o && s && s.w >= 2 * i && s.h >= 2 * i ? { cx: s.x + s.w - i - 2, cy: s.y + i + 2 } : !o && (vw.has(r) || !r) ? { cx: t - i - 4, cy: i + 4 } : !o && (r === "circle" || r === "ellipse") ? { cx: t * 0.85, cy: e * 0.15 } : { cx: t * 0.72, cy: e * 0.28 };
}
class gi {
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
    this.connectionHandles = {}, this.connectionHandlesVisible = !1, this._connHandleHideTimer = null, this._connHandlesPinned = !1, this.isDragging = !1, this.wasSelectedBeforeDrag = !1, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this._handlesHiddenForDrag = !1, this._groupDragSiblings = [], this._governed = null, this._governanceApplied = !1, this._glide = null, this._lastClickTime = 0, this._initFailed = !1, this._destroyed = !1, this._removed = !1, this.announcedByCreator = !1, this._svgViewboxTimeoutId = null, this._dragEndTimeoutId = null, this._previewViewboxTimeoutId = null, this._lineParas = null, this._textExtraHeight = null, this.id = t.id || this.generateId(), this.slate = e, console.log("NODE_DEBUG: Constructor called", { id: this.id, options: t }), this.options = {
      x: 50,
      y: 50,
      width: 100,
      height: 60,
      text: "Node",
      fontSize: He.fontSize,
      fontFamily: He.fontFamily,
      fontColor: He.fontColor,
      textOpacity: 1,
      textXAlign: "center",
      textYAlign: "middle",
      backgroundColor: He.backgroundColor,
      borderColor: He.borderColor,
      borderWidth: He.borderWidth,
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
    }, ic(this.options), this.ready = new Promise((o, i) => {
      this._resolveReady = o, this._rejectReady = i;
    }), console.log("NODE_DEBUG: Calling createAsync for", this.id), this.createAsync();
  }
  /** True once the note has been taken off its slate (deleted, or replaced by undo, redo or a load). */
  get isRemoved() {
    return this._removed;
  }
  generateId() {
    return "node_" + Math.random().toString(36).substr(2, 9);
  }
  async createAsync() {
    console.log("NODE_DEBUG: createAsync started for", this.id);
    try {
      const t = await this.slate.getViewportAsync();
      if (console.log("NODE_DEBUG: Got viewport for", this.id, t), this._removed) {
        this._resolveReady();
        return;
      }
      this.svgGroup = t.group(), this.svgGroup.attr("data-node-id", this.id), this.svgGroup.node.setAttribute("tabindex", "0"), this.svgGroup.node.setAttribute("role", "button"), this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "move"), this.wireConnectionHandleHover(), console.log("NODE_DEBUG: Created svgGroup for", this.id, this.svgGroup), this.finishCreate();
    } catch (t) {
      console.error("NODE_DEBUG: Error in createAsync for", this.id, t), this._initFailed = !0, this._rejectReady(t);
    }
  }
  finishCreate() {
    console.log("NODE_DEBUG: finishCreate started for", this.id), Sd(this);
    const t = !!this.options.svgContent;
    if (console.log("NODE_DEBUG: hasSvg =", t, "for", this.id), t && (this.options.backgroundColor = "none", this.options.borderWidth = 0, console.log("NODE_DEBUG: Updated options for SVG content", this.id)), console.log("NODE_DEBUG: About to call createBackground for", this.id), this.createBackground(), t ? console.log("NODE_DEBUG: Skipping createText (SVG content) for", this.id) : (console.log("NODE_DEBUG: About to call createText for", this.id), this.createText()), console.log(
      "NODE_DEBUG: About to position node",
      this.id,
      "at",
      this.options.x,
      this.options.y
    ), this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
      aw(this);
    else if (this.options.svgContent) {
      const i = this.options.width, s = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg = this.svgGroup.nested().size(i, s).move(r, a), xd(this.options.svgContent) && this.nestedSvg.svg(this.options.svgContent), this._svgViewboxTimeoutId = setTimeout(() => {
        if (this._destroyed || !this.nestedSvg) return;
        const c = this.nestedSvg.children()[0];
        if (c) {
          let l = c.bbox();
          console.log("NODE_DEBUG: Delayed bbox:", l, "Node size:", i, s), (l.width <= 0 || l.height <= 0) && (l = this.calculatePathBounds(this.options.svgContent, i, s), console.log("NODE_DEBUG: Calculated bounds:", l)), l.width > 0 && l.height > 0 ? (this.nestedSvg.viewbox(l.x, l.y, l.width, l.height), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"), console.log(
            `NODE_DEBUG: Set viewbox(${l.x}, ${l.y}, ${l.width}, ${l.height}) with preserveAspectRatio="none"`
          )) : (console.log("NODE_DEBUG: Invalid bounds, trying default viewbox approach"), this.nestedSvg.viewbox(0, 0, 24, 24), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"));
        }
      }, 10);
    }
    const e = { ...this.options.resizeRotate };
    this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new nh(this, e), this.connector = new oh(this, this.options.connector), this.relationships = new ih(this), this.images = new sh(this);
    const o = Pb();
    this.media = new o.MediaNote(this), this.editor = new Wh(this), this.links = new qh(this), this.filters = new pd(this), this.menu = new gd(this), this.options.image && this.images.set(
      this.options.image,
      this.options.imageOrigWidth,
      this.options.imageOrigHeight
    ), this.options.filters?.vect && this.filters.apply(this.options.filters.vect, "vect"), this.options.filters?.text && this.filters.apply(this.options.filters.text, "text"), this.options.animations?.vect && this.filters.applyAnimation(this.options.animations.vect, "vect"), this.options.animations?.text && this.filters.applyAnimation(this.options.animations.text, "text"), this.options.allowDrag && !this.options.isLocked && this.makeDraggable(), this.setupSelectionBehavior(), typeof this.options.customRender == "function" && this.options.customRender(this.svgGroup, this.options), t || this.centerTextInitial(), this.options.rotate?.rotationAngle && this.applyPositionAndRotation(), console.log("NODE_DEBUG: finishCreate continuing for", this.id), this.svgGroup.node.setAttribute("aria-label", this.options.text || "Unnamed node");
    try {
      this.slate.markersContainer?.front?.();
    } catch {
    }
    this.updateLinkIndicator(), this.options.media && (this.media ? this.media.render() : Db().then((i) => {
      this._destroyed || this.media || (this.media = new i.MediaNote(this), this.options.media && this.media.render());
    }).catch((i) => console.warn("NODE: the video note could not load", i))), this.applyGovernance(), this.slate.keepLinesUnderNotes?.(), this._resolveReady();
  }
  updateLinkIndicator() {
    try {
      this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
      const t = this.options.link;
      if (!t?.show || !t.data) return;
      const e = this.options.width || 0, o = this.options.height || 0, i = 12, { cx: s, cy: r } = xw(
        String(
          this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle"
        ),
        e,
        o,
        !!this.nestedSvg,
        i,
        typeof this.isCustomShape == "function" && this.isCustomShape() ? this.textArea() : null
      ), a = this.slate?.options?.events ?? {}, c = (m) => {
        try {
          const g = typeof m == "function" ? m({ ...t }) : null;
          return typeof g == "string" ? g.trim() : "";
        } catch {
          return "";
        }
      }, l = this.svgGroup.group();
      l.node.setAttribute("class", "node-link-badge"), l.node.setAttribute("style", "cursor:pointer"), l.node.setAttribute("role", "link"), l.node.setAttribute("tabindex", "0"), l.node.setAttribute("aria-label", c(a.linkLabel) || "Open link");
      let d = i;
      try {
        d = Math.max(i, Number(a.linkHitRadius?.()) || i);
      } catch {
        d = i;
      }
      d > i && l.circle(d * 2).move(s - d, r - d).fill("transparent").attr({ "pointer-events": "all", class: "node-link-badge-hit" }), l.circle(i * 2).move(s - i, r - i).fill("#2d6cdf").stroke({ color: "#fff", width: 1.5 });
      const u = document.createElementNS("http://www.w3.org/2000/svg", "text");
      u.setAttribute("x", String(s)), u.setAttribute("y", String(r)), u.setAttribute("text-anchor", "middle"), u.setAttribute("dominant-baseline", "central"), u.setAttribute("font-family", "sans-serif"), u.setAttribute("font-size", "15"), u.setAttribute("font-weight", "bold"), u.setAttribute("fill", "#fff"), u.setAttribute("pointer-events", "none"), u.textContent = c(a.linkGlyph).slice(0, 2) || "↗", l.node.appendChild(u);
      let f = 0;
      const p = (m) => {
        m.stopPropagation(), m.preventDefault?.();
        const g = typeof performance < "u" ? performance.now() : Date.now();
        g - f < 350 || (f = g, this.links?.navigate(m));
      };
      l.on("pointerdown", (m) => {
        m.stopPropagation();
      }), l.on("pointerup", p), l.on("click", p), l.on("keydown", (m) => {
        (m.key === "Enter" || m.key === " ") && p(m);
      }), this._linkBadge = l;
    } catch {
    }
  }
  createBackground() {
    console.log(
      "NODE_DEBUG: createBackground called for",
      this.id,
      "shape:",
      this.options.shape
    );
    const {
      width: t,
      height: e,
      backgroundColor: o,
      borderColor: i,
      borderWidth: s,
      borderStyle: r,
      borderOpacity: a,
      shape: c,
      vectorPath: l,
      opacity: d
    } = this.options, h = { color: i, width: s }, u = this.borderDashArray();
    u !== "none" && (h.dasharray = u), a !== void 0 && (h.opacity = a);
    const f = In(c, l);
    if (f) {
      const p = this.svgGroup.nested().size(t, e);
      String(l || c || "").toLowerCase() !== "circle" && p.node.setAttribute("preserveAspectRatio", "none");
      const g = Rn(f, t, e), y = p.path(g ? g.path : f.path).fill(o).stroke(h);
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
      d !== void 0 && y.opacity(d), this.backgroundRect = p, this.contentPath = y;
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
          this.backgroundRect = this.svgGroup.circle(p * 2).fill(o).stroke(h);
          break;
        }
        case "ellipse":
          this.backgroundRect = this.svgGroup.ellipse(t, e).fill(o).stroke(h);
          break;
        default:
          this.backgroundRect = this.svgGroup.rect(t, e).fill(o).stroke(h).radius(4);
          break;
      }
      d !== void 0 && this.backgroundRect.opacity(d);
    }
    o && String(o).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, o), ud(this), console.log(
      "NODE_DEBUG: createBackground completed for",
      this.id,
      "backgroundRect:",
      this.backgroundRect
    );
  }
  /**
   * Change the node's shape at runtime (U5). `shape` may be a named shape or a
   * raw SVG path string. Removes the old shape element, re-renders the new one
   * behind the text/content, and re-binds selection so resize/rotate follow the
   * new shape. No-op for SVG-content nodes.
   */
  setShape(t, e) {
    if (!this.svgGroup || this.nestedSvg) return;
    const o = !!this.resizeRotate && this.resizeRotate.isEnabled();
    try {
      o && this.resizeRotate.disable();
    } catch {
    }
    try {
      Xb(this.backgroundRect);
    } catch {
    }
    this.backgroundRect = void 0, this.contentPath = void 0;
    try {
      this.resizeTarget?.remove?.();
    } catch {
    }
    this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, ic(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground();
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
      o && this.slate?.updateSelectionResizeRotate?.();
    } catch {
    }
  }
  createText() {
    console.log("NODE_DEBUG: createText called for", this.id);
    const { text: t, fontSize: e, fontFamily: o, fontColor: i, fontStyle: s, textOpacity: r } = this.options;
    this.textElement = this.svgGroup.text(this.wrapTextToWidth(t)).font({
      family: o,
      size: e,
      fill: i,
      opacity: r
    }), this.textElement.attr({
      "text-anchor": "middle",
      "dominant-baseline": "central",
      "font-style": s || null,
      "font-weight": hc(this.options.fontWeight)
    }), lc(this.textElement, this.options), this.textElement.on("rebuild", () => this.applyLineStyles()), this.applyLineStyles(), console.log(
      "NODE_DEBUG: createText completed for",
      this.id,
      "textElement:",
      this.textElement
    ), this.centerText(), this.fitHeightToText();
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
    const { fontSize: t, fontFamily: e, fontColor: o, fontStyle: i, textOpacity: s } = this.options;
    this.textElement.font({
      family: e,
      size: t,
      fill: o,
      opacity: s
    }), this.textElement.attr("font-style", i || null), this.textElement.attr("font-weight", hc(this.options.fontWeight)), lc(this.textElement, this.options), this.options.text && this.renderWrappedText(this.options.text), this.centerText();
  }
  /**
   * "Snap to neighbors" (Miro smart-align): nudge (x, y) so one of this node's
   * edges or center lines up with a nearby node's matching edge/center. Gated by
   * the caller on viewPort.snapToObjects.
   */
  snapToNeighbors(t, e) {
    const o = {
      x: t,
      y: e,
      width: this.options.width || 0,
      height: this.options.height || 0
    }, i = this.slate.nodes.allNodes.filter((s) => s !== this).map((s) => ({
      x: s.options.x || 0,
      y: s.options.y || 0,
      width: s.options.width || 0,
      height: s.options.height || 0
    }));
    return bw(o, i);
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
      let i = this.options.textBox;
      if (i === void 0) {
        const r = String(this.options.vectorPath || this.options.shape || "");
        Gi.has(r) || Gi.set(r, Kh(r, this.options.fillRule || "nonzero")), i = Gi.get(r);
      }
      const s = i && [i.x, i.y, i.w, i.h].every((r) => typeof r == "number" && Number.isFinite(r)) ? i : { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
      return this.insetArea({ x: s.x * t, y: s.y * e, w: s.w * t, h: s.h * e, custom: !0 });
    }
    const o = this.shapeTextInset();
    return this.insetArea({ x: t * (1 - o) / 2, y: e * (1 - o) / 2, w: t * o, h: e * o, custom: !1 });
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
    const e = this.textInsetSides(), o = 1 - e.left - e.right, i = 1 - e.top - e.bottom;
    return { ...t, x: t.x + t.w * e.left, y: t.y + t.h * e.top, w: t.w * o, h: t.h * i };
  }
  /** The note's text inset (options.textInset), each side clamped to 0-0.45. */
  textInsetSides() {
    const t = this.options.textInset || {}, e = (o) => {
      const i = Number(o);
      return Number.isFinite(i) ? Math.min(0.45, Math.max(0, i)) : 0;
    };
    return { left: e(t.left), right: e(t.right), top: e(t.top), bottom: e(t.bottom) };
  }
  shapeTextInset() {
    const t = String(this.options.shape || "rectangle").toLowerCase();
    return t.includes("diamond") ? 0.6 : t.includes("triangle") ? 0.55 : t.includes("star") ? 0.5 : t.includes("ellipse") || t.includes("circle") ? 0.82 : 1;
  }
  /** The note's paragraph styles (options.textLines), or null when it has none that style anything. */
  lineStylesOf() {
    const t = this.options.textLines;
    return Array.isArray(t) && t.some((e) => e && typeof e == "object") ? t : null;
  }
  /** Draw the words wrapped to the note, then style each paragraph's lines (textLines). */
  renderWrappedText(t) {
    this.textElement && (this.textElement.text(this.wrapTextToWidth(t)), this.applyLineStyles());
  }
  /**
   * Give each drawn line its paragraph's size, colour and weight (textLines), and space
   * the lines by their own sizes (1.3 x the size when both are the same, SVG.js's
   * leading). Each line is placed by the baseline the text uses for its alignment, so the
   * step from one line to the next is measured where that baseline sits: top-aligned
   * text hangs each line from its top (the step is the line above's height and a gap),
   * bottom-aligned text sits on the alphabetic baseline (the line above's descent and
   * this line's ascent), centred text is placed by each line's middle (half of each).
   */
  applyLineStyles() {
    this._textExtraHeight = null;
    const t = this.lineStylesOf(), e = this._lineParas;
    if (!this.textElement || !t || !e) return;
    const o = Array.from(this.textElement.node.querySelectorAll?.("tspan") ?? []);
    if (o.length !== e.length) return;
    const i = Number(this.options.fontSize) || 14, s = e.map((l) => Number(t[l]?.fontSize) || i), r = this.options.textYAlign, a = (l, d) => r === "top" ? 1.2 * l + 0.1 * d : r === "bottom" ? 0.35 * l + 0.95 * d : 0.65 * l + 0.65 * d;
    let c = 0;
    o.forEach((l, d) => {
      const h = t[e[d]];
      if (h?.fontSize && l.setAttribute("font-size", String(h.fontSize)), h?.color && l.setAttribute("fill", h.color), h?.weight && l.setAttribute("font-weight", h.weight), d > 0) {
        const u = a(s[d - 1], s[d]);
        l.setAttribute("dy", String(Math.round(u * 100) / 100)), c += u;
      }
    }), this._textExtraHeight = c;
  }
  wrapTextToWidth(t) {
    if (this._textFitScale = 1, !t) return t;
    const e = Math.max(24, this.textArea().w - 14), o = this.options.fontSize || 14, i = this.options.fontFamily || "sans-serif";
    let s = null;
    try {
      s = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), s && (s.font = J0(this.options, o, i));
    } catch {
      s = null;
    }
    const r = Fs(this.options) * o, a = this.lineStylesOf();
    if (a) {
      const d = [], h = [];
      let u = 1;
      return String(cc(t, this.options.textTransform)).split(`
`).forEach((f, p) => {
        const m = a[p], g = Number(m?.fontSize) || Number(o) || 14, y = (m?.weight ?? this.options.fontWeight) === "bold";
        s && (s.font = `${y ? "bold " : ""}${g}px ${i}`);
        const b = Fs(this.options) * g, _ = (w) => (s ? s.measureText(w).width : w.length * g * 0.55) + b * Array.from(w).length, A = f.trim() ? ac(f, e, _) : { lines: [""], scale: 1 };
        u = Math.min(u, A.scale);
        for (const w of A.lines)
          d.push(w), h.push(p);
      }), this._textFitScale = u, this._lineParas = h, d.join(`
`);
    }
    this._lineParas = null;
    const c = (d) => (s ? s.measureText(d).width : d.length * o * 0.55) + r * Array.from(d).length;
    t = cc(t, this.options.textTransform);
    const l = ac(t, e, c);
    return this._textFitScale = l.scale, l.text;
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
    const e = Math.min(1, Math.max(0.3, Number(this._textFitScale) || 1)), o = Math.ceil(t * e) + 14;
    o > (this.options.height || 0) + 1 && this.setSize(this.options.width || 100, o);
  }
  /** Position the text element within the background shape based on alignment settings. */
  centerText() {
    if (!this.textElement) return;
    xr(this.options);
    const { width: t, height: e, textXAlign: o, textYAlign: i, textOffset: s } = this.options, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0, c = this.placeArea(), l = r + c.x, d = a + c.y, h = c.w, u = c.h;
    let f = l + h / 2 + (s?.x || 0), p = d + u / 2 + (s?.y || 0);
    switch (o) {
      case "left":
        f = l + 5 + (s?.x || 0), this.textElement.attr("text-anchor", "start");
        break;
      case "right":
        f = l + h - 5 + (s?.x || 0), this.textElement.attr("text-anchor", "end");
        break;
      default:
        this.textElement.attr("text-anchor", "middle");
        break;
    }
    switch (i) {
      case "top":
        p = d + 5 + (s?.y || 0), this.textElement.attr("dominant-baseline", "hanging");
        break;
      case "bottom":
        p = d + u - 5 + (s?.y || 0), this.textElement.attr("dominant-baseline", "auto");
        break;
      default:
        this.textElement.attr("dominant-baseline", "central");
        break;
    }
    const m = this.textElement.node.querySelectorAll?.("tspan")?.length || 1;
    if (m > 1 && i !== "top") {
      const g = this._textExtraHeight ?? (m - 1) * ww(this.options.fontSize, bd(this.options));
      p -= i === "bottom" ? g : g / 2;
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
    const o = this.textArea(), i = o.w - 12, s = o.h - 10;
    if (i <= 0 || s <= 0) return;
    let r = Math.min(i / e.width, s / e.height);
    if (r >= 0.999) return;
    r = Math.max(r, 0.3);
    const { textXAlign: a, textYAlign: c } = this.options, l = a === "left" ? e.x : a === "right" ? e.x + e.width : e.x + e.width / 2, d = c === "top" ? e.y : c === "bottom" ? e.y + e.height : e.y + e.height / 2;
    try {
      t.attr(
        "transform",
        `translate(${l} ${d}) scale(${r.toFixed(
          4
        )}) translate(${-l} ${-d})`
      );
    } catch {
    }
  }
  makeDraggable() {
    this.svgGroup.draggable(), this.svgGroup.on("beforedrag.node", (t) => {
      const e = this.slate, o = !!e.movesWhileViewOnly?.(this), i = !!e.isReadOnly?.() && !o, s = i ? null : this.slate.governanceOf?.(this);
      if (!(!i && !s && e.capabilitiesOf?.(this)?.canMove !== !1) && (i || !s?.capabilities.canMove || e.options?.enabled === !1 || e.isCommentOnly?.() && !o)) {
        t.preventDefault?.();
        const r = t.detail?.event;
        r?.type === "mousedown" && !this.editor?.isInlineEditing?.() && r.preventDefault?.();
      }
    }), this.svgGroup.on("dragstart.node", (t) => {
      console.log("DRAG_DEBUG: Drag started on", this.id), this.toFront(!1);
      const e = this.slate.getSelectedNodes().includes(this), o = t.detail?.event || t, i = o?.ctrlKey || o?.metaKey || o?.shiftKey;
      e ? console.log(
        "SELECTION_DEBUG: Drag started on already selected node",
        this.id
      ) : (console.log(
        "SELECTION_DEBUG: Drag started on unselected node",
        this.id,
        "- selecting it, addToSelection:",
        i
      ), this.slate.selectNodes([this], i)), this.isDragging = !0, this.wasSelectedBeforeDrag = !0, this._handlesHiddenForDrag = !1;
      const s = this.svgGroup.transform();
      this.preDragTransform = {
        translateX: s.translateX || 0,
        translateY: s.translateY || 0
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
      console.log("DRAG_DEBUG: Stored pre-drag transform:", this.preDragTransform, "position:", this.preDragPosition), this.hideNodeCog();
    }), this.svgGroup.on("dragend.node", (t) => {
      if (console.log("DRAG_DEBUG: Drag ended on", this.id), this._governed) {
        const h = this._governed, u = this.pointerFromDragEvent(t), f = u ? this.slate.clientToWorld(u) : h.last?.point ?? h.startWorld, p = {
          clientX: u?.x ?? h.last?.gesture.clientX ?? h.startClient.x,
          clientY: u?.y ?? h.last?.gesture.clientY ?? h.startClient.y,
          pointerType: h.pointerType
        };
        this.finishGovernedDrag(h, { point: f, gesture: p });
        return;
      }
      const e = this.pointerFromDragEvent(t);
      if (e && this._dragStartPointer && this.preDragPosition) {
        const h = this.slate.getZoom?.() || 1, u = (e.x - this._dragStartPointer.x) / h, f = (e.y - this._dragStartPointer.y) / h;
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
      const o = this._groupDragSiblings;
      if (this._groupDragSiblings = [], !o.length && this.preDragPosition && e) {
        const h = { ...this.preDragPosition }, f = Math.abs((this.options.x ?? 0) - h.x) > 0.5 || Math.abs((this.options.y ?? 0) - h.y) > 0.5 ? this.slate.offerFreeDrop?.(this, this.slate.clientToWorld(e), h) : null;
        if (f) {
          this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, f === "refused" && this.position(h.x, h.y, () => this.reframeAfterGlide(), void 0, No() ? 0 : 180), this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      if (o.length && this.preDragPosition && e) {
        const h = { ...this.preDragPosition }, u = Math.abs((this.options.x ?? 0) - h.x) > 0.5 || Math.abs((this.options.y ?? 0) - h.y) > 0.5, f = [h, ...o.map((m) => ({ x: m.x, y: m.y }))], p = u ? this.slate.offerFreeGroupDrop?.([this, ...o.map((m) => m.node)], this.slate.clientToWorld(e), f) : null;
        if (p) {
          if (this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, p === "refused") {
            const m = No() ? 0 : 180;
            this.position(h.x, h.y, () => this.reframeAfterGlide(), void 0, m);
            for (const g of o) g.node.isOnSlate() && g.node.position(g.x, g.y, void 0, void 0, m);
          }
          this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      const i = this.preDragPosition, s = 0.5, r = this.options.x ?? 0, a = this.options.y ?? 0, c = !i || Math.abs(r - i.x) > s || Math.abs(a - i.y) > s, l = o.some(
        (h) => Math.abs((h.node.options.x ?? 0) - h.x) > s || Math.abs((h.node.options.y ?? 0) - h.y) > s
      ), d = c || l;
      this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this.applyPositionAndRotation(), d && this.slate.broadcast?.("onNodesMove", {
        nodeOptions: [
          ct(this.options),
          ...o.map((h) => ct(h.node.options))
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
        const o = this.slate.getZoom?.() || 1, i = (e.x - this._dragStartPointer.x) / o, s = (e.y - this._dragStartPointer.y) / o;
        this.options.x = this.preDragPosition.x + i, this.options.y = this.preDragPosition.y + s;
        let r = i, a = s;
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
        const o = this.slate.getSelectedNodes();
        if ((o.length !== e.length || o.some((r, a) => r !== e[a])) && !o.includes(this)) {
          this.slate.notifyNodeChanged(this);
          return;
        }
        this.slate.getSelectedNodes().includes(this) ? (console.log(
          "SELECTION_DEBUG: Drag ended on selected node",
          this.id,
          "- re-enabling resize/rotate"
        ), this.slate.updateSelectionResizeRotate()) : (console.log(
          "SELECTION_DEBUG: Drag ended on unselected node",
          this.id,
          "- selecting it"
        ), this.slate.selectNodes([this], !1)), this.slate.notifyNodeChanged(this), this._connHandlesPinned && this.showConnectionHandles();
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
    const o = e.capabilities;
    t.setAttribute(
      "data-governed",
      o.canSelect ? o.canMove ? "movable" : "fixed" : "decoration"
    ), o.canConnect ? t.removeAttribute("data-no-connect") : t.setAttribute("data-no-connect", "1"), o.canSelect ? (t.removeAttribute("aria-hidden"), t.setAttribute("tabindex", "0"), t.setAttribute("role", "button")) : (t.setAttribute("aria-hidden", "true"), t.removeAttribute("tabindex"), t.removeAttribute("role")), t.style && (t.style.cursor = o.canSelect ? o.canMove ? o.cursor ?? "grab" : "default" : "", t.style.pointerEvents = o.canSelect ? "" : "none"), o.canConnect || this.hideConnectionHandles();
  }
  /** The press that may become a governed drag. Nothing is asked of the policy yet. */
  beginGovernedDrag(t, e) {
    const o = e?.detail?.event ?? e, i = this.pointerFromDragEvent(e) ?? { x: 0, y: 0 }, s = typeof o?.type == "string" && o.type.indexOf("touch") === 0 ? "touch" : "mouse", r = (f) => this.cancelGovernedDrag(f), a = (f) => {
      f.key === "Escape" && this._governed?.started && (f.preventDefault(), f.stopPropagation(), r("escape"));
    }, c = () => r("pointercancel"), l = () => r("touchcancel"), d = () => r("blur"), h = (f) => {
      this._governed && this.moveGovernedDrag(this._governed, f);
    }, u = s === "touch" ? "touchmove" : "mousemove";
    window.addEventListener(u, h, !0), window.addEventListener("keydown", a, !0), window.addEventListener("blur", d), s === "touch" ? window.addEventListener("touchcancel", l, !0) : window.addEventListener("pointercancel", c, !0), this._governed = {
      policy: t,
      origin: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
      grabbed: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
      startClient: i,
      startWorld: this.slate.clientToWorld(i),
      pointerType: s,
      started: !1,
      refused: !1,
      frame: 0,
      pan: 0,
      last: null,
      stopListening: () => {
        window.removeEventListener(u, h, !0), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", d), window.removeEventListener("touchcancel", l, !0), window.removeEventListener("pointercancel", c, !0);
      }
    }, this.slate._governedDragNode = this;
  }
  moveGovernedDrag(t, e) {
    const o = this.pointerFromDragEvent(e);
    if (!o || t.refused) return;
    const i = { clientX: o.x, clientY: o.y, pointerType: t.pointerType };
    if (!t.started) {
      if (Math.hypot(o.x - t.startClient.x, o.y - t.startClient.y) < pw) return;
      let r = !0;
      try {
        r = t.policy.onStart?.(this, t.startWorld, i) !== !1;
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
    this.followGovernedPointer(t, i), this.panWhileHeldNearEdge(t);
  }
  /** Put the held note under the pointer and let the policy know where it is. */
  followGovernedPointer(t, e) {
    const o = this.slate.clientToWorld({ x: e.clientX, y: e.clientY });
    this.options.x = t.grabbed.x + (o.x - t.startWorld.x), this.options.y = t.grabbed.y + (o.y - t.startWorld.y), this.applyPositionAndRotation();
    try {
      this.slate.markersContainer?.front?.();
    } catch {
    }
    t.last = { point: o, gesture: e }, !t.frame && typeof t.policy.onMove == "function" && (t.frame = requestAnimationFrame(() => {
      if (t.frame = 0, !(this._governed !== t || !t.last))
        try {
          t.policy.onMove(this, t.last.point, t.last.gesture);
        } catch (i) {
          console.warn("DRAG_POLICY: onMove threw", i);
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
    const o = this.slate.element?.getBoundingClientRect?.();
    if (!o || typeof window > "u") return { x: 0, y: 0 };
    const i = Math.max(o.left, 0), s = Math.max(o.top, 0), r = Math.min(o.right, window.innerWidth || o.right), a = Math.min(o.bottom, window.innerHeight || o.bottom), c = Math.min(mw, (r - i) / 4, (a - s) / 4);
    if (!(c > 0)) return { x: 0, y: 0 };
    const l = (u) => {
      if (u >= c) return 0;
      const f = Math.min(1, (c - u) / c);
      return f * f * gw;
    }, d = e.clientX - t.startClient.x, h = e.clientY - t.startClient.y;
    return {
      x: (d > 0 ? l(r - e.clientX) : 0) - (d < 0 ? l(e.clientX - i) : 0),
      y: (h > 0 ? l(a - e.clientY) : 0) - (h < 0 ? l(e.clientY - s) : 0)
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
    let o = performance.now();
    const i = () => {
      if (t.pan = 0, this._governed !== t || !t.started || !t.last || this._destroyed) return;
      const s = performance.now(), r = Math.min(64, s - o) / 1e3;
      o = s;
      const a = this.edgePanVelocity(t, t.last.gesture);
      if (!a.x && !a.y) return;
      const c = this.slate.getZoom?.() || 1;
      this.slate.panBy({ x: a.x * r / c, y: a.y * r / c }), this.followGovernedPointer(t, t.last.gesture), t.pan = requestAnimationFrame(i);
    };
    t.pan = requestAnimationFrame(i);
  }
  /**
   * End a governed drag. With `release` the policy rules on the drop; without it
   * the drag was cancelled, which is a refusal. Either way nothing is broadcast:
   * the host persists what it accepted.
   */
  finishGovernedDrag(t, e, o = "host") {
    this._governed = null, this.slate._governedDragNode === this && (this.slate._governedDragNode = null), t.stopListening(), t.frame && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.frame), t.frame = 0, t.pan && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.pan), t.pan = 0, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null;
    let i = !1;
    const s = () => {
      i || this._destroyed || (i = !0, this.isOnSlate() && (this.svgGroup?.node?.style && this._governanceApplied && (this.svgGroup.node.style.cursor = this.slate?.governanceOf?.(this)?.capabilities.cursor ?? "grab"), this.settleAfterDrag(!0)));
    }, r = No();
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
          t.policy.onCancel?.(this, o);
        } catch (c) {
          console.warn("DRAG_POLICY: onCancel threw", c);
        }
      !this._destroyed && this.slate.nodes?.one?.(this.id) === this && (a.accept ? a.settle ? this.position(a.settle.x, a.settle.y, s, void 0, r ? 0 : 160) : s() : this.position(t.origin.x, t.origin.y, s, void 0, r ? 0 : 180), setTimeout(s, 400));
    } else
      s();
  }
  /**
   * Abandon the governed drag in progress on this note, as a refusal: the note
   * glides back to where it started and the policy's onCancel runs.
   */
  cancelGovernedDrag(t = "host") {
    const e = this._governed;
    if (!e) return !1;
    try {
      ft(window, "mousemove.drag"), ft(window, "touchmove.drag"), ft(window, "mouseup.drag"), ft(window, "touchend.drag"), this.svgGroup.remember?.("_draggable")?.init(!0);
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
    const o = e.touches?.[0] ?? e.changedTouches?.[0] ?? e;
    return typeof o.clientX == "number" && typeof o.clientY == "number" ? { x: o.clientX, y: o.clientY } : null;
  }
  position(t, e, o, i, s) {
    console.log(
      "NODE_DEBUG: position called for",
      this.id,
      "x:",
      t,
      "y:",
      e,
      "duration:",
      s
    );
    const r = this.options.x ?? t, a = this.options.y ?? e;
    if (this.options.x = t, this.options.y = e, !!s && s > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && (r !== t || a !== e)) {
      const l = { x: t, y: e, cancelled: !1 };
      this._glide = l;
      const d = performance.now(), h = () => {
        if (this._destroyed || !this.svgGroup || l.cancelled) return;
        const u = Math.min(1, (performance.now() - d) / s), f = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        this.options.x = r + (t - r) * f, this.options.y = a + (e - a) * f, this.applyPositionAndRotation(), u < 1 ? (this.isSelected() && this.resizeRotate?.syncOverlay?.(), requestAnimationFrame(h)) : (this.options.x = t, this.options.y = e, this.applyPositionAndRotation(), this._glide === l && (this._glide = null), o && o(), this.refreshSelectionDecorations());
      };
      requestAnimationFrame(h);
    } else
      this.applyPositionAndRotation(), o && o(), this.refreshSelectionDecorations();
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
    const o = this.options.width || 100, i = this.options.height || 100, s = 11;
    let r = o - 2, a = 2;
    const c = String(
      this.options.vectorPath || this.options.shape || "rectangle"
    ).toLowerCase();
    this.nestedSvg ? (r = o * 0.72, a = i * 0.28) : c === "circle" || c === "ellipse" ? (r = o * 0.85, a = i * 0.15) : this.contentPath && c !== "rectangle" && c !== "roundedrectangle" && (r = o * 0.72, a = i * 0.28);
    const l = e === "resolved" ? "#2e7d32" : e === "empty" ? "#6b7280" : "#e5484d", d = this.svgGroup.group().addClass("comment-badge");
    d.circle(s * 2).center(r, a).fill(l).stroke({
      color: "#ffffff",
      width: 1.5
    });
    const h = t > 99 ? "99+" : String(t);
    d.text(h).font({
      size: 12,
      anchor: "middle",
      family: "sans-serif",
      weight: "bold"
    }).fill("#ffffff").center(r, a).attr("dy", "0.05em"), d.attr("pointer-events", "none"), this._commentBadge = d, this._commentBadgeState = { count: t, kind: e };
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
    this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.hideNodeCog(), this._removed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this.svgGroup?.remove(), ec(this);
  }
  /**
   * Destroy the node completely, cleaning up all timers, event handlers,
   * and owned sub-modules. Pattern matches PanZoom.ts.
   */
  destroy() {
    this._destroyed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate && this.resizeRotate.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), ec(this), this.isDragging = !1;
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
      const o = this.options.text !== t;
      this.options.text = t, o && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
      return;
    }
    if (!this.textElement) return;
    const e = this.options.text !== t;
    this.options.text = t, this.renderWrappedText(t), this.centerText(), this.fitHeightToText(), this.svgGroup.node.setAttribute("aria-label", t || "Unnamed node"), e && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
  }
  /**
   * Redraw a size-aware outline (a rounded rectangle) at `width` x `height` in
   * the node's pixel space, so its corners keep their radius instead of
   * stretching with the box. A no-op for every other shape.
   */
  redrawSizedOutline(t, e) {
    const o = this.contentPath;
    if (!o || this.nestedSvg) return;
    const i = Rn(
      In(this.options.shape, this.options.vectorPath),
      t,
      e
    );
    if (i)
      try {
        o.plot(i.path), this.backgroundRect?.viewbox?.(i.viewBox), delete o.node.__outlineSamples, delete o.node.__outlineLen;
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
      const i = Math.min(t, e);
      t = i, e = i;
    }
    if (this.options.width = t, this.options.height = e, this.backgroundRect instanceof ro)
      this.backgroundRect.size(t, e);
    else if (this.backgroundRect instanceof si) {
      const i = Math.min(t, e);
      this.backgroundRect.size(i, i), this.options.width = i, this.options.height = i;
    } else if (this.backgroundRect instanceof io)
      this.backgroundRect.size(t, e);
    else {
      try {
        this.backgroundRect.size?.(t, e);
      } catch (i) {
        console.warn("NODE_DEBUG: Failed to resize custom shape backgroundRect:", i);
      }
      this.redrawSizedOutline(t, e);
    }
    if (this.nestedSvg) {
      const i = this.backgroundRect.x?.() ?? 0, s = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg.size(t, e).move(i, s);
    }
    if (B0(this), this.resizeTarget)
      try {
        this.resizeTarget.size(t, e);
      } catch {
      }
    this.textElement && this.options.text && this.renderWrappedText(this.options.text), this.centerText(), this._linkBadge && this.updateLinkIndicator(), this.media?.update();
    const o = this._commentBadgeState;
    o && this.setCommentBadge(o.count, o.kind);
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
    if (this.options.fillGradient && rd(this, t) || !t?.fill || !e) return;
    const o = String(e).split("-").filter(Boolean);
    if (o.length >= 2)
      try {
        const i = this.svgGroup.gradient("linear", (s) => {
          s.stop(0, o[0]), s.stop(1, o[o.length - 1]);
        });
        t.fill(i);
        return;
      } catch {
      }
    t.fill(o[0] || e);
  }
  setColors(t, e) {
    const o = this.contentPath ?? this.backgroundRect;
    if (t) {
      this.options.backgroundColor = t, this.applyShapeFill(o, t);
      const i = String(this.options.fontColor || "").toLowerCase(), s = [
        "",
        "#fff",
        "#ffffff",
        "#000",
        "#000000",
        "white",
        "black"
      ].includes(i), r = this.options.fontColor || "#000000", a = String(z0(this.options) ?? t);
      if (s && this.textElement && a.startsWith("#") && Er(r, a) < 3) {
        const c = fi(a);
        this.options.fontColor = c;
        try {
          this.textElement.font({ fill: c });
        } catch {
        }
      }
    }
    e && (this.options.borderColor = e, o.stroke({ color: e })), (t || e) && this.slate.broadcast?.("onNodeColorChanged", {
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
    const { borderColor: e, borderWidth: o, borderOpacity: i } = this.options, s = { dasharray: this.borderDashArray() };
    e && (s.color = e), o !== void 0 && (s.width = o), i !== void 0 && (s.opacity = i), t.stroke(s);
  }
  /**
   * SVG stroke-dasharray for the current borderStyle, scaled by border width.
   * Accepts the app's symbols ('-', '.', '--.') and words ('dashed', 'dotted').
   * Returns "none" for solid. Shared by createBackground (load path) and
   * applyBorder (edit path) so border style survives a reload.
   */
  borderDashArray() {
    const { borderStyle: t, borderWidth: e } = this.options, o = e || 1, i = {
      "-": [3, 1],
      dashed: [3, 1],
      ".": [1, 1],
      dotted: [1, 1],
      "--.": [8, 3, 1, 3],
      combo: [8, 3, 1, 3]
    };
    return t && i[t] ? i[t].map((s) => s * o).join(",") : "none";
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
    console.log(
      "NODE_DEBUG: enableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    ), this.slate.enableNodeResizeRotate(this);
  }
  /** Disable resize and rotate handles. Delegates to the Slate. */
  disableResizeRotate() {
    console.log(
      "NODE_DEBUG: disableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    ), this.slate.disableNodeResizeRotate(this);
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
    const o = this.options.rotate.rotationAngle || 0;
    if (!!e && e > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && o !== t) {
      const s = t - o, r = performance.now(), a = () => {
        if (this._destroyed || !this.svgGroup || !this.options.rotate) return;
        const c = Math.min(1, (performance.now() - r) / e), l = c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
        this.options.rotate.rotationAngle = o + s * l, this.applyPositionAndRotation(), c < 1 ? requestAnimationFrame(a) : (this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations());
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
    const e = this.options.x || 0, o = this.options.y || 0, i = this.options.width || 0, s = this.options.height || 0, r = this.options.rotate?.rotationAngle || 0;
    if (t && typeof this.svgGroup.node?.removeAttribute == "function" && typeof this.svgGroup.bbox == "function")
      try {
        this.svgGroup.node.removeAttribute("transform");
        const c = this.resizeTarget ?? this.backgroundRect, l = c ? { x: c.x(), y: c.y() } : this.svgGroup.bbox();
        l && (Math.abs(l.x) > 0.01 || Math.abs(l.y) > 0.01) && this.svgGroup.children().forEach((d) => {
          typeof d?.dmove == "function" && d.dmove(-l.x, -l.y);
        });
      } catch (c) {
        console.warn("NODE_DEBUG: child normalization failed:", c);
      }
    try {
      const c = (d) => {
        if (!d?.node?.removeAttribute) return !1;
        const h = typeof d.transform == "function" ? d.transform() : null;
        return h && Math.abs(h.rotate || 0) > 0.01 ? (d.node.removeAttribute("transform"), !0) : !1;
      }, l = c(this.textElement);
      c(this.nestedSvg), l && typeof this.centerText == "function" && this.centerText();
    } catch {
    }
    const a = r ? `translate(${e} ${o}) rotate(${r} ${i / 2} ${s / 2})` : `translate(${e} ${o})`;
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
    console.log(
      "NODE_DEBUG: enableConnectorWithInteractive called for",
      this.id
    ), this.connector.enable();
    const e = this.svgGroup;
    if (e && typeof e.connectable == "function") {
      if (console.log(
        "NODE_DEBUG: svg.connectable.js detected, setting up interactive features for",
        this.id
      ), t)
        try {
          const o = e.connectable({}, e);
          o && typeof o.makeInteractive == "function" ? (console.log(
            "NODE_DEBUG: makeInteractive method available, enabling connection handles for",
            this.id
          ), this.enableConnectionHandles(), o.makeInteractive(), o.connector && o.connector.remove && o.connector.remove()) : console.log(
            "NODE_DEBUG: makeInteractive method not available for",
            this.id
          );
        } catch (o) {
          console.warn(
            "NODE_DEBUG: Error testing svg.connectable.js makeInteractive:",
            o
          );
        }
    } else
      console.log("NODE_DEBUG: svg.connectable.js not available for", this.id);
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
  calculatePathBounds(t, e, o) {
    const i = t.match(/viewBox=["']([^"']+)["']/);
    if (i) {
      const a = i[1].split(/\s+/).map(Number);
      if (a.length === 4)
        return {
          x: a[0],
          y: a[1],
          width: a[2],
          height: a[3]
        };
    }
    const s = t.match(/width=["']([^"']+)["']/), r = t.match(/height=["']([^"']+)["']/);
    if (s && r) {
      const a = parseInt(s[1]), c = parseInt(r[1]);
      if (!isNaN(a) && !isNaN(c))
        return { x: 0, y: 0, width: a, height: c };
    }
    return { x: 0, y: 0, width: 24, height: 24 };
  }
  // Selection Management
  setupSelectionBehavior() {
    this.svgGroup.on("dblclick", (o) => {
      this.isResizeRotateHandle(o.target) || this.handleDoubleClickEdit();
    });
    let t = null;
    const e = 5;
    this.svgGroup.on("pointerdown", (o) => {
      if (this.isResizeRotateHandle(o.target)) {
        console.log(
          "SELECTION_DEBUG: Clicked on resize/rotate handle, skipping selection logic"
        );
        return;
      }
      t = {
        x: o.clientX || o.detail?.x || 0,
        y: o.clientY || o.detail?.y || 0
      };
    }), this.svgGroup.on("pointerup", (o) => {
      if (this.isResizeRotateHandle(o.target)) {
        console.log(
          "SELECTION_DEBUG: Clicked on resize/rotate handle, skipping selection logic"
        ), t = null;
        return;
      }
      if (t) {
        const i = {
          x: o.clientX || o.detail?.x || 0,
          y: o.clientY || o.detail?.y || 0
        };
        if (Math.sqrt(
          Math.pow(i.x - t.x, 2) + Math.pow(i.y - t.y, 2)
        ) <= e)
          if (console.log(
            "SELECTION_DEBUG: Node clicked (position-based detection)",
            this.id
          ), this.media?.hasMedia() && this.slate.isReadOnly?.())
            this.media.play();
          else if (this.links?.hasLink?.() && (this.slate.isReadOnly?.() || this.followsLinkOnClick(o)))
            this.links.navigate(o);
          else {
            const r = o.ctrlKey || o.metaKey || o.shiftKey;
            this.slate.selectNodes([this], r);
            const a = Date.now();
            a - this._lastClickTime < 400 ? (this._lastClickTime = 0, this.handleDoubleClickEdit()) : this._lastClickTime = a;
          }
        t = null;
      }
    });
  }
  /**
   * Whether a plain click on this linked note follows its link in edit mode: the host
   * says so (events.followLinkOnClick), and no modifier key asks to select instead.
   */
  followsLinkOnClick(t) {
    if (t?.shiftKey || t?.metaKey || t?.ctrlKey || t?.altKey || this.editor?.isInlineEditing?.()) return !1;
    const e = this.slate?.options?.events?.followLinkOnClick, o = this.options.link;
    if (typeof e != "function" || !o?.show || !o.data) return !1;
    try {
      return e(this, { ...o }) === !0;
    } catch {
      return !1;
    }
  }
  /**
   * Ask the host application to render its text-editing pane (v1's
   * onTextPaneRequested contract). The callback the host invokes applies
   * the edits via the Editor. No-op for read-only viewers, locked nodes,
   * or when the host registered no handler.
   */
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
    const o = this.slate, i = () => o.announce?.(`Node added: ${t.options.text || "(unnamed)"}`), s = t.canEditTextInline();
    if (!s && e === "plug") return i();
    if (e !== "drop") {
      const l = o.canvas.viewbox(), d = t.resizeTarget;
      let h;
      if (d?.rbox)
        h = d.rbox(o.canvas);
      else {
        const { x: m = 0, y: g = 0, width: y = 0, height: b = 0 } = t.options;
        h = t.getRotation() ? t.svgGroup.rbox(o.canvas) : { x: m, y: g, x2: m + y, y2: g + b };
      }
      const u = (m, g, y, b) => {
        const _ = Math.min(24, Math.max(0, (b - (g - m)) / 2));
        return g - m > b ? (m + g) / 2 - b / 2 : m - _ < y ? m - _ : g + _ > y + b ? g + _ - b : y;
      }, f = u(h.x, h.x2, l.x, l.width), p = u(h.y, h.y2, l.y, l.height);
      (f !== l.x || p !== l.y) && o.pan({ x: f, y: p });
    }
    const r = () => o.selectNodes([t]);
    typeof o.withoutAnnouncements == "function" ? o.withoutAnnouncements(r) : r();
    const a = o.getSelectedNodes?.() ?? [], c = a.length === 1 && a[0] === t;
    if (s && c && t.editor.startInline({
      caret: "end",
      preventScroll: !0,
      returnFocus: e === "keyboard"
    })) {
      o.announce?.("Connected note added. Type its name, then press Enter.");
      return;
    }
    e === "keyboard" && t.svgGroup.node.focus({ preventScroll: !0 }), i();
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
    for (const o of e)
      if (t.classList.contains(o))
        return !0;
    return !!(t.getAttribute && (t.getAttribute("data-handle") || t.getAttribute("data-resize") || t.getAttribute("data-rotate")));
  }
  // Selection state management (handled by Slate)
  /** Called by the Slate when this node is selected. */
  onSelected() {
    console.log("SELECTION_DEBUG: Node selected", this.id);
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
    let o, i;
    try {
      const y = this.svgGroup.rbox(t.canvas);
      o = y.x + y.width / 2, i = y.y;
    } catch {
      o = (this.options.x || 0) + (this.options.width || 0) / 2, i = this.options.y || 0;
    }
    const s = 15, r = 6, a = "#5b6472", c = t.capabilitiesOf?.(this), l = !!t.governanceOf?.(this);
    if (l && c?.canDelete === !1) return;
    const d = [];
    if (c?.canDelete !== !1 && d.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) }), c?.canConnect !== !1 && d.push({ key: "plug", color: a, onPress: (y) => this.startConnectDrag(y) }), !l && typeof t.options?.events?.onMenuRequested == "function" && d.push({ key: "cog", color: a, onClick: () => this.menu?.open?.() }), !d.length) return;
    const h = d.length, u = s * 2 + r, f = h * (s * 2) + (h - 1) * r, p = o - f / 2 + s, m = i - (s + 28 + 36), g = e.group().addClass("node-cog").addClass("node-toolbar");
    g.rect(f + 14, s * 2 + 10).radius((s * 2 + 10) / 2).center(o, m).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 }), d.forEach((y, b) => {
      const _ = p + b * u, A = g.group().addClass(`node-tool-${y.key}`);
      A.circle(s * 2).center(_, m).fill("#ffffff").attr("fill-opacity", 1e-3), gi.drawToolIcon(A, y.key, _, m, y.color), A.attr("pointer-events", "all");
      try {
        A.node.style.cursor = "pointer";
      } catch {
      }
      A.on("mousedown", (w) => {
        w.stopPropagation?.(), y.onPress && y.onPress(w);
      }), A.on("click", (w) => {
        w.stopPropagation?.(), y.onClick?.();
      });
    }), g.attr("pointer-events", "all"), this._nodeCog = g;
    try {
      t.markersContainer?.front?.();
    } catch {
    }
  }
  /** Draw a crisp monochrome line-icon (delete/plug/cog) centered at (cx,cy). */
  static drawToolIcon(t, e, o, i, s) {
    const r = { color: s, width: 1.6, linecap: "round", linejoin: "round" };
    e === "delete" ? (t.line(o - 6, i - 5, o + 6, i - 5).stroke(r), t.line(o - 2.5, i - 5, o - 2, i - 7.5).stroke(r), t.line(o + 2.5, i - 5, o + 2, i - 7.5).stroke(r), t.line(o - 2, i - 7.5, o + 2, i - 7.5).stroke(r), t.path(`M ${o - 4.5} ${i - 4} L ${o - 3.8} ${i + 6.5} L ${o + 3.8} ${i + 6.5} L ${o + 4.5} ${i - 4}`).fill("none").stroke(r), t.line(o - 1.3, i - 2, o - 1.3, i + 4).stroke({ color: s, width: 1.1, linecap: "round" }), t.line(o + 1.3, i - 2, o + 1.3, i + 4).stroke({ color: s, width: 1.1, linecap: "round" })) : e === "plug" ? (t.line(o - 4, i + 4, o + 4, i - 4).stroke(r), t.circle(4.4).center(o - 4.5, i + 4.5).fill(s), t.circle(4.4).center(o + 4.5, i - 4.5).fill("#ffffff").stroke(r)) : t.text("⚙").font({ size: 17, anchor: "middle", family: "sans-serif" }).fill(s).center(o, i).attr("dy", "0.05em");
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
    const e = this.slate, o = e.canvas;
    if (!o || e.capabilitiesOf?.(this).canConnect === !1 || this._connectDragging) return;
    this._connectDragging = !0;
    const i = e.markersContainer || o;
    let s, r;
    try {
      const b = this.svgGroup.rbox(o);
      s = b.cx, r = b.cy;
    } catch {
      s = (this.options.x || 0) + (this.options.width || 0) / 2, r = (this.options.y || 0) + (this.options.height || 0) / 2;
    }
    const a = i.path(`M ${s} ${r} L ${s} ${r}`).fill("none").stroke({ color: "#007cff", width: 2, dasharray: "6,4", linecap: "round" }).addClass("connect-drag-line");
    a.attr("pointer-events", "none");
    let c = null;
    try {
      c = i.marker(7, 7, (b) => {
        b.path("M0,0 L7,3.5 L0,7 z").fill("#007cff").attr("pointer-events", "none");
      }), c.ref(6, 3.5), c.attr("pointer-events", "none"), a.marker("end", c);
    } catch {
    }
    try {
      e.markersContainer?.front?.();
    } catch {
    }
    const l = (b, _, A, w) => {
      const v = Math.hypot(b, _);
      if (v > 1e-4) return [b / v, _ / v];
      const x = Math.hypot(A, w) || 1;
      return [A / x, w / x];
    }, d = (b, _, A) => {
      const w = (b.x || 0) + (b.width || 0) / 2, v = (b.y || 0) + (b.height || 0) / 2, x = _ - w, S = A - v;
      if (Math.abs(x) < 1e-3 && Math.abs(S) < 1e-3) return { x: w, y: v };
      const k = x !== 0 ? (b.width || 0) / 2 / Math.abs(x) : 1 / 0, C = S !== 0 ? (b.height || 0) / 2 / Math.abs(S) : 1 / 0, M = Math.min(k, C);
      return { x: w + x * M, y: v + S * M };
    };
    let h = null;
    const u = () => {
      if (h) {
        try {
          h._preHiStroke !== void 0 && h.node.backgroundRect?.attr?.("stroke", h._preHiStroke), h.node.backgroundRect?.attr?.({
            "stroke-dasharray": null,
            "stroke-opacity": null
          });
        } catch {
        }
        h = null;
      }
    }, f = (b, _) => {
      try {
        return o.point(b, _);
      } catch {
        return { x: s, y: r };
      }
    }, p = (b, _) => {
      let A;
      try {
        A = a.node.style.display, a.node.style.display = "none";
      } catch {
      }
      const w = document.elementFromPoint(b, _);
      try {
        A !== void 0 && (a.node.style.display = A);
      } catch {
      }
      const x = w?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
      if (x && x !== this.id) return e.nodes?.one?.(x) || null;
      try {
        const S = e.nodes?.allNodes || [];
        for (const k of S) {
          if (!k || k.id === this.id) continue;
          const C = document.querySelector(`#slateCanvas [data-node-id="${k.id}"]`)?.getBoundingClientRect?.(), M = 14;
          if (C && b >= C.left - M && b <= C.right + M && _ >= C.top - M && _ <= C.bottom + M)
            return k;
        }
      } catch {
      }
      return null;
    }, m = (b) => !!b && e.capabilitiesOf?.(b).canConnect === !1, g = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      const _ = f(b.clientX, b.clientY), A = p(b.clientX, b.clientY), w = m(A) ? null : A;
      if (w && w.options) {
        const v = w.options, x = (v.x || 0) + (v.width || 0) / 2, S = (v.y || 0) + (v.height || 0) / 2, k = (F, B, z, Q) => {
          try {
            const yt = F && F.svgGroup;
            if (yt) {
              const dt = Xe(yt, [z, Q]);
              if (dt && isFinite(dt[0]) && isFinite(dt[1]))
                return { x: dt[0], y: dt[1] };
            }
          } catch {
          }
          return d(B, z, Q);
        }, C = k(w, v, s, r), M = k(this, this.options, x, S), O = C.x - M.x, I = C.y - M.y, R = Math.hypot(O, I) || 1, E = l(M.x - s, M.y - r, O, I), T = l(C.x - x, C.y - S, -O, -I), P = Math.max(30, Math.min(R * 0.45, 90)), N = M.x + E[0] * P, D = M.y + E[1] * P, G = C.x + T[0] * P, H = C.y + T[1] * P;
        a.plot(
          `M ${M.x} ${M.y} C ${N} ${D} ${G} ${H} ${C.x} ${C.y}`
        );
      } else
        a.plot(`M ${s} ${r} L ${_.x} ${_.y}`);
      if (w !== (h?.node || null) && (u(), w && w.backgroundRect)) {
        const v = w.backgroundRect;
        h = { node: w, _preHiStroke: v.attr("stroke") };
        try {
          v.attr({ stroke: "#007cff", "stroke-dasharray": "8,4", "stroke-opacity": 0.9 });
        } catch {
        }
      }
    }, y = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      window.removeEventListener("pointercancel", y, !0), window.removeEventListener("pointermove", g, !0), window.removeEventListener("pointerup", y, !0), this._connectDragging = !1;
      try {
        a.remove(), c?.remove?.(), o.node.querySelectorAll(
          ".connect-drag-line"
        ).forEach((w) => w.remove());
      } catch {
      }
      if (u(), b.type === "pointercancel") return;
      const _ = p(b.clientX, b.clientY);
      if (!m(_)) {
        if (_ && _.id !== this.id)
          try {
            let A;
            try {
              const w = f(b.clientX, b.clientY), v = _.options || {}, x = Yn(
                { x: v.x || 0, y: v.y || 0, width: v.width || 1, height: v.height || 1, rotation: v.rotate?.rotationAngle || 0 },
                w
              ), S = ci(x.x, x.y);
              S && (A = { targetAnchor: S });
            } catch {
            }
            this.relationships.addAssociation(_, A);
          } catch {
          }
        else if (!_)
          try {
            const A = f(b.clientX, b.clientY), w = this.options, v = 16, x = A.x >= (w.x || 0) - v && A.x <= (w.x || 0) + (w.width || 0) + v && A.y >= (w.y || 0) - v && A.y <= (w.y || 0) + (w.height || 0) + v;
            if (!e.isReadOnly?.() && !x) {
              const C = e.addNode({
                x: Math.round(A.x - 60),
                y: Math.round(A.y - 35),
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
  /** Called by the Slate when this node is deselected. */
  onDeselected() {
    console.log("SELECTION_DEBUG: Node deselected", this.id);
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
      console.log(
        "CONNECTION_HANDLES_DEBUG: Handles already exist for",
        this.id
      );
      return;
    }
    console.log(
      "CONNECTION_HANDLES_DEBUG: Creating connection handles for",
      this.id
    ), this.connectionHandles.container = this.slate.canvas.group(), this.connectionHandles.container.on(
      "mouseenter",
      () => this.revealConnHandlesOnHover(!0)
    ), this.connectionHandles.container.on(
      "mouseleave",
      () => this.scheduleConnHandlesHide()
    );
    const t = this.connectionHandles.container.attr("tabindex", -1);
    t.on("focusin", () => {
      for (const r of wo) this.connectionHandles[r]?.attr("tabindex", 0);
    }), t.on("focusout", (r) => {
      if (!t.node.contains(r.relatedTarget))
        for (const a of wo) this.connectionHandles[a]?.attr("tabindex", -1);
    });
    const e = 8, o = "#007cff", i = "#ffffff", s = 2;
    wo.forEach((r) => {
      if (!this.connectionHandles.container) return;
      const a = this.connectionHandles.container.circle(e * 2).fill(o).stroke({ color: i, width: s }).attr({ role: "button", tabindex: -1, "aria-label": yw[r] }).addClass(`connection-handle connection-handle-${r}`);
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
        c.stopPropagation(), !(this.draggedPlug === a || !this.canUseConnectionHandles()) && (console.log(
          `CONNECTION_HANDLES_DEBUG: ${r} handle clicked on`,
          this.id
        ), this.createConnectedNode(r, c.detail === 0 && this._connHandlesPinned));
      }), a.node.style.touchAction = "none", a.on("pointerdown", (c) => {
        this.beginPlugGesture(c, a, c.pointerType === "touch" ? () => this.createConnectedNode(r) : void 0);
      });
    }), this.connectionHandles.container && this.connectionHandles.container.hide(), this.updateConnectionHandlePositions();
  }
  /** A touch on empty canvas can start at most 14 displayed CSS pixels from a selected plug. */
  beginNearbyTouchConnection(t) {
    if (!this.connectionHandlesVisible || !this.canUseConnectionHandles()) return !1;
    let e, o = 14;
    for (const r of wo) {
      const a = this.connectionHandles[r];
      if (!a) continue;
      const c = a.node.getBoundingClientRect(), l = Math.hypot(t.clientX - c.left - c.width / 2, t.clientY - c.top - c.height / 2);
      c.width && l <= o && (e = { direction: r, handle: a }, o = l);
    }
    if (!e) return !1;
    const { direction: i, handle: s } = e;
    return this.beginPlugGesture(t, s, () => this.createConnectedNode(i)), !0;
  }
  beginPlugGesture(t, e, o) {
    if (this.slate.isReadOnly()) return;
    t.stopPropagation(), this.draggedPlug = void 0;
    const i = this.slate.canvas.node, s = (d) => d.preventDefault();
    o && i.addEventListener("touchstart", s, { capture: !0, passive: !1, once: !0 });
    const r = () => {
      i.removeEventListener("touchstart", s, !0), window.removeEventListener("pointermove", l, !0), window.removeEventListener("pointerup", c, !0), window.removeEventListener("pointercancel", a, !0);
    }, a = (d) => {
      d.pointerId === t.pointerId && r();
    }, c = (d) => {
      d.pointerId === t.pointerId && (r(), o?.());
    }, l = (d) => {
      d.pointerId !== t.pointerId || Math.hypot(d.clientX - t.clientX, d.clientY - t.clientY) <= 5 || (r(), this.draggedPlug = e, this.startConnectDrag(t));
    };
    window.addEventListener("pointermove", l, !0), window.addEventListener("pointerup", c, !0), window.addEventListener("pointercancel", a, !0);
  }
  updateConnectionHandlePositions() {
    if (!this.connectionHandles.container || !this.connectionHandlesVisible)
      return;
    const t = this.resizeTarget ?? this.backgroundRect;
    if (!t?.root?.()) return;
    const e = t.bbox(), { matrix: o } = this.restingGeometry(t), i = ([d, h], { a: u, b: f, c: p, d: m, e: g, f: y }) => [d * u + h * p + g, d * f + h * m + y], s = e.x + e.width / 2, r = e.y + e.height / 2, a = 35, c = 20, l = {
      top: [s, e.y - a],
      right: [e.x + e.width + c, r],
      bottom: [s, e.y + e.height + c],
      left: [e.x - c, r]
    };
    Object.entries(l).forEach(([d, h]) => {
      const u = this.connectionHandles[d];
      if (u) {
        const [f, p] = i(h, o);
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
  /**
   * One note at a time shows its plug-circles on hover: the slate remembers the
   * note that has them (`_connHoverOwner`). Entering another note hides the last
   * one's at once, unless selection pins them or a connect-drag holds them, so
   * moving across stacked or grouped notes (a card's rows, a frame and its
   * members) never leaves several notes' circles on screen together.
   */
  revealConnHandlesOnHover(t = !1) {
    if (!this.canUseConnectionHandles()) return;
    const e = this.slate, o = e?._connHoverOwner;
    t && o !== this || this.isDragging || (o && o !== this && o.releaseConnHover(), e && (e._connHoverOwner = this), this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), this.connectionHandlesVisible || this.showConnectionHandles());
  }
  /**
   * Another note took the hover: hide these circles now (no debounce), unless
   * selection pins them or a connect-drag from them is under way.
   */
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
    this._removed || (this.connectionHandles.container || this.createConnectionHandles(), console.log(
      "CONNECTION_HANDLES_DEBUG: Showing connection handles for",
      this.id
    ), this.connectionHandlesVisible = !0, this.connectionHandles.container?.attr("aria-hidden", !this._connHandlesPinned), this.connectionHandles.container && this.connectionHandles.container.show(), this.updateConnectionHandlePositions());
  }
  hideConnectionHandles() {
    this.connectionHandles.container && (console.log(
      "CONNECTION_HANDLES_DEBUG: Hiding connection handles for",
      this.id
    ), this.connectionHandlesVisible = !1, this.connectionHandles.container && this.connectionHandles.container.hide(), this.hideConnectionPreview());
  }
  showConnectionPreview(t) {
    if (this.connectionPreview?.container)
      return;
    console.log(
      "CONNECTION_HANDLES_DEBUG: Showing preview for",
      t,
      "on",
      this.id
    ), this.hideConnectionPreview();
    const e = this.svgGroup.root();
    this.connectionPreview = {
      container: e.group().attr("pointer-events", "none")
    };
    const o = this.options.width, i = this.options.height, s = 75, r = this.getRotation(), a = this.resizeTarget ?? this.backgroundRect, { matrix: c, cx: l, cy: d } = this.restingGeometry(a), h = this.connectionHandles[t];
    if (!h) {
      console.warn("CONNECTION_HANDLES_DEBUG: Handle not found for direction", t);
      return;
    }
    const u = h.bbox(), f = {
      x: u.x + u.width / 2,
      y: u.y + u.height / 2
    }, p = f.x - l, m = f.y - d, g = Math.sqrt(p * p + m * m), y = p / g, b = m / g, _ = a.bbox(), A = _.x + _.width / 2, w = _.y + _.height / 2, v = c.inverse(), x = y * v.a + b * v.c, S = y * v.b + b * v.d;
    let k, C;
    const M = Math.abs(x);
    Math.abs(S) > M ? S < 0 ? (k = A, C = _.y) : (k = A, C = _.y + _.height) : x < 0 ? (k = _.x, C = w) : (k = _.x + _.width, C = w);
    const I = ([yt, dt], { a: tt, b: At, c: _t, d: nt, e: le, f: Le }) => [yt * tt + dt * _t + le, yt * At + dt * nt + Le], [R, E] = I([k, C], c), T = Math.sqrt(
      Math.pow(R - l, 2) + Math.pow(E - d, 2)
    ), P = T, N = T + s + P, D = l + y * N, G = d + b * N, H = D - o / 2, F = G - i / 2;
    if (!this.connectionPreview.container) {
      console.warn("CONNECTION_HANDLES_DEBUG: Preview container not found");
      return;
    }
    this.connectionPreview.node = this.createPreviewShape(
      this.connectionPreview.container,
      H,
      F,
      o,
      i,
      r
      // Pass rotation angle to preview
    );
    const z = T + s - g, Q = {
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
    const e = t.bbox(), o = t.root().screenCTM();
    let i;
    const s = Vb(t.node);
    if (s) {
      const c = new j(s);
      i = o.inverseO().multiplyO(c);
    } else
      i = o.inverseO().multiplyO(t.screenCTM());
    const r = e.x + e.width / 2, a = e.y + e.height / 2;
    return { matrix: i, cx: r * i.a + a * i.c + i.e, cy: r * i.b + a * i.d + i.f };
  }
  /** The outline the plug preview draws: any path shape but the plain rectangle (kept as the rounded ghost). */
  previewOutline() {
    if (String(this.options.vectorPath || this.options.shape || "rectangle").toLowerCase() !== "rectangle")
      return In(this.options.shape, this.options.vectorPath);
  }
  createPreviewShape(t, e, o, i, s, r = 0) {
    let a;
    const c = this.options.backgroundColor || "#007cff", l = "#ffffff", d = 2, h = 0.6, u = e + i / 2, f = o + s / 2;
    switch (this.options.shape) {
      case "circle":
        const p = Math.min(i, s) / 2;
        a = t.circle(p * 2).center(u, f).fill(c).stroke({ color: l, width: d }).opacity(h), r !== 0 && a.rotate(r, u, f);
        break;
      case "ellipse":
        a = t.ellipse(i, s).center(u, f).fill(c).stroke({ color: l, width: d }).opacity(h), r !== 0 && a.rotate(r, u, f);
        break;
      default:
        if (this.options.svgContent) {
          a = t.rect(i, s).move(e, o).fill("none").stroke({ color: l, width: d }).opacity(h).radius(4);
          const m = t.nested().size(i, s).move(e, o), g = cw(this);
          g && m.svg(g), this._previewViewboxTimeoutId = setTimeout(() => {
            if (this._destroyed) return;
            const y = m.children()[0];
            if (y) {
              let b = y.bbox();
              (b.width <= 0 || b.height <= 0) && (b = this.calculatePathBounds(
                this.options.svgContent,
                i,
                s
              )), b.width > 0 && b.height > 0 && (m.viewbox(b.x, b.y, b.width, b.height), m.node.setAttribute("preserveAspectRatio", "none")), y.fill(c).opacity(h);
            }
          }, 1), m.attr("pointer-events", "none"), r !== 0 && (a.rotate(r, u, f), m.rotate(r, u, f));
        } else if (this.previewOutline()) {
          const m = this.previewOutline(), g = Rn(m, i, s);
          a = t.nested().size(i, s).move(e, o);
          const y = a.path(g ? g.path : m.path).fill(c).stroke({ color: l, width: d }).attr("vector-effect", "non-scaling-stroke");
          if (this.isCustomShape() && y.attr("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), g)
            a.viewbox(g.viewBox);
          else
            try {
              const b = y.bbox();
              a.viewbox(b.width > 0 && b.height > 0 ? `${b.x} ${b.y} ${b.width} ${b.height}` : m.viewBox);
            } catch {
              a.viewbox(m.viewBox);
            }
          if (String(this.options.vectorPath || this.options.shape || "").toLowerCase() !== "circle" && a.attr("preserveAspectRatio", "none"), a.attr({ overflow: "visible", opacity: h }).attr("data-preview-shape", "path"), r !== 0) {
            const b = t.group();
            b.add(a), b.rotate(r, u, f);
          }
        } else
          a = t.rect(i, s).move(e, o).fill(c).stroke({ color: l, width: d }).opacity(h).radius(4), r !== 0 && a.rotate(r, u, f);
        break;
    }
    return a.attr("pointer-events", "none");
  }
  addArrowheadToConnector(t, e, o) {
    const i = o.x - e.x, s = o.y - e.y, r = Math.sqrt(i * i + s * s);
    if (r === 0) return;
    const a = i / r, c = s / r, l = 12, d = 6, h = o.x, u = o.y, f = h - a * l, p = u - c * l, m = -c * d, g = a * d, y = [
      [h, u],
      [f + m, p + g],
      [f - m, p - g],
      [h, u]
    ];
    t.polygon(y).fill("#007cff").opacity(0.8).attr("pointer-events", "none");
  }
  hideConnectionPreview() {
    this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview = void 0);
  }
  /** Show connection handles (4 blue dots) on this node for creating connected siblings. */
  enableConnectionHandles() {
    this.canUseConnectionHandles() && (console.log(
      "CONNECTION_HANDLES_DEBUG: enableConnectionHandles called for",
      this.id
    ), this._connHandlesPinned = !0, this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this.isDragging && this._handlesHiddenForDrag) && this.showConnectionHandles());
  }
  /** Hide connection handles on this node. */
  disableConnectionHandles() {
    console.log(
      "CONNECTION_HANDLES_DEBUG: disableConnectionHandles called for",
      this.id
    ), this._connHandlesPinned = !1, this.hideConnectionHandles();
  }
  isConnectionHandlesEnabled() {
    return this.connectionHandlesVisible;
  }
  getNodeEdgePoint(t, e) {
    const o = t.x + t.width / 2, i = t.y + t.height / 2;
    switch (e) {
      case "top":
        return { x: o, y: t.y };
      case "right":
        return { x: t.x + t.width, y: i };
      case "bottom":
        return { x: o, y: t.y + t.height };
      case "left":
        return { x: t.x, y: i };
    }
  }
  /** @param focusChild the gesture came from the keyboard (or assistive technology) */
  createConnectedNode(t, e = !1) {
    console.log(
      "CONNECTION_HANDLES_DEBUG: Creating connected node in direction",
      t,
      "from",
      this.id
    );
    try {
      const o = this.options.width, i = this.options.height, s = 75, r = this.getRotation(), a = r * Math.PI / 180;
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
      const d = c * Math.cos(a) - l * Math.sin(a), h = c * Math.sin(a) + l * Math.cos(a), u = this.resizeTarget ?? this.backgroundRect, { matrix: f, cx: p, cy: m } = this.restingGeometry(u), g = u.bbox(), y = g.x + g.width / 2, b = g.y + g.height / 2;
      let _, A;
      switch (t) {
        case "top":
          _ = y, A = g.y;
          break;
        case "right":
          _ = g.x + g.width, A = b;
          break;
        case "bottom":
          _ = y, A = g.y + g.height;
          break;
        case "left":
          _ = g.x, A = b;
          break;
      }
      const w = ([P, N], { a: D, b: G, c: H, d: F, e: B, f: z }) => [P * D + N * H + B, P * G + N * F + z], [v, x] = w([_, A], f), S = Math.sqrt(
        Math.pow(v - p, 2) + Math.pow(x - m, 2)
      ), k = S, C = S + s + k, M = p + d * C, O = m + h * C, I = M - o / 2, R = O - i / 2, E = this.cloneNodeOptions(I, R, r), T = this.slate.addNode(E);
      if (!T) {
        console.error("CONNECTION_HANDLES_DEBUG: Failed to create new node");
        return;
      }
      console.log(
        "CONNECTION_HANDLES_DEBUG: Created new node",
        T.id,
        "at",
        I,
        R
      ), this.hideConnectionPreview(), T.announcedByCreator = !0, T.ready.then(() => {
        this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(T.id) !== T || (this.connectToNode(T), this.canUseConnectionHandles() ? this.beginNamingCreatedNode(T, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${T.options.text || "(unnamed)"}`));
      }).catch((P) => console.error("Could not connect the new note", P));
    } catch (o) {
      console.error(
        "CONNECTION_HANDLES_DEBUG: Error creating connected node:",
        o
      );
    }
  }
  cloneNodeOptions(t, e, o) {
    const i = "node_" + Math.random().toString(36).substr(2, 9);
    return {
      ...this.options,
      id: i,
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
        rotationAngle: (o !== void 0 ? o : this.options.rotate?.rotationAngle) || 0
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
function _w(n, t) {
  if (!n) return !1;
  const e = (o) => o ? `${o.x},${o.y}` : "";
  return n.childId === t.childId && e(n.targetPoint) === e(t.targetPoint);
}
class Sw {
  constructor(t) {
    this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
  }
  add(t = {}) {
    if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
      return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
    const e = new gi(t, this.slate);
    this.nodes.set(e.id, e);
    const o = e.ready, i = () => {
      this.nodes.get(e.id) === e && this.slate.nodeAdded?.(e);
    };
    if (o && typeof o.then == "function") {
      this.unbuilt.add(o);
      const s = () => {
        this.unbuilt.delete(o);
      };
      o.then(s, s), o.then(i, () => {
      });
    } else
      i();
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
      this.allNodes.forEach((i) => {
        if (i.id !== t)
          try {
            const s = i.relationships;
            ((s?.getAssociations?.() || []).some((a) => a.childId === t) || s?.getAssociation?.(t)) && s.removeAssociation(t);
          } catch {
          }
      });
      const o = this.slate;
      return o?.getSelectedNodes?.()?.includes?.(e) && o.deselectNode?.(e), e.remove(), this.nodes.delete(t), !0;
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
    const o = this.nodes.get(t);
    if (o) {
      if (this.nodes.delete(t), e === "front") {
        this.nodes.set(t, o);
        return;
      }
      this.nodes = new Map([[t, o], ...this.nodes]);
    }
  }
  /**
   * Take a z-order result from the room: the notes `order` names go, in that
   * order, into the places those notes hold now; a note it does not name (one
   * added after the order was sent) keeps its place. Then the drawing follows
   * the list, the last note on top.
   */
  applyOrder(t) {
    const e = Array.from(this.nodes.keys()), o = t.filter((a, c) => this.nodes.has(a) && t.indexOf(a) === c), i = new Set(o);
    let s = 0;
    const r = e.map((a) => i.has(a) ? o[s++] : a);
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
    e.length && t?.clearLineCog?.(), e.forEach((o) => {
      try {
        t?.getSelectedNodes?.()?.includes?.(o) && t.putAwaySelectionUi?.(o);
      } catch {
      }
      try {
        o.connector?.disconnectAll?.();
      } catch {
      }
      o.remove();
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
    const o = t?.data ?? t ?? {}, i = e.animate === !1 || o.dur === 0 ? 0 : o.dur ?? 400, s = [];
    Array.isArray(o.nodes) && o.nodes.forEach(
      (r) => s.push({
        id: r.id,
        x: r.x,
        y: r.y,
        groupId: r.groupId,
        hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
        isLocked: r.isLocked
      })
    ), Array.isArray(o.nodeOptions) && o.nodeOptions.forEach(
      (r) => s.push({
        id: r.id,
        x: r.xPos ?? r.x,
        y: r.yPos ?? r.y,
        groupId: r.groupId,
        hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
        isLocked: r.isLocked
      })
    ), s.forEach((r) => {
      const a = this.one(r.id);
      a && (typeof r.x == "number" && typeof r.y == "number" && a.position(r.x, r.y, void 0, void 0, i), r.hasGroupId && (a.options.groupId = r.groupId || void 0), r.isLocked === !0 && !a.options.isLocked ? a.lock() : r.isLocked === !1 && a.options.isLocked && a.unlock());
    });
  }
  /** Create an association from a collab package: `{parentId, childId, ...opts}` */
  addRelationship(t, e = !1) {
    const { parentId: o, childId: i, targetPoint: s } = t || {}, r = o ? this.one(o) : void 0;
    if (!r) {
      console.warn("NODESMANAGER_DEBUG: addRelationship missing parent", o);
      return;
    }
    const a = [r].filter((d) => !d.relationships && d.ready);
    if (a.length && !e) {
      Promise.all(a.map((d) => d.ready)).then(() => this.addRelationship(t, !0)).catch((d) => console.warn("NODESMANAGER_DEBUG: addRelationship after ready failed", d));
      return;
    }
    const c = t.id;
    if (c) {
      const d = this.allNodes.find((h) => h.relationships?.hasAssociationId?.(c));
      if (d) {
        const h = d.relationships.getAssociations?.().find((u) => u.id === c);
        if (d === r && _w(h, t)) return;
        d.relationships.removeAssociation(c);
      }
    } else if (r.relationships?.getAssociation?.(i))
      return;
    if (s) {
      r.relationships?.addFloatingAssociation(
        s,
        t
      );
      return;
    }
    const l = i ? this.one(i) : void 0;
    if (!l) {
      console.warn(
        "NODESMANAGER_DEBUG: addRelationship missing child",
        o,
        i
      );
      return;
    }
    r.relationships?.addAssociation(l, t);
  }
  /** Remove an association from a collab package: `{parentId, childId, id?}` */
  removeRelationship(t) {
    const { parentId: e, childId: o, id: i } = t || {}, s = e ? this.one(e) : void 0;
    !s || !o && !i || s.relationships?.removeAssociation(i || o);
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
const Xn = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), dc = Object.keys(Xn), uc = (n) => typeof n == "boolean", Aw = {
  isCategory: uc,
  categoryName: (n) => typeof n == "string" && n.trim().length > 0 && n.length <= 200,
  ...Object.fromEntries(Object.values(Xn).map((n) => [n, uc]))
};
class kw {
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
    const e = this.slate.nodes.one(t.data.id), o = t.data?.link;
    e?.links && o && e.links.set(o, !1);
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
    if (e) {
      for (const [o, i] of Object.entries(t.data.options || {})) {
        const s = Aw[o];
        s && (i == null ? delete e.options[o] : s(i) && (e.options[o] = i));
      }
      fw(e, t.data.options || {});
    }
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
    const o = this.slate.nodes.one(t.data.id);
    o && (e === "front" ? o.toFront() : o.toBack());
  }
  onNodeShapeChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e) return;
    const o = { ...t.data };
    delete o.svgContent, delete o.svgString;
    for (const s of ["shape", "vectorPath"]) {
      const r = o[s];
      if (r != null && !Ew(r)) {
        console.warn("[slatebox] ignored a shape change with an unreadable path");
        return;
      }
    }
    o.fillRule !== void 0 && o.fillRule !== "evenodd" && o.fillRule !== "nonzero" && delete o.fillRule;
    const i = o.shape ?? o.vectorPath;
    Object.assign(e.options, o), i && e.setShape(i, o.vectorPath);
  }
  onNodeAdded(t) {
    if (t.data?.multiSelectCopy)
      console.log("Multi-select copy:", t.data);
    else if (t.data.id && t.data.options && !t.data.nodeOptions)
      this.slate.nodes.one(t.data.id) && this.slate.nodes.add({
        ...t.data.options,
        x: t.data.targetXPos || 100,
        y: t.data.targetYPos || 100
      });
    else {
      let e = t.data.nodeOptions;
      Array.isArray(e) || (e = [e]), e.filter(Boolean).forEach((o) => {
        this.slate.nodes.one(o.id) || this.slate.nodes.add(De(o));
      });
    }
  }
  onNodeImageChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e?.images) return;
    const o = t.data.img ?? t.data.image;
    o ? e.images.set(o, t.data.w, t.data.h) : e.images.clear();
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
      const o = t.data.rotate?.rotationAngle ?? t.data.rotationAngle;
      typeof o == "number" && e.setRotation(o, 400), t.data.width && t.data.height && e.setSize(t.data.width, t.data.height);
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
        const o = t.data.textOffset;
        o && (o.x || o.y) ? e.options.textOffset = { x: Number(o.x) || 0, y: Number(o.y) || 0 } : delete e.options.textOffset;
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
    const o = t.data.filter;
    if (!o) return;
    const i = o.apply === "text" ? "text" : "vect", s = i === "text" ? "text" : "vect";
    if (o.isAnimation) {
      e.filters.removeAnimation(i), o.id && o.id !== "None" && o.id !== "none" && e.filters.applyAnimation(o.id, i);
      return;
    }
    const r = e.options.filters?.[s];
    r && e.filters.remove(r), o.id ? e.filters.apply(o.id, i) : e.options.filters && (e.options.filters[s] = void 0);
  }
  onNodeBorderPropertiesChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e) return;
    const { prop: o, val: i } = t.data;
    o !== void 0 ? e.options[o] = i : (t.data.borderColor !== void 0 && (e.options.borderColor = t.data.borderColor), t.data.borderWidth !== void 0 && (e.options.borderWidth = t.data.borderWidth)), e.applyBorder();
  }
  onLinePropertiesChanged(t) {
    (Array.isArray(t.data) ? t.data : [t.data]).forEach((o) => {
      const i = this.slate.nodes.one(o.id);
      i && (o.associationId && o.prop !== void 0 && i.relationships ? i.relationships.applyLineProperty(o.associationId, o.prop, o.val) : o.options && Object.assign(i.options, o.options));
    });
  }
  onFollowMeChanged(t) {
    this.slate.options.followMe = t.data?.followMe;
  }
  onCanvasMove(t) {
    if (this.slate.options.followMe) {
      const { left: e, top: o } = t.data || {};
      typeof e == "number" && typeof o == "number" && this.slate.pan({ x: e, y: o });
    }
  }
  onSlateLayoutTypeChanged(t) {
    t.data.layoutType != null && (this.slate.options.layoutType = t.data.layoutType), t.data.disableAutoLayoutOfManuallyPositionedNodes != null && (this.slate.options.disableAutoLayoutOfManuallyPositionedNodes = t.data.disableAutoLayoutOfManuallyPositionedNodes);
  }
  onSlateBackgroundEffectChanged(t) {
    this.slate.options.containerStyle.backgroundEffect = t.data.effect, console.log("Background effect changed:", t.data.effect);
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
    const o = (s) => s && typeof s == "object" ? JSON.parse(JSON.stringify(s)) : void 0;
    e.backgroundGradientStops = Array.isArray(t.data.gradientStops) ? o(t.data.gradientStops) : void 0, e.backgroundGrain = t.data.grain && typeof t.data.grain == "object" ? o(t.data.grain) : void 0, e.backgroundGlows = Array.isArray(t.data.glows) && t.data.glows.length ? o(t.data.glows) : void 0;
    const i = t.data.style;
    i && typeof i == "object" && typeof i.id == "string" && (this.slate.options.style = JSON.parse(JSON.stringify(i))), this.slate.applyContainerStyle();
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
    e && await di(e, this.slate, !1, !0);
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
    G0(this.slate, t);
  }
  /** Builder Y: {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}. */
  onNodeTypeChanged(t) {
    dw(this.slate, t);
  }
  /** Builder Y: {id, svgContent, artwork}. */
  onNodeArtworkChanged(t) {
    lw(this.slate, t);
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
const Cw = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function Ew(n) {
  if (typeof n != "string" || n.length > 2e5) return !1;
  const t = n.trim();
  return /^[Mm]/.test(t) ? Cw.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const Mw = 40, vo = "data-sb-moving";
class Ad {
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
      this.isEnabled = !0, this.options.onPanStart && this.canvas.on("panStart", this.options.onPanStart), this.options.onPan && this.canvas.on("panning", this.options.onPan), this.options.onPanEnd && this.canvas.on("panEnd", this.options.onPanEnd), this.options.onZoom && this.canvas.on("zoom", this.options.onZoom), this.options.showControls && this.createZoomControls(), console.log("PanZoom initialized successfully with svg.panzoom.js");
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
    !t?.setAttribute || !t.hasAttribute(vo) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < Mw || (t.setAttribute(vo, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(vo), 180));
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
    let e = null, o = !1, i = null, s = null;
    const r = () => {
      i && (i.removeEventListener("touchmove", d), i.removeEventListener("touchend", h), i.removeEventListener("touchcancel", h), i = null);
    }, a = (u) => {
      r(), e && (e = null, o && (o = !1, this.canvas.dispatch("panEnd", { event: u })));
    }, c = (u) => {
      const f = u.target === t || !!this.slate?.isReadOnly?.() && !this.slate?.viewOnlyMoverAt?.(u.target);
      if (!this.pansByTouch() || u.touches.length !== 1 || !f || u.defaultPrevented) {
        a(u);
        return;
      }
      const p = u.touches[0];
      e = { id: p.identifier, x: p.clientX, y: p.clientY }, o = !1, r(), u.target && u.target !== document && (i = u.target, i.addEventListener("touchmove", d, { passive: !1 }), i.addEventListener("touchend", h), i.addEventListener("touchcancel", h));
    }, l = (u) => {
      if (!e) return;
      const f = u.touches.length === 1 && u.touches[0].identifier === e.id ? u.touches[0] : null;
      if (!f) {
        a(u);
        return;
      }
      const p = f.clientX - e.x, m = f.clientY - e.y;
      if (!o && Math.hypot(p, m) < 6) return;
      u.cancelable && u.preventDefault(), o || (o = !0, this.canvas.dispatch("panStart", { event: u }));
      const g = this.canvas.viewbox(), y = t.getBoundingClientRect(), b = g.width / (y.width || g.width), _ = { x: g.x - p * b, y: g.y - m * b, width: g.width, height: g.height };
      e.x = f.clientX, e.y = f.clientY, this.canvas.dispatch("panning", { box: _, event: u }).defaultPrevented || this.canvas.viewbox(_.x, _.y, _.width, _.height);
    }, d = (u) => {
      u !== s && (s = u, l(u));
    }, h = (u) => {
      u !== s && (s = u, a(u));
    };
    t.addEventListener("touchstart", c, { passive: !0 }), document.addEventListener("touchmove", d, { passive: !1 }), document.addEventListener("touchend", h), document.addEventListener("touchcancel", h), this._touchPan = { start: c, move: d, end: h, unfollow: r }, this.attachViewOnlyMousePan(t);
  }
  /**
   * On a view-only slate the main mouse button pans too: there is no selection
   * rectangle to draw (MultiSelection) and no note to move. A click that barely
   * moves stays a click (a note's link, its selection).
   */
  attachViewOnlyMousePan(t) {
    this._viewOnlyMouse || (this._viewOnlyMouse = (e) => {
      if (e.button !== 0 || !this.pansByTouch() || !this.slate?.isReadOnly?.() || this.slate?.viewOnlyMoverAt?.(e.target)) return;
      let o = { x: e.clientX, y: e.clientY }, i = !1;
      const s = (a) => {
        const c = a.clientX - o.x, l = a.clientY - o.y;
        if (!i && Math.hypot(c, l) < 4) return;
        a.preventDefault(), i || (i = !0, this.canvas.dispatch("panStart", { event: a }));
        const d = this.canvas.viewbox(), h = t.getBoundingClientRect(), u = d.width / (h.width || d.width), f = { x: d.x - c * u, y: d.y - l * u, width: d.width, height: d.height };
        o = { x: a.clientX, y: a.clientY }, this.canvas.dispatch("panning", { box: f, event: a }).defaultPrevented || this.canvas.viewbox(f.x, f.y, f.width, f.height);
      }, r = (a) => {
        document.removeEventListener("mousemove", s), document.removeEventListener("mouseup", r), i && this.canvas.dispatch("panEnd", { event: a });
      };
      document.addEventListener("mousemove", s), document.addEventListener("mouseup", r);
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
      const o = this.canvas.viewbox(), i = t.getBoundingClientRect(), s = i.width || o.width, r = o.width / s;
      if (e.ctrlKey || e.metaKey) {
        const a = Math.exp(-e.deltaY * 25e-4), c = this.options.zoomMin ?? 0.1, l = this.options.zoomMax ?? 10;
        let h = s / o.width * a;
        h = Math.max(c, Math.min(l, h));
        const u = s / h, f = o.height / o.width * u, p = e.clientX - i.left, m = e.clientY - i.top, g = o.x + p * r, y = o.y + m * (o.height / i.height || r), b = g - p / s * u, _ = y - m / (i.height || s) * f;
        this.canvas.viewbox(b, _, u, f);
      } else
        this.canvas.viewbox(
          o.x + e.deltaX * r,
          o.y + e.deltaY * r,
          o.width,
          o.height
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
    const o = document.createElement("button");
    o.textContent = "−", o.title = "Zoom Out", o.addEventListener("click", () => this.zoomOut()), this.controlsContainer.appendChild(o);
    const i = document.createElement("button");
    i.textContent = "⟲", i.title = "Reset View", i.addEventListener("click", () => this.reset()), this.controlsContainer.appendChild(i), this.slate.element.appendChild(this.controlsContainer);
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
    const t = this.getViewportSize(), e = this.canvas.viewbox() || { x: 0, y: 0, width: t.w, height: t.h }, o = (e.x || 0) + (e.width || t.w) / 2, i = (e.y || 0) + (e.height || t.h) / 2;
    this.canvas.viewbox(o - t.w / 2, i - t.h / 2, t.w, t.h), this.fit();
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
    let e = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
    for (const w of t) {
      const v = w.options.x ?? 0, x = w.options.y ?? 0, S = w.options.width ?? 100, k = w.options.height ?? 60;
      e = Math.min(e, v), o = Math.min(o, x), i = Math.max(i, v + S), s = Math.max(s, x + k);
    }
    if (!isFinite(e)) return;
    const r = 50, a = this.getViewportSize(), c = a.w / a.h, l = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
    let d = e, h = o, u = i, f = s, p = 0, m = 0, g = 0, y = 0, b = 1;
    for (let w = 0; w < (l.length ? 4 : 1); w++) {
      d = e, h = o, u = i, f = s;
      for (const C of l) {
        let M = null;
        try {
          M = C.box(b);
        } catch {
          M = null;
        }
        !M || ![M.x, M.y, M.width, M.height].every(Number.isFinite) || (d = Math.min(d, M.x), h = Math.min(h, M.y), u = Math.max(u, M.x + M.width), f = Math.max(f, M.y + M.height));
      }
      g = u - d, y = f - h;
      const v = g + r * 2, x = y + r * 2, S = v / x;
      p = v, m = x, S > c ? m = p / c : p = m * c, p < a.w && (p = a.w, m = a.h);
      const k = a.w / p;
      if (Math.abs(k - b) < 5e-3) break;
      b = k;
    }
    const _ = d + g / 2, A = h + y / 2;
    this.canvas.viewbox(
      _ - p / 2,
      A - m / 2,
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
  fitWidth(t, e = 16, o = 1) {
    if (!this.isEnabled) return;
    const i = this.getViewportSize(), s = Math.min(o > 0 ? o : 1, this.options.zoomMax ?? 10), r = Math.max(i.w / s, t.width + e * 2), a = i.h / i.w * r, c = t.x + t.width / 2 - r / 2, l = t.height + e * 2 <= a ? t.y + t.height / 2 - a / 2 : t.y - e;
    this.canvas.viewbox(c, l, r, a);
  }
  center() {
    if (!this.isEnabled) return;
    const t = this.slate?.nodes?.allNodes, e = this.canvas.viewbox();
    if (!t || t.length === 0) return;
    let o = 1 / 0, i = 1 / 0, s = -1 / 0, r = -1 / 0;
    for (const l of t) {
      const d = l.options.x ?? 0, h = l.options.y ?? 0, u = l.options.width ?? 100, f = l.options.height ?? 60;
      o = Math.min(o, d), i = Math.min(i, h), s = Math.max(s, d + u), r = Math.max(r, h + f);
    }
    if (!isFinite(o)) return;
    const a = (o + s) / 2, c = (i + r) / 2;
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
      clearTimeout(this._shadowsBack), this.canvas.node?.removeAttribute?.(vo), this.removeZoomControls(), this.isEnabled = !1;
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
class kd {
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
      const o = e.target;
      if (!(o === t.node || o?.tagName === "svg") || e.pointerType === "touch" && this.slate.panZoom?.pansByTouch?.()) return;
      const s = this.getSvgPoint(e);
      s && (this.startPoint = s, this.isSelecting = !0, this.selectionRect = t.rect(0, 0).move(s.x, s.y).fill({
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
    const o = Math.min(this.startPoint.x, e.x), i = Math.min(this.startPoint.y, e.y), s = Math.abs(e.x - this.startPoint.x), r = Math.abs(e.y - this.startPoint.y);
    this.selectionRect.move(o, i).size(s, r);
  }
  onSelectUp(t) {
    if (this.detachWindowHandlers(), !this.isSelecting || !this.startPoint) {
      this.cancelSelection();
      return;
    }
    const e = this.getSvgPoint(t);
    if (e) {
      const o = Math.min(this.startPoint.x, e.x), i = Math.min(this.startPoint.y, e.y), s = Math.abs(e.x - this.startPoint.x), r = Math.abs(e.y - this.startPoint.y);
      s > 5 && r > 5 && this.selectNodesInRect(o, i, s, r, t.shiftKey);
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
  selectNodesInRect(t, e, o, i, s) {
    const r = [], a = this.slate.nodes.allNodes;
    for (const c of a)
      try {
        const l = c.options, d = l.x ?? 0, h = l.y ?? 0, u = l.width ?? 0, f = l.height ?? 0;
        d < t + o && d + u > t && h < e + i && h + f > e && r.push(c);
      } catch {
      }
    r.length > 0 && (this.slate.selectNodes(r, s), this.slate._rubberBandSelectedAt = Date.now(), console.log(
      "MULTISELECT_DEBUG: Selected",
      r.length,
      "nodes in rectangle"
    ));
  }
  // ─── Helpers ─────────────────────────────────────────────────────
  getSvgPoint(t) {
    try {
      const o = this.slate.canvas.node, i = o.createSVGPoint();
      i.x = t.clientX, i.y = t.clientY;
      const s = i.matrixTransform(o.getScreenCTM().inverse());
      return { x: s.x, y: s.y };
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
    const o = this.slate.getSelectedNodes().filter(
      (i) => !this.slate.governanceOf?.(i)
    );
    for (const i of o) {
      const s = (i.options.x || 0) + t, r = (i.options.y || 0) + e;
      i.position(s, r);
    }
  }
}
class Cd {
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
    const o = this.options.gridSize;
    return {
      x: Math.round(t / o) * o,
      y: Math.round(e / o) * o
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
    const t = this.slate.canvas, e = t.viewbox(), o = this.options.gridSize, i = this.options.gridColor, s = this.options.gridOpacity, r = Math.floor(e.x / o) * o - o * 5, a = Math.floor(e.y / o) * o - o * 5, c = e.x + e.width + o * 5, l = e.y + e.height + o * 5;
    this.gridGroup = t.group().attr("pointer-events", "none");
    for (let d = r; d <= c; d += o)
      this.gridGroup.line(d, a, d, l).stroke({ color: i, width: 0.5, opacity: s });
    for (let d = a; d <= l; d += o)
      this.gridGroup.line(r, d, c, d).stroke({ color: i, width: 0.5, opacity: s });
    this.gridGroup.back();
  }
}
const Tw = "http://www.w3.org/2000/svg", Nw = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828" }), fc = { ripple: 520, pulse: 420, glow: 1100, shake: 380 }, Ow = "data-sb-effect";
function Rw(n, t, e, o, i, s) {
  const r = n.ownerDocument;
  if (!r?.createElementNS) return null;
  const a = r.createElementNS(Tw, "rect");
  return a.setAttribute(Ow, s), a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(Math.max(1, t))), a.setAttribute("height", String(Math.max(1, e))), a.setAttribute("rx", String(o)), a.setAttribute("fill", s === "glow" ? "none" : i), a.setAttribute("fill-opacity", s === "glow" ? "0" : "0.22"), a.setAttribute("stroke", i), a.setAttribute("stroke-width", s === "glow" ? "4" : "3"), a.setAttribute("pointer-events", "none"), a.setAttribute("aria-hidden", "true"), a.style && Object.assign(a.style, { transformBox: "fill-box", transformOrigin: "center" }), n.appendChild(a), a;
}
function Iw(n, t, e = {}) {
  const o = n?.svgGroup?.node;
  if (!o || typeof o.appendChild != "function" || !(t in fc)) return !1;
  const i = No(), s = Number(n?.options?.width) || 0, r = Number(n?.options?.height) || 0;
  if (s <= 0 || r <= 0) return !1;
  const a = Math.min(Number(n?.options?.borderRadius) || 6, Math.min(s, r) / 2), c = Math.min(2400, Math.max(120, e.duration ?? fc[t])), l = e.color ?? Nw[t];
  if (t === "shake") {
    if (i) return !1;
    const p = o;
    if (typeof p.animate != "function") return !1;
    try {
      p.animate(
        [{ translate: "0 0" }, { translate: "-6px 0" }, { translate: "5px 0" }, { translate: "-3px 0" }, { translate: "2px 0" }, { translate: "0 0" }],
        { duration: c, easing: "ease-out" }
      );
    } catch {
      return !1;
    }
    return !0;
  }
  const d = Rw(o, s, r, a, l, t);
  if (!d) return !1;
  const h = () => d.remove(), u = d.animate;
  if (i || typeof u != "function")
    return d.setAttribute("fill-opacity", "0"), setTimeout(h, Math.min(c, 900)), !0;
  const f = t === "glow" ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }] : t === "pulse" ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }] : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
  try {
    const p = u.call(d, f, { duration: c, easing: "cubic-bezier(.2,.7,.3,1)" });
    p && "onfinish" in p && (p.onfinish = h);
  } catch {
  }
  return setTimeout(h, c + 80), !0;
}
function Ed(n, t) {
  return n !== "designTools" || t <= Da ? null : `The file is ${(t / 1048576).toFixed(1)} MB, over the ${Da / 1048576} MB design tools take; it may not import.`;
}
const Md = (n) => yi(n) !== "canvas" || !!n.a11y || !!n.embedFonts?.length;
function yi(n) {
  return Oy.includes(n.mode) ? n.mode : "canvas";
}
const de = "http://www.w3.org/2000/svg", Hs = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))$/i;
function Pw(n, t) {
  const e = (n.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
  if (e.length !== 4 || !e.every(Number.isFinite)) return;
  n.querySelector("rect[data-background-grain]")?.remove();
  const o = n.ownerDocument, i = String(t?.backgroundColor || "").trim();
  let s = null;
  if (Hs.test(i) && !/^(#fff(fff)?|white|transparent)$/i.test(i) && !t?.backgroundImage) {
    n.querySelector("rect[data-background]")?.remove();
    const c = pc(o, e);
    c.setAttribute("data-background", ""), c.setAttribute("fill", i);
    let l = null;
    const d = Lw(t);
    if (t?.backgroundColorAsGradient && d.length > 1) {
      const h = t.backgroundGradientType === "radial", u = o.createElementNS(de, h ? "radialGradient" : "linearGradient");
      u.setAttribute("id", "sb-export-background");
      const f = Number(t.backgroundGradientAngle);
      if (!h && t.backgroundGradientAngle != null && Number.isFinite(f)) {
        const p = f * Math.PI / 180, [m, g] = [Math.sin(p) / 2, -Math.cos(p) / 2], y = (b) => String(Math.round(b * 1e3) / 1e3);
        u.setAttribute("x1", y(0.5 - m)), u.setAttribute("y1", y(0.5 - g)), u.setAttribute("x2", y(0.5 + m)), u.setAttribute("y2", y(0.5 + g));
      } else if (!h) {
        const p = t.backgroundGradientStrategy;
        u.setAttribute("x2", p === "vertical" ? "0" : "1"), u.setAttribute("y2", p === "horizontal" ? "0" : "1");
      }
      for (const { offset: p, color: m, opacity: g } of d) {
        const y = o.createElementNS(de, "stop");
        y.setAttribute("offset", String(p)), y.setAttribute("stop-color", m), g !== void 0 && g < 1 && y.setAttribute("stop-opacity", String(g)), u.appendChild(y);
      }
      l = o.createElementNS(de, "defs"), l.appendChild(u), n.insertBefore(l, n.firstChild), c.setAttribute("fill", "url(#sb-export-background)");
    }
    n.insertBefore(c, l ? l.nextSibling : n.firstChild), s = c;
  }
  const r = t?.backgroundGrain, a = Number(r?.opacity);
  if (r && Number.isFinite(a) && a > 0) {
    const c = (m, g, y, b) => typeof m == "number" && Number.isFinite(m) ? Math.min(Math.max(m, g), y) : b, l = o.createElementNS(de, "filter");
    l.setAttribute("id", "sb-export-grain"), l.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((m, g) => l.setAttribute(m, String(e[g])));
    const d = o.createElementNS(de, "feTurbulence");
    d.setAttribute("type", "fractalNoise"), d.setAttribute("baseFrequency", String(c(r.frequency, 0.2, 2, 0.9))), d.setAttribute("numOctaves", "2"), d.setAttribute("seed", String(Math.round(c(r.seed, 0, 9999, 1)))), d.setAttribute("stitchTiles", "stitch");
    const h = o.createElementNS(de, "feColorMatrix");
    h.setAttribute("type", "saturate"), h.setAttribute("values", "0"), l.append(d, h);
    const u = o.createElementNS(de, "defs");
    u.appendChild(l);
    const f = pc(o, e);
    f.setAttribute("data-background-grain", ""), f.setAttribute("filter", "url(#sb-export-grain)"), f.setAttribute("opacity", String(Math.min(a, 0.3))), f.setAttribute("pointer-events", "none");
    const p = s ? s.nextSibling : n.firstChild;
    n.insertBefore(u, p), n.insertBefore(f, u.nextSibling);
  }
}
function Dw(n) {
  n.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function pc(n, t) {
  const e = n.createElementNS(de, "rect");
  return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function Lw(n) {
  const t = Array.isArray(n?.backgroundGradientStops) ? n.backgroundGradientStops.filter((o) => o && Hs.test(String(o.color).trim()) && Number.isFinite(o.offset)).map((o) => ({ offset: Math.min(Math.max(o.offset, 0), 1), color: String(o.color).trim(), ...Number.isFinite(o.opacity) ? { opacity: Math.min(Math.max(o.opacity, 0), 1) } : {} })) : [];
  if (t.length > 1) return t;
  const e = Array.isArray(n?.backgroundGradientColors) ? n.backgroundGradientColors.filter((o) => Hs.test(String(o))) : [];
  return e.map((o, i) => ({ offset: i / (e.length - 1), color: o }));
}
const Fi = "data-export-omit", $w = "data-export-never";
function zw(n) {
  const t = n.nodes?.allNodes ?? [];
  if (typeof n.governanceOf != "function" || t.length === 0) return [];
  const e = /* @__PURE__ */ new Set();
  for (const s of t)
    n.governanceOf(s)?.capabilities?.exportable === !1 && e.add(s.id);
  if (e.size === 0) return [];
  const o = [], i = (s) => {
    s && typeof s.setAttribute == "function" && o.push(s);
  };
  for (const s of t) {
    e.has(s.id) && i(s.svgGroup?.node);
    for (const r of s.connector?.getConnections?.() ?? []) {
      if (!e.has(s.id) && !e.has(r?.target?.id)) continue;
      const a = r.connectable;
      i(a?.connector?.node), i(a?.hitArea?.node), i(a?.label?.node), i(a?.labelBg?.node);
    }
  }
  return o;
}
function Bw(n, t, e) {
  const o = Array.from(t.querySelectorAll("g[data-board-chrome]"));
  if (!o.length) return [];
  const i = n?.boardChromes instanceof Set ? Array.from(n.boardChromes) : [], s = [];
  for (const r of o) {
    if (r.hasAttribute("data-board-badges")) continue;
    const a = r.getAttribute("data-board-scope") ?? "main", c = o.find((d) => d.hasAttribute("data-board-badges") && (d.getAttribute("data-board-scope") ?? "main") === a) ?? null, l = i.find((d) => d.scope === a && !d.draft);
    if (e || !l || r.hasAttribute("data-workshop-draft")) {
      r.remove(), c?.remove();
      continue;
    }
    try {
      l.paintPlain(r, c);
      const d = l.plainBox();
      d && [d.x, d.y, d.width, d.height].every(Number.isFinite) && s.push(d);
    } catch {
      r.remove(), c?.remove();
    }
  }
  return s;
}
function Wr(n, t = {}, e) {
  return qr(n, t, [], e);
}
function qr(n, t, e, o, i) {
  const s = n.canvas;
  if (!s) {
    const a = "";
    return o?.(a), a;
  }
  const r = zw(n);
  try {
    for (const m of r) m.setAttribute(Fi, "");
    let a;
    try {
      a = s.node.cloneNode(!0);
    } finally {
      for (const m of r) m.removeAttribute(Fi);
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
      "[data-sb-effect]",
      // a ripple or glow playing on a note (core/effects): transient, never part of the slate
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
      ".media-note-open",
      // a shown gamma's "Open in Gamma" button (its caption names the address)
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
      `[${$w}]`,
      // Notes left out of exports by their host, and their lines.
      `[${Fi}]`
    ];
    for (const m of c)
      a.querySelectorAll(m).forEach((y) => y.remove());
    const l = Bw(n, a, !!(t.backgroundOnly || t.nodes));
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
    const d = t.frame, h = !!(d && [d.x, d.y, d.width, d.height].every(Number.isFinite) && d.width > 0 && d.height > 0);
    if (h) {
      a.setAttribute("viewBox", `${d.x} ${d.y} ${d.width} ${d.height}`);
      const m = t.size && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.width) && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.height) ? t.size : null;
      a.setAttribute("width", m ? m.width : String(d.width)), a.setAttribute("height", m ? m.height : String(d.height)), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
    }
    if (!h) try {
      const m = a.querySelectorAll("[data-node-id]");
      if (m.length > 0) {
        let y = 1 / 0, b = 1 / 0, _ = -1 / 0, A = -1 / 0;
        for (const w of Array.from(m)) {
          const v = w.getAttribute("data-node-id"), S = n.nodes?.one?.(v)?.options;
          if (!S) continue;
          const k = S.x || 0, C = S.y || 0, M = S.width || 0, O = S.height || 0, I = Number(
            typeof S.rotate == "object" ? S.rotate?.rotationAngle : S.rotate
          ) || 0;
          if (I) {
            const R = k + M / 2, E = C + O / 2, T = I * Math.PI / 180, P = Math.cos(T), N = Math.sin(T);
            for (const [D, G] of [
              [k, C],
              [k + M, C],
              [k + M, C + O],
              [k, C + O]
            ]) {
              const H = D - R, F = G - E, B = R + H * P - F * N, z = E + H * N + F * P;
              y = Math.min(y, B), b = Math.min(b, z), _ = Math.max(_, B), A = Math.max(A, z);
            }
          } else
            y = Math.min(y, k), b = Math.min(b, C), _ = Math.max(_, k + M), A = Math.max(A, C + O);
        }
        for (const w of l)
          y = Math.min(y, w.x), b = Math.min(b, w.y), _ = Math.max(_, w.x + w.width), A = Math.max(A, w.y + w.height);
        if (isFinite(y) && _ > y) {
          const w = _ - y + 80, v = A - b + 40 * 2;
          a.setAttribute(
            "viewBox",
            `${y - 40} ${b - 40} ${w} ${v}`
          ), a.setAttribute("width", String(Math.round(w))), a.setAttribute("height", String(Math.round(v))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
        }
      }
    } catch {
    }
    t.noBackground ? Dw(a) : Pw(a, n.options?.containerStyle);
    const u = yi(t);
    if (u !== "canvas" || t.a11y) {
      const m = $b();
      m ? m.finishForMode(n, a, { mode: u, embedFonts: t.embedFonts, a11y: t.a11y, keepRoles: t.keepRoles }, e) : e.push(`The ${u} export is not loaded yet, so this is the canvas as drawn: call loadExportModes() first, or use exportSVGFile.`);
    }
    i?.(a);
    let p = new XMLSerializer().serializeToString(a);
    return p = `<?xml version="1.0" encoding="UTF-8"?>
` + p, o?.(p), p;
  } catch (a) {
    console.error("EXPORT_DEBUG: SVG export failed:", a);
    const c = "";
    return o?.(c), c;
  }
}
const mc = typeof TextEncoder < "u" ? new TextEncoder() : null, Td = (n) => mc ? mc.encode(n).length : unescape(encodeURIComponent(n)).length;
function Gw(n, t = {}) {
  let e = [];
  return qr(n, { ...t, mode: "canvas", a11y: void 0, embedFonts: void 0 }, [], void 0, (o) => {
    e = jo(o);
  }), e;
}
function Nd(n, t = {}) {
  const e = [], o = qr(n, t, e), i = Td(o), s = Ed(yi(t), i);
  return s && e.push(s), { svg: o, bytes: i, warnings: e };
}
async function Fw(n, t = {}) {
  const { inlineImages: e, ...o } = t;
  Md(o) && await Ir();
  const i = Nd(n, o);
  if (!e || !i.svg || !Zo(i.svg)) return i;
  const s = await Xr(i.svg), r = Td(s), a = i.warnings.filter((l) => !/linked, not embedded/.test(l) && !/^The file is .* MB/.test(l));
  Zo(s) && a.push("Some pictures could not be read and stay linked, not embedded.");
  const c = Ed(yi(o), r);
  return c && a.push(c), { svg: s, bytes: r, warnings: a };
}
const Hi = Object.freeze({ pictures: 40, bytes: 8 * 1024 * 1024, timeoutMs: 5e3 });
function Zo(n) {
  return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(n);
}
async function Xr(n, t = globalThis.fetch) {
  if (!t || typeof FileReader > "u") return n;
  const e = /(<image\b[^>]*?\s(?:xlink:)?href=")([^"]+)(")/g, o = /* @__PURE__ */ new Set();
  for (const a of n.matchAll(e)) {
    const c = a[2].replace(/&amp;/g, "&");
    !/^data:/i.test(c) && o.size < Hi.pictures && o.add(c);
  }
  if (!o.size) return n;
  const i = typeof document < "u" ? document.baseURI : void 0, s = async (a) => {
    let c;
    try {
      c = new URL(a, i);
    } catch {
      return null;
    }
    if (c.protocol !== "https:" && c.protocol !== "http:") return null;
    const l = typeof AbortController < "u" ? new AbortController() : null, d = setTimeout(() => l?.abort(), Hi.timeoutMs);
    try {
      const h = await t(c.href, { mode: "cors", credentials: "omit", signal: l?.signal });
      if (!h.ok) return null;
      const u = await h.blob();
      return !u.size || u.size > Hi.bytes || !/^image\//.test(u.type) ? null : await new Promise((f) => {
        const p = new FileReader();
        p.onload = () => f(typeof p.result == "string" ? p.result : null), p.onerror = () => f(null), p.readAsDataURL(u);
      });
    } catch {
      return null;
    } finally {
      clearTimeout(d);
    }
  }, r = /* @__PURE__ */ new Map();
  return await Promise.all([...o].map(async (a) => {
    const c = await s(a);
    c && r.set(a, c);
  })), r.size ? n.replace(e, (a, c, l, d) => {
    const h = r.get(l.replace(/&amp;/g, "&"));
    return h ? `${c}${h}${d}` : a;
  }) : n;
}
async function Od(n, t = {}, e) {
  const o = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
  Md({ ...t, mode: o }) && await Ir();
  const i = Wr(n, { ...t, mode: o, size: void 0 }), s = i && Zo(i) ? await Xr(i) : i;
  if (!s) {
    const a = t.asBinary ? new Blob() : "";
    return e?.(a), a;
  }
  const r = t.scale || 2;
  try {
    const a = n.canvas;
    let c, l;
    const d = s.match(
      /viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.\-]+)\s+([\d.\-]+)"/
    );
    if (d)
      c = parseFloat(d[1]), l = parseFloat(d[2]);
    else {
      const b = a.viewbox();
      c = b.width, l = b.height;
    }
    const h = c * r, u = l * r, f = document.createElement("canvas");
    f.width = h, f.height = u;
    const p = f.getContext("2d");
    t.alpha || (p.fillStyle = n.options.containerStyle?.backgroundColor || "#ffffff", p.fillRect(0, 0, h, u));
    const m = new Image(), g = new Blob([s], {
      type: "image/svg+xml;charset=utf-8"
    }), y = URL.createObjectURL(g);
    return new Promise((b, _) => {
      m.onload = () => {
        if (p.drawImage(m, 0, 0, h, u), URL.revokeObjectURL(y), t.asBinary)
          f.toBlob(
            (A) => {
              const w = A || new Blob();
              e?.(w), b(w);
            },
            "image/png"
          );
        else {
          const A = f.toDataURL("image/png"), w = t.base64 ? A.split(",")[1] : A;
          e?.(w), b(w);
        }
      }, m.onerror = (A) => {
        URL.revokeObjectURL(y), console.error("EXPORT_DEBUG: PNG rendering failed:", A);
        const w = t.asBinary ? new Blob() : "";
        e?.(w), b(w);
      }, m.src = y;
    });
  } catch (a) {
    console.error("EXPORT_DEBUG: PNG export failed:", a);
    const c = t.asBinary ? new Blob() : "";
    return e?.(c), c;
  }
}
const Hw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  exportPNG: Od,
  exportSVG: Wr,
  exportSVGFile: Fw,
  exportSVGReport: Nd,
  fontsUsed: Gw,
  hasOutsidePictures: Zo,
  inlinePictures: Xr,
  loadExportModes: Ir
}, Symbol.toStringTag, { value: "Module" })), jw = /* @__PURE__ */ new Set([4401, 4403]);
function Uw(n) {
  try {
    let t = n.replace(/-/g, "+").replace(/_/g, "/");
    for (; t.length % 4; ) t += "=";
    const e = globalThis.atob, o = e ? e(t) : globalThis.Buffer?.from(t, "base64").toString("binary");
    if (typeof o != "string") return null;
    const i = Uint8Array.from(o, (s) => s.charCodeAt(0));
    return new TextDecoder().decode(i);
  } catch {
    return null;
  }
}
function Yw(n) {
  if (typeof n != "string" || !n) return null;
  const t = n.indexOf(".");
  if (t <= 0) return null;
  const e = Uw(n.slice(0, t));
  if (!e) return null;
  try {
    const o = JSON.parse(e);
    return !o || typeof o != "object" || o.v !== 2 ? null : {
      v: 2,
      room: typeof o.room == "string" ? o.room : void 0,
      // Anything but an explicit write grant is read: the relay enforces the same.
      role: o.role === "write" ? "write" : "read",
      exp: typeof o.exp == "number" && Number.isFinite(o.exp) ? o.exp : void 0
    };
  } catch {
    return null;
  }
}
function gc(n) {
  const t = n && typeof n == "object" ? n : {};
  if (typeof t.token == "string" && t.token) {
    const o = Yw(t.token), i = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : o?.exp ?? null;
    return {
      params: { token: t.token },
      // A token the engine cannot read is still sent (the relay decides), but grants
      // nothing here: the screen stays read-only until a readable write token arrives.
      role: o?.role ?? "read",
      exp: i,
      kind: "token"
    };
  }
  const e = {};
  for (const [o, i] of Object.entries(t))
    o === "token" || o === "exp" || i != null && (e[o] = String(i));
  return {
    params: e,
    // Legacy credentials carry no role: the relay lets them write, as before.
    role: "write",
    exp: null,
    kind: Object.keys(e).length ? "legacy" : "none"
  };
}
function Ww(n) {
  if (!n || typeof n != "object") return null;
  const t = n, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
  return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function ke(n, t) {
  if (n.t !== t.t) return n.t - t.t;
  if (n.c !== t.c) return n.c - t.c;
  const e = n.k ?? "", o = t.k ?? "";
  return e < o ? -1 : e > o ? 1 : 0;
}
const ue = "onSlateReplaced", yc = /* @__PURE__ */ new Set([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onMouseMoved"
]);
function $n(n, t) {
  return {
    t: typeof t.timestamp == "number" ? t.timestamp : 0,
    c: typeof t.clientID == "number" ? t.clientID : 0,
    k: n
  };
}
function bc(n) {
  if (n.type !== "addRelationship" && n.type !== "removeRelationship") return null;
  const t = n.data?.id;
  return typeof t == "string" && t ? t : null;
}
const wc = (n, t) => ke($n(n.key, n.pkg), $n(t.key, t.pkg)), fe = "onNoteTraded", qw = 5e3, ji = (n) => "trade:" + n;
function xo(n, t) {
  if (!n || n.type === ue || n.type === fe) return n;
  const e = n.data;
  if (!e || typeof e != "object") return n;
  if (Array.isArray(e)) {
    const r = e.filter((a) => a?.id !== t);
    return r.length === e.length ? n : r.length ? { ...n, data: r } : null;
  }
  const o = n.type === "onNodeAdded" && e.options && !e.nodeOptions;
  if (e.id === t && !o) return null;
  let i = e;
  for (const r of ["nodeOptions", "nodes"]) {
    const a = i[r];
    if (Array.isArray(a)) {
      const c = a.filter((l) => l?.id !== t);
      c.length !== a.length && (i = { ...i, [r]: c });
    } else a && typeof a == "object" && a.id === t && (i = { ...i, [r]: [] });
  }
  return i === e ? n : ["nodeOptions", "nodes"].every((r) => !Array.isArray(i[r]) || i[r].length === 0) && !o ? null : { ...n, data: i };
}
const Xw = 2 * 60 * 1e3, vc = 60 * 1e3, xc = 3, _c = 30 * 1e3;
function Vw(n, t) {
  const e = /* @__PURE__ */ new Set(["set", "delete", "clear"]);
  return new Proxy(n, {
    get(o, i) {
      if (typeof i == "string" && e.has(i) && !t())
        return () => {
        };
      const s = Reflect.get(o, i, o);
      return typeof s == "function" ? s.bind(o) : s;
    }
  });
}
function Zw(n) {
  const t = globalThis.WebSocket;
  return typeof t != "function" ? null : class extends t {
    set onmessage(o) {
      super.onmessage = o ? (i) => typeof i.data == "string" ? n(i.data) : o.call(this, i) : null;
    }
    get onmessage() {
      return super.onmessage;
    }
  };
}
const Ui = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), Sc = "node-order";
class Rd {
  constructor(t, e = {}) {
    this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = gc(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this._relayRefusedSaid = !1, this.slate = t, this.options = {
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
      if (this.refreshFn() && !this.relayGaveUp && this.authFailures < xc) {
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
      ), o = this.options.WebsocketProvider || (await import(
        /* @vite-ignore */
        "y-websocket"
      )).WebsocketProvider;
      if (!this.slate?.options) return;
      this.doc = new e.Doc(), this.clientID = this.doc.clientID;
      let i;
      const s = this.slate.options.events?.onInitCollaboration;
      if (s)
        try {
          i = await s(this.clientID.toString()) || void 0;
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
      i && (this.userBaseData = i, i.websocketUrl && (this.options.wsUrl = i.websocketUrl), i.websocketParams && (this.options.wsParams = i.websocketParams), typeof i.refreshWebsocketParams == "function" && (this.options.refreshWebsocketParams = i.refreshWebsocketParams), i.userName && (this.options.userName = i.userName), i.color && (this.options.userColor = i.color), i.personKey && (this.options.personKey = String(i.personKey))), this.useCredentials(this.options.wsParams), this.collabMap = Vw(this.doc.getMap("collabPackages"), () => this.canWriteRoom()), this.collabMap.observe((c) => {
        c.transaction.local || this.applyRemoteChanges(c.keysChanged);
      });
      const r = Zw((c) => this.relayRefused(c));
      this.provider = new o(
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
          removed: d
        }) => {
          const h = Date.now();
          for (const u of c) this._cursorLastSeen.set(u, h);
          for (const u of l) this._cursorLastSeen.set(u, h);
          for (const u of d) this._cursorLastSeen.delete(u);
        }
      ), this.setupCursorTracking(), this.getCollabUsers().length > 0 && a(), this.provider.on("status", (c) => {
        this.isConnected = c.status === "connected", c.status !== "connected" && (this.synced = !1), c.status !== "connected" && this.clearRemoteCursors(), this.options.onStatusChange?.(c.status);
      }), this.provider.on("sync", (c) => this.roomSynced(c)), this.provider.synced && this.roomSynced(!0), this._cursorSweepTimer = setInterval(() => {
        this.slate?.canvas && this.awareness && this.renderRemoteCursors(this.getCollabUsers());
      }, 4e3), console.log(
        "COLLAB_DEBUG: Initialized collaboration for room",
        this.options.roomName,
        "clientID:",
        this.clientID
      );
    } catch (e) {
      const o = e;
      o.code === "MODULE_NOT_FOUND" || o.message?.includes("Cannot find module") ? console.warn(
        "COLLAB_DEBUG: yjs/y-websocket not installed. Collaboration disabled.",
        "Install with: npm install yjs y-websocket"
      ) : console.error("COLLAB_DEBUG: Failed to initialize collaboration:", o);
    }
  }
  /**
   * Execute collab packages locally (from Invoker).
   */
  invoke(t) {
    const e = Array.isArray(t) ? t : [t];
    for (const o of e)
      this.slate.screenGovernedPackage?.(o.type, o.data) !== null && (this.exe(o), this.slate.recordUndoFor?.(o.type));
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
    const e = (Array.isArray(t) ? t : [t]).flatMap((o) => {
      const i = this.slate.screenGovernedPackage?.(o.type, o.data);
      if (i === null) return [];
      const s = i === void 0 || i === o.data ? o : { ...o, data: i };
      if (Ui.has(s.type) && !Array.isArray(s.data?.order)) {
        const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
        return [{ ...s, data: { ...s.data, order: r } }];
      }
      return [s];
    });
    if (this.collabMap && this.canWriteRoom())
      for (const o of e) {
        for (const a of this.fromRecord) xo(o, a) !== o && this.fromRecord.delete(a);
        for (const a of this.staleTradesIn(o)) this.tellRoomOfTrade(a);
        const i = `${o.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        if (o.type === ue) {
          const a = this.tick(), c = [...this.ownTrades.keys()], l = c.length && o.data && typeof o.data == "object" ? { ...o.data, held: c } : o.data, d = { ...o, data: l, clientID: this.clientID, timestamp: a }, h = () => {
            this.pruneBeforeSlateReplacement(), this.collabMap.set(i, d);
          };
          this.doc ? this.doc.transact(h) : h(), this.adoptBaseline({ t: a, c: this.clientID, k: i }), this.run(async () => {
            const u = this.beforeRemote();
            await this.dropRoomCards(new Set(c)), this.afterRemote(u);
          });
          continue;
        }
        o.type === "onLinePropertiesChanged" && this.pruneSupersededLineProperty(o.data);
        const s = { ...o, clientID: this.clientID, timestamp: this.tick() }, r = bc(o);
        if (r && this.lineStamps.set(r, { t: s.timestamp, c: this.clientID, k: i }), o.type === "onNodeTextChanged" && typeof o.data?.text == "string" ? this.storeNodeText(i, s) : Ui.has(o.type) ? this.storeNodeOrder(s) : this.collabMap.set(i, s), o.type === "onNodeDeleted") {
          const a = o.data?.id;
          a != null && this.pruneNodePackages(a);
        }
      }
    else
      console.log(
        "COLLAB_DEBUG: send() before collab init — emitting locally only"
      );
    for (const o of e)
      this.slate.emitSlateChange?.(o.type, o.data);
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
    const e = [], o = /* @__PURE__ */ new Set();
    let i = !1;
    for (const a of t) {
      const c = this.collabMap.get(a);
      if (c) {
        if (this.sawTime(c.timestamp), c.type === ue) {
          i = !0;
          continue;
        }
        c.type !== fe && (e.push({ key: a, pkg: c }), c.type === "onNodeTextChanged" && typeof c.data?.text == "string" && o.add(c.data.id));
      }
    }
    if (i) {
      const a = this.newestReplacement(), c = this.knownBaseline();
      if (a && (!c || ke(a.stamp, c) > 0)) {
        this.run(() => this.rebuildFrom(a));
        return;
      }
      this.dropOlderReplacements(a);
    }
    if (e.length === 0) {
      this.scheduleTradeFix();
      return;
    }
    e.sort(wc);
    const s = this.latestLabels(o), r = e.some(({ pkg: a }) => !yc.has(a.type));
    this.run(() => {
      const a = r ? this.beforeRemote() : null, c = this.applyInOrder(e, s), l = () => {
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
    return t.size && this.collabMap.forEach((o, i) => {
      if (o.type !== "onNodeTextChanged" || typeof o.data?.text != "string" || !t.has(o.data.id)) return;
      const s = e.get(o.data.id), r = o.timestamp ?? 0;
      (!s || r > s.timestamp || r === s.timestamp && i > s.key) && e.set(o.data.id, { key: i, timestamp: r });
    }), new Map([...e].map(([o, i]) => [o, i.key]));
  }
  /**
   * Apply packages in the given order. Returns nothing when all of them could be
   * applied at once, or a promise when one had to wait for notes to be drawn or
   * for a document load to finish.
   */
  applyInOrder(t, e, o = 0, i = -1) {
    for (let s = o; s < t.length; s++) {
      if (!this.collabMap || !this.slate) return;
      const r = i === s ? null : this.slate.whenBuilt?.();
      if (r) return r.then(() => this.applyInOrder(t, e, s, s));
      const { key: a } = t[s];
      let { pkg: c } = t[s];
      const l = this.screenTraded(c);
      if (!l || this.staleLineChange(a, l)) continue;
      if (c = l, c.type === "onNodeTextChanged" && typeof c.data?.text == "string" && e.get(c.data.id) !== a) {
        const { text: h, ...u } = c.data;
        if (!Object.keys(u).some((f) => f !== "id")) continue;
        c = { ...c, data: u };
      }
      let d;
      try {
        d = this.applyRoomPackage(c);
      } catch (h) {
        console.warn("COLLAB_DEBUG: A package from the room could not be applied:", c.type, h);
      }
      if (d && typeof d.then == "function")
        return d.then(
          () => this.applyInOrder(t, e, s + 1),
          () => this.applyInOrder(t, e, s + 1)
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
    if (e && ke(t.stamp, e) <= 0) return;
    const o = !!this.baseline && this.baseline.c === this.clientID && this.clientID !== 0, i = this.hostChangeAt > 0 && Date.now() - this.hostChangeAt < qw, s = this.beforeRemote(), r = Array.isArray(t.pkg.data?.held) ? t.pkg.data.held : [], a = /* @__PURE__ */ new Map();
    for (const d of [...r, ...this.ownTrades.keys()]) {
      if (typeof d != "string" || a.has(d)) continue;
      const h = this.slate.nodes?.one?.(d);
      a.set(d, h ? ct(h.options) : null);
    }
    this.adoptBaseline(t.stamp), this.lineStamps.clear();
    try {
      await this.handleRemotePackage(t.pkg);
    } catch (d) {
      console.warn("COLLAB_DEBUG: The room's replacement could not be applied:", d);
    }
    if (!this.collabMap || !this.slate) return;
    this.adoptBaseline(t.stamp), this.dropOlderReplacements(t);
    for (const [d, h] of a) {
      const u = this.slate.nodes?.one?.(d);
      try {
        h && !u ? await this.handleRemotePackage({ type: "onNodeAdded", data: { id: d, nodeOptions: [{ ...h, id: d }] } }) : !h && u && await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: d, isComment: !1 } });
      } catch (f) {
        console.warn("COLLAB_DEBUG: A note whose trade is on its way could not be kept:", f);
      }
    }
    await this.dropRoomCards(new Set(a.keys()));
    const c = [], l = /* @__PURE__ */ new Set();
    this.collabMap.forEach((d, h) => {
      !d || d.type === ue || d.type === fe || (c.push({ key: h, pkg: d }), d.type === "onNodeTextChanged" && typeof d.data?.text == "string" && l.add(d.data.id));
    }), c.sort(wc), await this.applyInOrder(c, this.latestLabels(l)), await this.enforceStaleTrades(), this.afterRemote(s), this.scheduleTradeFix(), (o || i) && this.slate && this.slate.emitSlateChange?.(ue, { action: "superseded" });
  }
  /** Run a batch now if nothing from the room is still being applied, else after it. */
  run(t) {
    const e = () => {
      try {
        return t();
      } catch (s) {
        console.warn("COLLAB_DEBUG: Applying packages from the room failed:", s);
      }
    }, o = this.applying ? this.applying.then(e) : e();
    if (!o) return;
    const i = o.catch((s) => console.warn("COLLAB_DEBUG: Applying packages from the room failed:", s)).then(() => {
      this.applying === i && (this.applying = null);
    });
    this.applying = i;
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
    const o = () => {
      const i = (this.ownTrades.get(t) ?? 1) - 1;
      i > 0 ? this.ownTrades.set(t, i) : this.ownTrades.delete(t), this.scheduleTradeFix();
    };
    e.then(o, o);
  }
  /**
   * The slate handed its host a change (onSlateChanged), which the host saves. A whole-slate
   * replacement from someone else that this client rebuilds from soon after was not in that save:
   * the host is then handed the slate again, as rebuilt (see rebuildFrom).
   */
  noteHostChange(t) {
    yc.has(t) || (this.hostChangeAt = Date.now());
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
    const e = this.slate?.options, o = e?.collabTrades;
    !o || typeof o != "object" || !t && this.slate.isLoading?.() || (delete e.collabTrades, this.learnTrades(o.trades, o.through, !0));
  }
  learnTrades(t, e, o) {
    if (typeof e == "number" && e > this.tradesThrough && (this.tradesThrough = e), !t || typeof t != "object") return;
    const i = [];
    for (const [s, r] of Object.entries(t)) {
      if (!r || typeof r.r != "number" || r.as !== "card" && r.as !== "note") continue;
      const a = typeof r.id == "string" && r.id ? r.id : s, c = this.trades.get(a);
      if (!(c && c.r >= r.r))
        if (this.trades.set(a, r), this.tradeLines.set(a, r.as === "note" && Array.isArray(r.lines) ? r.lines.filter((l) => l && typeof l.id == "string") : []), o) {
          const l = this.slate?.nodes?.one?.(a);
          this.tradeTruth.set(a, l ? ct(l.options) : null), l && this.fromRecord.add(a);
        } else {
          const l = r.as === "note" ? r.note?.options : null;
          this.tradeTruth.set(a, l ? { ...l, id: a } : null), i.push(a);
        }
    }
    i.length && this.run(() => {
      const s = this.beforeRemote();
      return Promise.all(i.map((r) => this.enforceTrade(r))).then(() => this.afterRemote(s));
    }), this.scheduleTradeFix();
  }
  /** The newest trade of `id` the host told of is later than the one the room was told of. */
  staleTrade(t) {
    const e = this.trades.get(t);
    if (!e || !this.collabMap) return !1;
    const o = this.collabMap.get(ji(t));
    return (o?.type === fe && typeof o.data?.r == "number" ? o.data.r : 0) < e.r;
  }
  staleTradesIn(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || t?.type === fe || t?.type === ue) return [];
    const e = [];
    for (const o of this.trades.keys())
      xo(t, o) !== t && this.staleTrade(o) && e.push(o);
    return e;
  }
  /** The package less what it says about notes whose trade the room has not been told of. */
  screenTraded(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || !t) return t;
    let e = t;
    for (const o of this.trades.keys()) {
      if (!e) break;
      const i = xo(e, o);
      i !== e && this.staleTrade(o) && (e = i);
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
      const o = e.id, i = this.fromRecord.has(o) && !this.ownTrades.has(o) && !!this.slate?.nodes?.one?.(o);
      if (this.fromRecord.delete(o), i) {
        const s = this.handleRemotePackage({ type: "onNodeDeleted", data: { id: o, isComment: !1 } });
        if (s && typeof s.then == "function")
          return s.then(() => this.handleRemotePackage(t));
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
    this.collabMap.forEach((o) => {
      if (o?.type !== fe) return;
      const { trade: i, r: s } = o.data ?? {};
      if (typeof i != "string" || typeof s != "number" || t.has(i) || this.ownTrades.has(i)) return;
      const r = this.trades.get(i);
      if (r && r.r > s) return;
      (o.data.as ?? (r && r.r === s ? r.as : void 0)) === "card" && this.slate.nodes?.one?.(i) && e.push(i);
    });
    for (const o of e)
      try {
        await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: o, isComment: !1 } });
      } catch (i) {
        console.warn("COLLAB_DEBUG: A note the room's trade record says is a card could not be taken off:", i);
      }
  }
  /** Draw note `id` as its trade says, when it is not: take it off, or put it on. */
  enforceTrade(t) {
    if (!this.slate || !this.tradeTruth.has(t) || this.ownTrades.has(t)) return;
    const e = this.tradeTruth.get(t), o = this.slate.nodes?.one?.(t);
    try {
      if (e === null && o) return this.handleRemotePackage({ type: "onNodeDeleted", data: { id: t, isComment: !1 } });
      if (e && !o) {
        this.fromRecord.add(t);
        const i = this.handleRemotePackage({ type: "onNodeAdded", data: { id: t, nodeOptions: [{ ...e, id: t }] } }), s = () => this.joinTradeLines(t);
        return i && typeof i.then == "function" ? i.then(s) : s();
      }
    } catch (i) {
      console.warn("COLLAB_DEBUG: A traded note could not be drawn as the server has it:", i);
    }
  }
  /** Draw the lines the server's record of a trade to a note joined it with (those both of whose notes are here). */
  joinTradeLines(t) {
    const e = [];
    for (const o of this.tradeLines.get(t) ?? [])
      try {
        const i = this.handleRemotePackage({ type: "addRelationship", data: { ...o } });
        i && typeof i.then == "function" && e.push(i);
      } catch (i) {
        console.warn("COLLAB_DEBUG: A traded note's line could not be drawn:", i);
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
      for (const o of t) {
        const i = this.trades.get(o);
        if (!i) continue;
        const s = [];
        this.collabMap.forEach((h, u) => {
          if (u === ji(o)) return;
          const f = xo(h, o);
          f !== h && s.push([u, f]);
        });
        for (const [h, u] of s)
          u ? this.collabMap.set(h, u) : this.collabMap.delete(h);
        const r = i.as === "card" ? null : this.slate?.nodes?.one?.(o), a = i.as === "card" ? null : this.tradeTruth.get(o), c = r ? ct(r.options) : a, l = c ? { type: "onNodeAdded", data: { id: o, nodeOptions: { ...c, id: o }, traded: i.r } } : { type: "onNodeDeleted", data: { id: o, isComment: !1, traded: i.r } };
        this.fromRecord.delete(o);
        const d = `${l.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        if (this.collabMap.set(d, { ...l, clientID: this.clientID, timestamp: this.tick() }), c)
          for (const h of this.tradeLines.get(o) ?? []) {
            const u = `addRelationship_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
            this.collabMap.set(u, { type: "addRelationship", data: { ...h }, clientID: this.clientID, timestamp: this.tick() });
          }
        this.collabMap.set(ji(o), {
          type: fe,
          data: { trade: o, r: i.r, as: i.as },
          clientID: this.clientID,
          timestamp: this.tick()
        });
      }
    };
    try {
      this.doc ? this.doc.transact(e) : e();
    } catch (o) {
      console.warn("COLLAB_DEBUG: The room could not be told of a trade:", o);
    }
  }
  /**
   * An add or remove of a line from the room that is older than the latest one this
   * screen has made or applied for that line: someone else's move of the line's end
   * that lost to a later one. True means skip it; otherwise it becomes the latest.
   */
  staleLineChange(t, e) {
    const o = bc(e);
    if (!o) return !1;
    const i = $n(t, e), s = this.lineStamps.get(o);
    return s && ke(i, s) < 0 ? !0 : (this.lineStamps.set(o, i), !1);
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
    return e && this.sawTime(e.t), this.baseline ? e ? ke(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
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
    return this.collabMap?.forEach((e, o) => {
      if (e?.type !== ue) return;
      const i = $n(o, e);
      (!t || ke(i, t.stamp) > 0) && (t = { key: o, pkg: e, stamp: i });
    }), t;
  }
  /** Take replacements that lost to a later one out of the room. */
  dropOlderReplacements(t) {
    if (!this.collabMap) return;
    const e = this.knownBaseline(), o = [];
    if (this.collabMap.forEach((s, r) => {
      s?.type !== ue || r === t?.key || e && ke($n(r, s), e) < 0 && o.push(r);
    }), o.length === 0) return;
    const i = () => o.forEach((s) => this.collabMap.delete(s));
    try {
      this.doc ? this.doc.transact(i) : i();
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
      this.collabMap.forEach((o, i) => {
        i !== Sc && Ui.has(o.type) && this.collabMap.delete(i);
      }), this.collabMap.set(Sc, t);
    };
    this.doc ? this.doc.transact(e) : e();
  }
  // Y.Map chooses one convergent label per node, including simultaneous
  // edits. Random keys retain every old label and replay them in varying order.
  storeNodeText(t, e) {
    const { id: o, text: i, ...s } = e.data, r = "node-text:" + o, a = () => {
      this.collabMap.forEach((c, l) => {
        if (l === r || c.type !== "onNodeTextChanged" || c.data?.id !== o || c.data.text === void 0) return;
        const { text: d, ...h } = c.data;
        Object.keys(h).some((u) => u !== "id") ? this.collabMap.set(l, { ...c, data: h }) : this.collabMap.delete(l);
      }), Object.keys(s).length && this.collabMap.set(t, { ...e, data: { id: o, ...s } }), this.collabMap.set(r, { ...e, data: { id: o, text: i } });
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
        this.collabMap.forEach((o, i) => {
          const s = o?.data;
          (s && !Array.isArray(s) ? s.id : void 0) === t && o?.type !== "onNodeDeleted" && e.push(i);
        });
        for (const o of e) this.collabMap.delete(o);
      } catch {
      }
  }
  /** Remove the mutation replay log before installing a full-state baseline. */
  pruneBeforeSlateReplacement() {
    if (this.collabMap)
      try {
        const t = [];
        this.collabMap.forEach((e, o) => {
          e?.type !== fe && t.push(o);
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
    const { id: e, associationId: o, prop: i } = t;
    if (i != null)
      try {
        const s = [];
        this.collabMap.forEach((r, a) => {
          if (r?.type !== "onLinePropertiesChanged") return;
          const c = r?.data;
          !c || Array.isArray(c) || c.id === e && c.associationId === o && c.prop === i && s.push(a);
        });
        for (const r of s) this.collabMap.delete(r);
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
    let o;
    const i = t.type, s = this.slate.screenGovernedPackage?.(t.type, t.data);
    if (s !== null) {
      if (s !== void 0 && s !== t.data && (t = { ...t, data: s }), typeof e[i] == "function") {
        this.slate.beginRemoteApply?.();
        try {
          const r = e[i](t);
          r && typeof r.then == "function" && (o = r.catch(
            (a) => console.warn("COLLAB_DEBUG: Async invoker failed:", i, a)
          ));
        } finally {
          this.slate.endRemoteApply?.();
        }
      } else
        console.warn("COLLAB_DEBUG: Unknown collab type:", i);
      return this.slate.options.events?.onCollaboration?.(t), o;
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
    this._cursorMoveHandler = (o) => {
      const i = typeof performance < "u" ? performance.now() : +/* @__PURE__ */ new Date();
      if (!(i - e < 40)) {
        e = i;
        try {
          const s = this.slate.canvas.point(o.clientX, o.clientY);
          this.updateCursor(s.x, s.y);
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
    const e = this.options.cursorStaleMs ?? 45e3, o = Date.now(), i = t.filter((r) => {
      if (!r.cursor) return !1;
      const a = this._cursorLastSeen.get(r.clientID);
      return a === void 0 ? (this._cursorLastSeen.set(r.clientID, o), !0) : o - a <= e;
    }), s = new Set(i.map((r) => r.clientID));
    for (const [r, a] of this.cursorElements)
      if (!s.has(r)) {
        try {
          a.remove();
        } catch {
        }
        this.cursorElements.delete(r), this._cursorLastSeen.delete(r);
      }
    for (const r of i)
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
      const o = t.userName && t.userName !== "Anonymous" ? t.userName : "";
      if (o) {
        const i = e.group(), s = i.text(o).font({ size: 12, family: "Roboto, Helvetica, Arial, sans-serif" }).fill(t.color);
        let r = 60, a = 16;
        try {
          const h = s.bbox();
          h && h.width && (r = h.width, a = h.height);
        } catch {
        }
        const c = 8, l = 4;
        i.rect(r + c * 2, a + l * 2).radius(6).fill("#fff").stroke({ color: t.color, width: 1 }).back(), s.move(c, l), i.transform({ translateX: 16, translateY: 6 });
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
    return this.awareness.getStates().forEach((o, i) => {
      i !== this.clientID && t.push({
        clientID: i,
        userName: o.user?.name || "",
        color: o.user?.color || "#999",
        key: typeof o.user?.key == "string" ? o.user.key : void 0,
        cursor: o.cursor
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
    this.doc && (this.doc.destroy(), this.doc = null), this.collabMap = null, this.awareness = null, this.isConnected = !1, this.synced = !1, this.tradeFixTimer && clearTimeout(this.tradeFixTimer), this.tradeFixTimer = null, this.applying = null, console.log("COLLAB_DEBUG: Disconnected");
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
    this.options.wsParams = t || void 0, this.credentials = gc(t);
    const e = this.role;
    return this.role = this.credentials.role, this.credentials.kind === "token" && console.log(
      "COLLAB_DEBUG: relay token in hand (role " + this.role + ", " + (this.credentials.exp ? Math.round(this.msLeft() / 1e3) + "s left" : "no expiry") + ")"
    ), e !== this.role;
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
    const o = t ?? Math.max(5e3, e - Xw);
    this.renewTimer = setTimeout(() => {
      this.renewTimer = null, this.renewInPlace();
    }, Math.min(o, 24 * 60 * 60 * 1e3));
  }
  /** Ask the host for new credentials. Null when it gave none (no access); throws on failure. */
  async askHost(t) {
    const e = this.refreshFn();
    return e ? Ww(await e(t)) : null;
  }
  /** The timer's renewal: new params for the next reconnect, the socket left as it is. */
  async renewInPlace() {
    if (this.renewing || !this.provider) return;
    const t = this.provider;
    let e;
    try {
      e = await this.askHost(this.msLeft() > 0 ? "expiring" : "expired");
    } catch (i) {
      console.warn("COLLAB: could not renew the collaboration token; trying again soon", i), this.provider === t && this.scheduleRenewal(_c);
      return;
    }
    if (this.provider !== t) return;
    if (!e) {
      this.giveUpOnRelay("access ended");
      return;
    }
    const o = this.useCredentials(e);
    t.params = { ...this.credentials.params }, o ? this.reconnect(t) : this.renewedInPlace = !0, this.scheduleRenewal();
  }
  /** The socket closed: renew first when the relay refused it or the token is about to run out. */
  connectionClosed(t) {
    if (this.relayGaveUp || this.renewing) return;
    const e = typeof t?.code == "number" ? t.code : 0, o = this.renewedInPlace;
    if (this.renewedInPlace = !1, !(e === 4401 && o && this.credentials.kind === "token" && this.msLeft() > vc)) {
      if (jw.has(e)) {
        if (!this.refreshFn() || this.authFailures >= xc) {
          this.giveUpOnRelay("closed " + e);
          return;
        }
        this.renewAndReconnect(e === 4403 ? "refused" : "expired");
        return;
      }
      this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < vc && this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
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
      let o = null, i = !1;
      try {
        o = await this.askHost(t);
      } catch (s) {
        i = !0, console.warn("COLLAB: could not renew the collaboration token", s);
      }
      if (this.provider === e) {
        if (this.renewing = null, !o) {
          if (i) {
            this.authFailures--, this.renewTimer = setTimeout(() => {
              this.renewTimer = null, this.renewAndReconnect(t);
            }, _c);
            return;
          }
          this.giveUpOnRelay(i ? "renewal failed" : "access ended");
          return;
        }
        this.useCredentials(o), e.params = { ...this.credentials.params }, e.connect(), this.scheduleRenewal();
      }
    })().finally(() => {
      this.provider === e && (this.renewing = null);
    });
  }
  // ─── Private ─────────────────────────────────────────────────────
  handleRemotePackage(t) {
    console.log("COLLAB_DEBUG: Received remote package:", t.type);
    const e = this.exe(t);
    return this.options.onReceive?.(t), e;
  }
}
function Id(n) {
  const { x: t, y: e, width: o, height: i } = n, s = n.rotationAngle || 0;
  if (!s) return { minX: t, minY: e, maxX: t + o, maxY: e + i };
  const r = t + o / 2, a = e + i / 2, c = s * Math.PI / 180, l = Math.cos(c), d = Math.sin(c);
  let h = 1 / 0, u = 1 / 0, f = -1 / 0, p = -1 / 0;
  for (const [g, y] of [[t, e], [t + o, e], [t + o, e + i], [t, e + i]]) {
    const b = g - r, _ = y - a, A = r + b * l - _ * d, w = a + b * d + _ * l;
    h = Math.min(h, A), u = Math.min(u, w), f = Math.max(f, A), p = Math.max(p, w);
  }
  const m = (g) => Math.round(g * 1e6) / 1e6;
  return { minX: m(h), minY: m(u), maxX: m(f), maxY: m(p) };
}
function Pd(n, t) {
  if (t.length < 2) return [];
  const e = t.map(Id), o = Math.min(...e.map((l) => l.minX)), i = Math.max(...e.map((l) => l.maxX)), s = Math.min(...e.map((l) => l.minY)), r = Math.max(...e.map((l) => l.maxY)), a = (o + i) / 2, c = (s + r) / 2;
  return t.map((l, d) => {
    const h = e[d];
    let { x: u, y: f } = l;
    return n === "left" ? u += o - h.minX : n === "right" ? u += i - h.maxX : n === "centerH" ? u += a - (h.minX + h.maxX) / 2 : n === "top" ? f += s - h.minY : n === "bottom" ? f += r - h.maxY : n === "middle" && (f += c - (h.minY + h.maxY) / 2), { id: l.id, x: u, y: f };
  });
}
function Dd(n, t) {
  if (t.length < 3) return [];
  const e = t.map((u, f) => ({ box: u, index: f, b: Id(u) })), o = n === "horizontal", i = (u) => o ? u.b.minX : u.b.minY, s = (u) => o ? u.b.maxX - u.b.minX : u.b.maxY - u.b.minY, r = [...e].sort((u, f) => i(u) - i(f) || u.index - f.index), a = i(r[0]), l = (r.reduce((u, f) => Math.max(u, i(f) + s(f)), -1 / 0) - a - r.reduce((u, f) => u + s(f), 0)) / (r.length - 1), d = /* @__PURE__ */ new Map();
  let h = a;
  for (const u of r) {
    const f = h - i(u);
    d.set(u.index, {
      id: u.box.id,
      x: o ? u.box.x + f : u.box.x,
      y: o ? u.box.y : u.box.y + f
    }), h += s(u) + l;
  }
  return e.map((u) => d.get(u.index));
}
function Ko(n, t, e) {
  const o = Math.min(n.x + n.width + e - t.x, t.x + t.width + e - n.x), i = Math.min(n.y + n.height + e - t.y, t.y + t.height + e - n.y);
  return o > 0 && i > 0 ? { x: o, y: i } : null;
}
const Kw = 4e6;
function Ld(n, t, { gap: e = 20 } = {}) {
  const o = n.map((d) => ({ ...d })), i = t.map((d) => ({ ...d })), s = (d, h, u, f, p) => {
    const m = d.x + d.width / 2 - (h.x + h.width / 2), g = d.y + d.height / 2 - (h.y + h.height / 2);
    u.y <= u.x ? d.y += (g > 0 || g === 0 && p > 0 ? 1 : -1) * u.y * f : d.x += (m > 0 || m === 0 && p > 0 ? 1 : -1) * u.x * f;
  }, r = Math.max(1, o.length * (i.length + o.length / 2)), a = Math.max(1, Math.min(1e3, Math.floor(Kw / r)));
  let c = !1;
  for (let d = 0; d < a; d += 1) {
    let h = !1;
    for (let u = 0; u < o.length; u += 1) {
      for (const f of i) {
        const p = Ko(o[u], f, e);
        p && (s(o[u], f, p, 1, 1), h = !0);
      }
      for (let f = u + 1; f < o.length; f += 1) {
        const p = Ko(o[u], o[f], e);
        p && (s(o[u], o[f], p, 0.5, -1), s(o[f], o[u], p, 0.5, 1), h = !0);
      }
    }
    if (!h) {
      c = !0;
      break;
    }
  }
  const l = (d) => Math.round(d * 100) / 100;
  for (const d of o)
    d.x = l(d.x), d.y = l(d.y);
  return c || Jw(o, i, e), o.map(({ id: d, x: h, y: u }) => ({ id: d, x: h, y: u }));
}
function Jw(n, t, e) {
  const o = [...t], i = [];
  for (const f of n)
    o.some((p) => Ko(f, p, e)) ? i.push(f) : o.push(f);
  if (!i.length) return;
  const s = Math.min(...n.map((f) => f.x)), r = o.length ? Math.max(...o.map((f) => f.y + f.height)) + e : Math.min(...n.map((f) => f.y)), a = o.length ? Math.max(...o.map((f) => f.x + f.width)) : s, c = i.reduce((f, p) => f + (p.width + e) * (p.height + e), 0), l = Math.max(a - s, Math.sqrt(c) * 1.5, ...i.map((f) => f.width));
  let d = s, h = r, u = 0;
  for (const f of i)
    d > s && d + f.width > s + l && (d = s, h += u + e, u = 0), f.x = d, f.y = h, d += f.width + e, u = Math.max(u, f.height);
}
function Qw(n, t, { gap: e = 48, obstacles: o = [] } = {}) {
  if (!n.length) return [];
  const i = new Map(n.map((w) => [w.id, w])), s = new Map(n.map((w) => [w.id, []])), r = new Map(n.map((w) => [w.id, 0]));
  for (const [w, v] of t)
    !i.has(w) || !i.has(v) || w === v || (s.get(w).push(v), r.set(v, r.get(v) + 1));
  const a = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = [], d = (w) => {
    l.push(w), c.set(w, 0), a.set(w, []);
    const v = [w];
    for (; v.length; ) {
      const x = v.shift();
      for (const S of s.get(x))
        c.has(S) || (c.set(S, c.get(x) + 1), a.set(S, []), a.get(x).push(S), v.push(S));
    }
  };
  for (const w of n) r.get(w.id) === 0 && !c.has(w.id) && d(w.id);
  for (const w of n) c.has(w.id) || d(w.id);
  const h = [];
  for (const w of n) {
    const v = c.get(w.id);
    h[v] = Math.max(h[v] ?? 0, w.height);
  }
  const u = Math.min(...n.map((w) => w.x)), f = Math.min(...n.map((w) => w.y)), p = [];
  h.forEach((w, v) => {
    p[v] = v === 0 ? f : p[v - 1] + h[v - 1] + e;
  });
  const m = /* @__PURE__ */ new Map(), g = (w) => {
    const v = a.get(w), x = v.reduce((k, C) => k + g(C), 0) + e * Math.max(0, v.length - 1), S = Math.max(i.get(w).width, x);
    return m.set(w, S), S;
  }, y = /* @__PURE__ */ new Map(), b = (w, v) => {
    const x = i.get(w), S = a.get(w), k = m.get(w), C = p[c.get(w)];
    if (!S.length) {
      y.set(w, { id: w, x: v + (k - x.width) / 2, y: C });
      return;
    }
    const M = S.reduce((P, N) => P + m.get(N), 0) + e * (S.length - 1);
    let O = v + (k - M) / 2;
    for (const P of S)
      b(P, O), O += m.get(P) + e;
    const I = y.get(S[0]), R = y.get(S[S.length - 1]), E = (I.x + i.get(S[0]).width / 2 + R.x + i.get(S[S.length - 1]).width / 2) / 2, T = Math.min(Math.max(E - x.width / 2, v), v + k - x.width);
    y.set(w, { id: w, x: T, y: C });
  };
  let _ = u;
  for (const w of l) {
    const v = g(w);
    b(w, _), _ += v + e;
  }
  const A = n.map((w) => y.get(w.id));
  return tv(n, A, o, e);
}
function tv(n, t, e, o) {
  if (!e.length) return t;
  let i = 0;
  for (let s = 0; s <= e.length; s += 1) {
    let r = 0;
    if (t.forEach((a, c) => {
      const l = { ...n[c], x: a.x, y: a.y + i };
      for (const d of e)
        Ko(l, d, o) && (r = Math.max(r, d.y + d.height + o - l.y));
    }), !r) break;
    i += r;
  }
  return i ? t.map((s) => ({ ...s, y: s.y + i })) : t;
}
function $d(n, t = 20) {
  const e = n.nodes.allNodes, i = (n.freeNodes?.() ?? e).filter((l) => !l.options.isLocked);
  if (i.length < 1 || e.length < 2) return;
  const s = (l) => ({
    id: l.id ?? l.options.id,
    x: l.options.x || 0,
    y: l.options.y || 0,
    width: l.options.width || 100,
    height: l.options.height || 60
  }), r = new Set(i), c = Ld(i.map(s), e.filter((l) => !r.has(l)).map(s), { gap: t }).filter((l, d) => {
    const h = i[d];
    return l.x !== (h.options.x || 0) || l.y !== (h.options.y || 0);
  });
  c.length && (c.forEach((l) => {
    i.find((h) => (h.id ?? h.options.id) === l.id).position(l.x, l.y);
  }), n.broadcast?.("onNodesMove", { nodes: c }));
}
function zd(n, t, e, o = !1) {
  const i = o ? 0 : 500;
  let s = 0;
  for (const r of t) {
    const a = n.nodes.one(r.id);
    a && !n.governanceOf?.(a) ? a.position(r.x, r.y, () => {
      s++, s >= t.length && e && e();
    }, void 0, i) : s++;
  }
  t.length === 0 && e && e();
}
function Bd(n) {
  return (n.freeNodes?.() ?? n.nodes.allNodes).map((t) => ({
    id: t.id,
    x: t.options.x || 0,
    y: t.options.y || 0
  }));
}
const ev = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyLayout: zd,
  packageLayout: Bd,
  removeLayoutOverlaps: $d
}, Symbol.toStringTag, { value: "Module" }));
class Gd {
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
    const o = (this.slate.element?.clientWidth || (typeof innerWidth == "number" ? innerWidth : 1024)) < 600;
    if (o === this.compact) return;
    this.compact = o, t.toggleAttribute("data-compact", o);
    const i = this.options.position.startsWith("top"), s = o ? 12 : 16, r = o || this.options.position === "top-right" ? `right: ${s}px;` : `left: ${s}px;`, a = t.style.display === "none" ? "none" : "flex";
    t.style.cssText = `
      position: absolute;
      ${i ? "top" : "bottom"}: calc(var(--slatebox-zoom-offset, 0px) + ${s}px); ${r}
      display: ${a};
      flex-direction: ${o ? "column" : "row"};
      align-items: center;
      gap: ${o ? 0 : 2}px;
      background: var(--slatebox-zoom-bg, rgba(255, 255, 255, 0.94));
      color: var(--slatebox-zoom-ink, #1f3d33);
      border: 1px solid var(--slatebox-zoom-line, #d9ddcf);
      box-shadow: 0 2px 10px rgba(20, 40, 30, 0.10);
      padding: ${o ? "4px 0" : "2px 6px"};
      border-radius: ${o ? 14 : 999}px;
      z-index: 1000;
      font-family: var(--slatebox-board-font, system-ui, sans-serif);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      user-select: none;
    `;
    for (const l of [this.fitButton, this.zoomOutButton, this.zoomInButton])
      l.style.cssText = `background:none;border:none;color:inherit;cursor:pointer;font-size:${o ? 20 : 16}px;line-height:1;width:${o ? 40 : 28}px;height:${o ? 40 : 28}px;border-radius:999px;display:grid;place-items:center;padding:0;font-family:inherit;`;
    this.slider.style.cssText = o ? "display:none" : "width: 72px; cursor: pointer; accent-color: var(--slatebox-zoom-ink, #1f3d33);", this.label.style.cssText = o ? "font-size:11px;font-weight:600;padding:2px 0;opacity:.85" : "min-width: 38px; text-align: right; font-weight: 600; padding-right: 4px;", this.rule.style.cssText = o ? "width:20px;height:1px;background:var(--slatebox-zoom-line,#d9ddcf);margin:2px 0" : "width:1px;height:16px;background:var(--slatebox-zoom-line,#d9ddcf);margin:0 2px";
    const c = o ? [this.zoomInButton, this.label, this.zoomOutButton, this.rule, this.fitButton] : [this.fitButton, this.rule, this.zoomOutButton, this.slider, this.zoomInButton, this.label];
    for (const l of c) t.appendChild(l);
    o && this.slider.remove();
  }
  create() {
    if (!this.slate.element) return;
    this.slate.element.style.position = this.slate.element.style.position || "relative", this.container = document.createElement("div"), this.container.className = "slatebox-zoom-slider";
    const t = (o, i, s) => {
      const r = document.createElement("button");
      return r.type = "button", r.textContent = o, r.title = i, r.setAttribute("aria-label", i), r.onclick = s, r;
    };
    this.fitButton = t("⤢", "Fit to screen", () => this.slate.fitToContent?.()), this.zoomOutButton = t("−", "Zoom out", () => this.slate.zoomOut?.()), this.zoomInButton = t("+", "Zoom in", () => this.slate.zoomIn?.()), this.slider = document.createElement("input"), this.slider.type = "range", this.slider.min = String(this.options.minZoom), this.slider.max = String(this.options.maxZoom), this.slider.step = "0.1", this.slider.value = "1", this.slider.setAttribute("aria-label", "Zoom"), this.slider.oninput = () => {
      const o = parseFloat(this.slider.value);
      this.slate.zoom?.(o), this.update();
    }, this.label = document.createElement("span"), this.label.className = "slatebox-zoom-label", this.label.textContent = "100%", this.rule = document.createElement("div"), this.rule.setAttribute("aria-hidden", "true"), this.arrange(), typeof ResizeObserver < "u" && (this._sizeObserver = new ResizeObserver(() => this.arrange()), this._sizeObserver.observe(this.slate.element)), this.slate.element.appendChild(this.container), this.update();
    const e = this.slate.canvas?.node;
    e && typeof MutationObserver < "u" && (this._viewObserver = new MutationObserver(() => this.update()), this._viewObserver.observe(e, { attributes: !0, attributeFilter: ["viewBox"] }));
  }
}
const Fd = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, Hd = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, nv = 0.8;
function ov(n) {
  return `url("${n.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function jd(n, t) {
  const e = typeof n == "string" && Fd.test(n.trim()) ? n.trim().slice(1) : "000000", o = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [i, s, r] = [0, 2, 4].map((a) => parseInt(o.slice(a, a + 2), 16));
  return `rgba(${i}, ${s}, ${r}, ${Math.round(t * 100) / 100})`;
}
function iv(n) {
  if (!Array.isArray(n)) return [];
  const t = [];
  for (const e of n) {
    if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
    const o = e.color.trim(), i = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${i < 1 && Fd.test(o) ? jd(o, i) : o} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
    Hd.test(r) && t.push(r);
  }
  return t;
}
function sv(n) {
  const t = { image: "", size: "", repeat: "", position: "" };
  if (!n) return t;
  const e = Array.isArray(n.backgroundGradientColors) ? n.backgroundGradientColors.filter((i) => typeof i == "string" && Hd.test(i.trim())).map((i) => i.trim()) : [], o = iv(n.backgroundGradientStops);
  if (n.backgroundColorAsGradient && (o.length > 1 || e.length > 1)) {
    const i = (o.length > 1 ? o : e).join(", ");
    if (n.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${i})` };
    const s = Number(n.backgroundGradientAngle), r = Number.isFinite(s) && n.backgroundGradientAngle !== null && n.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((s % 360 + 360) % 360)}deg, ${i})` : `linear-gradient(${i})`;
    return { ...t, image: r };
  }
  if (typeof n.backgroundImage == "string" && n.backgroundImage && n.backgroundImage !== "none") {
    const i = n.backgroundSize === "contain" || n.backgroundSize === "repeat" ? n.backgroundSize : "cover", s = Math.min(Math.max(Number(n.backgroundDim) || 0, 0), nv), r = {
      image: ov(n.backgroundImage),
      size: i === "repeat" ? "auto" : i,
      repeat: i === "repeat" ? "repeat" : "no-repeat",
      position: "center"
    };
    if (!s) return r;
    const a = jd(n.backgroundColor, s);
    return {
      image: `linear-gradient(${a}, ${a}), ${r.image}`,
      size: `100% 100%, ${r.size}`,
      repeat: `no-repeat, ${r.repeat}`,
      position: `center, ${r.position}`
    };
  }
  return t;
}
const rv = (n, t) => !!n.groupId && t.groupId === n.groupId && !t.linked, av = (n, t) => n !== t && !rv(n, t) && n.width * n.height > t.width * t.height && n.x <= t.x && n.y <= t.y && n.x + n.width >= t.x + t.width && n.y + n.height >= t.y + t.height;
function cv(n) {
  for (let t = 0; t < n.length; t++) {
    let e = !1;
    for (let o = t + 1; o < n.length && !e; o++) e = av(n[t], n[o]);
    if (!e) return n[t];
  }
  return null;
}
function lv(n, t, e) {
  if (t.parentNode !== n) return !1;
  const o = /* @__PURE__ */ new Map();
  for (const u of e) u.element.parentNode === n && o.set(u.element, u);
  const i = [];
  for (const u of Array.from(n.children)) {
    const f = o.get(u);
    f && i.push(f);
  }
  const s = cv(i), r = s ? i.slice(0, i.indexOf(s)) : i, a = r[r.length - 1] ?? null, c = (u) => Array.prototype.indexOf.call(n.children, u), l = c(t), d = !a || c(a.element) < l, h = !s || l < c(s.element);
  return d && h ? !1 : (s ? n.insertBefore(t, s.element) : n.insertBefore(t, a ? a.element.nextSibling : n.firstChild), !0);
}
const hv = (n) => n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2, Ud = (n) => Math.min(1, Math.max(0, n));
function dv(n, t, e = {}) {
  const o = Math.max(1, n.width), i = Math.max(1, n.height), s = e.top ?? 0, r = e.bottom ?? 0, a = e.fill ?? 0.9, c = Math.max(1, t.h - s - r), l = Math.abs(e.roll ?? 0) * Math.PI / 180, d = Math.abs(Math.cos(l)), h = Math.abs(Math.sin(l)), u = e.cover ? o : o * d + i * h, f = e.cover ? i : o * h + i * d;
  let p = e.cover ? Math.max(t.w / o, t.h / i) : Math.min(t.w * a / u, c * a / f);
  return e.maxScale && p > e.maxScale && (p = e.maxScale), {
    cx: n.x + n.width / 2,
    cy: n.y + n.height / 2,
    scale: p,
    roll: e.roll ?? 0,
    dy: e.cover ? 0 : (s - r) / 2
  };
}
function uv(n, t, e, o, i = "prezi", s = hv) {
  if (e >= 1 || i === "cut") return { ...t };
  if (e <= 0) return { ...n };
  const r = s(e), a = Math.log(n.scale), c = Math.log(t.scale);
  let l = a + (c - a) * r, d = r;
  if (i === "prezi") {
    const h = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(o.w, o.h)), u = Math.min(2.2, 0.9 * Math.log(1 + h + Math.abs(c - a) * 0.4));
    l -= u * Math.sin(Math.PI * r), d = s(Ud((e - 0.12) / 0.76));
  }
  return {
    cx: n.cx + (t.cx - n.cx) * d,
    cy: n.cy + (t.cy - n.cy) * d,
    scale: Math.exp(l),
    roll: n.roll + (t.roll - n.roll) * r,
    dy: n.dy + (t.dy - n.dy) * r
  };
}
function fv(n, t, e) {
  const o = -n.roll * Math.PI / 180, i = -Math.sin(o) * n.dy, s = Math.cos(o) * n.dy, r = (e ?? t.w) / n.scale, a = (e ?? t.h) / n.scale, c = n.cx - i / n.scale, l = n.cy - s / n.scale;
  return { x: c - r / 2, y: l - a / 2, width: r, height: a };
}
function pv(n, t, e) {
  const o = Math.hypot(t.cx - n.cx, t.cy - n.cy) * Math.min(n.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), i = Math.abs(Math.log(t.scale / n.scale));
  return Math.round(Math.min(2e3, 900 + o * 260 + i * 180));
}
const Yi = () => {
  const n = new Error("The camera flight was aborted.");
  return n.name = "AbortError", n;
};
class mv {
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
    let e = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
    for (const r of t) {
      const c = this.slate?.nodes?.one?.(r)?.options;
      c && (e = Math.min(e, c.x ?? 0), o = Math.min(o, c.y ?? 0), i = Math.max(i, (c.x ?? 0) + (c.width ?? 0)), s = Math.max(s, (c.y ?? 0) + (c.height ?? 0)));
    }
    return Number.isFinite(e) ? { x: e, y: o, width: i - e, height: s - o } : null;
  }
  /** The camera that frames `target`, or null when it frames nothing. */
  resolve(t, e = !1) {
    const o = e ? 0 : t.roll ?? 0;
    if (t.state)
      return { cx: 0, cy: 0, scale: 1, dy: 0, ...this.current(), ...t.state, roll: e ? 0 : t.state.roll ?? o };
    const i = t.bbox ?? (t.nodeIds ? this.boxOf(t.nodeIds) : null);
    return i ? dv(i, this.viewport(), { ...t, roll: o }) : null;
  }
  /** Show `cam` at once. */
  apply(t) {
    const e = fv(t, this.viewport(), this.hostSide);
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
    const o = !!e.reduced, i = this.resolve(t, o);
    if (!i) return Promise.resolve(this.current());
    const s = this.current(), r = o || !s ? "cut" : e.arc ?? "prezi", a = this.viewport(), c = e.duration ?? (s ? pv(s, i, a) : 0);
    if (r === "cut" || c <= 0 || typeof requestAnimationFrame > "u")
      return e.signal?.aborted ? Promise.reject(Yi()) : (this.apply(i), e.onFrame?.(i, 1), Promise.resolve({ ...i }));
    const l = new Promise((d, h) => {
      let u = null, f = !1;
      const p = (y) => {
        if (!f) {
          if (f = !0, this.raf != null)
            try {
              cancelAnimationFrame(this.raf);
            } catch {
            }
          this.raf = null, this.cancelCurrent = null, e.signal?.removeEventListener?.("abort", m), y ? h(y) : d({ ...i });
        }
      }, m = () => p(Yi());
      if (e.signal?.aborted) {
        p(Yi());
        return;
      }
      e.signal?.addEventListener?.("abort", m), this.cancelCurrent = m;
      const g = (y) => {
        if (f) return;
        u === null && (u = y);
        const b = Ud((y - u) / c), _ = uv(s, i, b, a, r, e.ease);
        this.apply(_), e.onFrame?.(_, b), b < 1 ? this.raf = requestAnimationFrame(g) : p();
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
const Ac = li + $o / 2 + 4, gv = ["canMove", "canResize", "canRotate", "canDuplicate", "canConnect", "canEditText"];
function yv(n) {
  return { left: n.left, top: n.top, right: n.right, bottom: n.bottom, width: n.right - n.left, height: n.bottom - n.top };
}
const Qo = class Qo {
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
      const o = document.querySelector(t);
      if (!o)
        throw new Error(`Element with selector "${t}" not found`);
      this.element = o;
    } else
      this.element = t;
    if (typeof window < "u") {
      const o = window;
      o.__slateboxInstances = o.__slateboxInstances || [], o.__slateboxInstances.push(this);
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
      availableFilters: md(),
      availableAnimations: $r()
    };
  }
  init() {
    this.canvas = ri().addTo(this.element), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
    const t = this.canvas.node;
    t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
    const e = this.element.getBoundingClientRect();
    this.options.viewPort = this.options.viewPort || {};
    const o = this.options.viewPort.originalWidth || Math.round(e.width) || 800, i = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
    this.options.viewPort.originalWidth = o, this.options.viewPort.originalHeight = i;
    const s = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
    this.canvas.viewbox(s, r, o, i), this._setupResizeObserver(), this.nodes = new Sw(this), this.invoker = new kw(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new Ad(this, this.options.panZoom);
    const a = Mb();
    a && (this.birdsEye = new a.BirdsEye(this, this.options.birdsEye)), this.options.birdsEye?.enabled && (this._birdsEyeTimeoutId = setTimeout(() => {
      this._destroyed || this.birdsEye.enable();
    }, 200));
    const c = (b) => {
      this.undoRedo = new b.UndoRedo(this, {
        enabled: this.options.showUndoRedo !== !1
      });
      for (const [_, A] of this._undoListenersWaiting) A(this.undoRedo.subscribe?.(_) ?? (() => {
      }));
      this._undoListenersWaiting.clear(), this.undoRedo.snap?.(!0);
    }, l = Tb();
    c(l), this.setupUndoGestures(), this.multiSelection = new kd(this, {
      enabled: this.options.showMultiSelect !== !1
    }), this.grid = new Cd(this, {
      enabled: this.options.viewPort?.showGrid || !1,
      gridSize: this.options.viewPort?.gridSize || 20,
      // Re-apply the persisted snap-to-grid setting so it survives reload.
      snapToGrid: this.options.viewPort?.snapToGrid || !1
    }), this.options.viewPort?.showGrid && this.grid.show();
    const d = (b) => {
      this.keyboard = new b.Keyboard(this), this.options.enabled !== !1 && this.keyboard.bindGlobal();
    }, h = Rb();
    d(h);
    const u = (b) => {
      this.mediaInput = new b.MediaInput(this), this.options.enabled !== !1 && this.mediaInput.enable();
    }, f = Nb();
    u(f);
    const p = (b) => {
      this.contextMenu = new b.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
    }, m = Ob();
    p(m), this.collab = new Rd(this), this.zoomSlider = new Gd(this, {
      enabled: this.options.showZoom || !1
    });
    const g = (b) => {
      this.presentation = new b.Presentation(this);
    }, y = Ib();
    g(y), this.camera = new mv(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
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
        (o) => o !== this
      ));
    }
    this._birdsEyeTimeoutId !== null && (clearTimeout(this._birdsEyeTimeoutId), this._birdsEyeTimeoutId = null), this._coordDisplayTimeoutId !== null && (clearTimeout(this._coordDisplayTimeoutId), this._coordDisplayTimeoutId = null), this._nodeNotifyTimeoutId !== null && (clearTimeout(this._nodeNotifyTimeoutId), this._nodeNotifyTimeoutId = null), this._coordinateIntervalId !== null && (clearInterval(this._coordinateIntervalId), this._coordinateIntervalId = null);
    const t = this.element.querySelector("#slate-coordinates");
    t && t.remove(), this.canvas.off("click"), this._windowPointerDownHandler && (window.removeEventListener("pointerdown", this._windowPointerDownHandler, !0), this._windowPointerDownHandler = null), this._lastPointerDown = null, this.panZoom && this.panZoom.destroy(), this.birdsEye && this.birdsEye.disable(), this.zoomSlider && this.zoomSlider.destroy(), this.keyboard && this.keyboard.unbindGlobal(), this.mediaInput && this.mediaInput.destroy(), this.contextMenu && this.contextMenu.disable(), this.multiSelection && this.multiSelection.disable();
    for (const [e, o, i] of this._undoGestureHandlers) i.removeEventListener(e, o, !0);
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
    const o = this.options.events?.onSlateChanged;
    if (!o) return;
    const i = { type: t, data: e };
    if (this.options.instance && (i.instanceId = this.options.instance), this._emitDeferred) {
      this._emitQueue.push(i);
      return;
    }
    this.collab?.noteHostChange?.(t);
    let s = [];
    try {
      s = this.collab?.getCollabUsers?.() ?? [];
    } catch {
    }
    try {
      o(i, s)?.catch?.(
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
        const o = this.screenGovernedPackage(t, e);
        if (o === null) return;
        o !== void 0 && (e = o);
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
    const e = t.filter((i) => {
      const s = i.data?.id;
      return (i.type === "onNodeAdded" || i.type === "onNodeDeleted") && typeof s == "string" && this.collab?.tellRoomOfTrade?.(s) === !0;
    });
    for (const i of e) this.emitSlateChange(i.type, i.data);
    const o = t.filter((i) => !e.includes(i));
    if (o.length)
      if (typeof this.collab?.send == "function")
        this.collab.send(o);
      else
        for (const i of o) this.emitSlateChange(i.type, i.data);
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
    this._othersChange > 0 || this.undoRedo && !Qo.NON_UNDOABLE.has(t) && (t === "onNodeDeleted" && typeof this.undoRedo.snapAfterGesture == "function" ? this.undoRedo.snapAfterGesture() : t === "onNodeTextChanged" && this.undoRedo.inGesture?.() ? this.undoRedo.forceSnapshot?.() : this.undoRedo.snap?.());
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
    }, o = (a) => t(a.pointerId), r = [
      ["pointerdown", e, window],
      ["pointerup", o, window],
      ["pointercancel", o, window],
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
      const o = (i) => {
        e = i;
      };
      return this._undoListenersWaiting.set(t, o), () => {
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
    let o;
    try {
      o = await t();
    } finally {
      this._othersChange--, this.undoRedo?.absorbRemote?.(e);
    }
    return o;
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
    const e = H0(sv(t), t.backgroundGrain), o = this.element;
    o.style.backgroundImage = e.image, o.style.backgroundSize = e.size, o.style.backgroundRepeat = e.repeat, o.style.backgroundPosition = e.position, t.backgroundColor && (o.style.backgroundColor = t.backgroundColor), F0(this.canvas, t.backgroundGlows);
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
    const o = new Promise((s) => {
      e = setTimeout(() => {
        t.forEach((r) => this._loadsInFlight.delete(r)), this.nodes?.stopWaitingFor?.(t), s();
      }, 5e3);
    }), i = Promise.allSettled(t).then(() => clearTimeout(e));
    return Promise.race([i, o]);
  }
  /** Tell a host's bar over the selection when the view pans or zooms. */
  setupFrameCallbacks() {
    this.options.panZoom || (this.options.panZoom = {});
    const t = this.options.panZoom, e = t.onPan, o = t.onZoom;
    t.onPan = (i) => {
      this.frameViewChanged(), e?.(i);
    }, t.onZoom = (i) => {
      this.frameViewChanged(), o?.(i);
    };
  }
  setupCoordinateCallbacks() {
    const t = this.options.panZoom?.onPan, e = this.options.panZoom?.onZoom;
    this.options.panZoom || (this.options.panZoom = {}), this.options.panZoom.onPan = (i) => {
      this.updateCoordinateDisplay(), t && t(i);
    }, this.options.panZoom.onZoom = (i) => {
      this.updateCoordinateDisplay(), e && e(i);
    };
    const o = this.options.panZoom.onPanEnd;
    this.options.panZoom.onPanEnd = (i) => {
      o && o(i);
      try {
        const s = this.getPan();
        this.broadcast("onCanvasMove", {
          left: s.x,
          top: s.y,
          relative: { x: s.x, y: s.y },
          orient: this.getOrientation()
        });
      } catch {
      }
    };
  }
  addCoordinateDisplay() {
    if (!this.options.showCoordinates) return;
    console.log("COORD_DEBUG: Starting coordinate display creation");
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
    `, this.element.style.position = this.element.style.position || "relative", this.element.appendChild(t), console.log(
      "COORD_DEBUG: Coordinate display element created and added to DOM"
    ), console.log("COORD_DEBUG: Element style:", t.style.cssText), console.log("COORD_DEBUG: Parent element:", this.element), t.textContent = "x: 0, y: 0, zoom: 1.00", this.updateCoordinateDisplay(), this.startCoordinatePolling();
  }
  startCoordinatePolling() {
    this._destroyed || (console.log("COORD_DEBUG: Starting coordinate polling"), this._coordinateIntervalId = setInterval(() => {
      this._destroyed || this.updateCoordinateDisplay();
    }, 200));
  }
  updateCoordinateDisplay() {
    const t = this.element.querySelector(
      "#slate-coordinates"
    );
    if (!t) {
      console.log("COORD_DEBUG: No coordinate display element found in DOM");
      return;
    }
    try {
      let e = { x: 0, y: 0 }, o = 1;
      if (this.panZoom && this.panZoom.isInitialized())
        e = this.getPan(), o = this.getZoom(), console.log(
          "COORD_DEBUG: Got values from panZoom - pan:",
          e,
          "zoom:",
          o
        );
      else {
        const s = this.canvas.viewbox();
        e = { x: s.x, y: s.y }, o = (this.element.getBoundingClientRect().width || s.width) / s.width || 1, console.log(
          "COORD_DEBUG: Got fallback values from viewBox - pan:",
          e,
          "zoom:",
          o
        );
      }
      const i = `x: ${Math.round(e.x)}, y: ${Math.round(
        e.y
      )}, zoom: ${o.toFixed(2)}`;
      t.textContent = i, Math.random() < 0.1 && console.log("COORD_DEBUG: Updated coordinates to:", i);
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
      nodeOptions: ct(e.options)
    }), e;
  }
  /** Remove a node by ID. */
  removeNode(t) {
    const e = this.nodes.one(t);
    if (e && !this.capabilitiesOf(e).canDelete) return !1;
    const o = e?.options?.text || "(unnamed)", i = !!e?.options?.isComment;
    if (e && this.selectedNodes.some((r) => r.id === t)) {
      try {
        e.resizeRotate?.disable();
      } catch {
      }
      this.selectedNodes = this.selectedNodes.filter((r) => r.id !== t), this.selectionChanged();
    }
    const s = this.nodes.remove(t);
    return this.notifyNodeChanged(), this.announce(`Node removed: ${o}`), s && this.broadcast("onNodeDeleted", { id: t, isComment: i }), s;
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
    const o = this.nodes?.allNodes ?? [], i = /* @__PURE__ */ new Set();
    for (const r of o)
      for (const a of r.relationships?.getAssociations?.() ?? [])
        a?.parentId && i.add(a.parentId), a?.childId && i.add(a.childId);
    const s = [];
    for (const r of o) {
      const a = r.svgGroup?.node;
      if (!a) continue;
      const c = r.options;
      s.push({
        element: a,
        x: c.x ?? 0,
        y: c.y ?? 0,
        width: c.width ?? 0,
        height: c.height ?? 0,
        groupId: c.groupId || void 0,
        linked: i.has(c.id)
      });
    }
    try {
      lv(t, e, s);
    } catch {
    }
  }
  // Get the pan/zoom viewport for adding content that should pan/zoom
  /** @returns The SVG root canvas (used as the viewport for pan/zoom). */
  getViewport() {
    return console.log("VIEWPORT_DEBUG: Using root canvas (SVG.js panzoom)"), this.canvas;
  }
  // Get viewport with retry logic for proper initialization
  /** @returns Promise resolving to the SVG root canvas. */
  getViewportAsync() {
    return console.log(
      "VIEWPORT_DEBUG: Returning root canvas immediately (SVG.js panzoom)"
    ), Promise.resolve(this.canvas);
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
  fitToWidth(t, e = 16, o = 1) {
    this.panZoom.fitWidth(t, e, o);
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
    const t = this.element.getBoundingClientRect(), e = Math.max(1, Math.round(t.width)), o = Math.max(1, Math.round(t.height));
    if (e === this._viewSizeW && o === this._viewSizeH) return;
    const i = this.canvas.viewbox();
    if (!i || ![i.x, i.y, i.width, i.height].every(Number.isFinite)) return;
    const s = i.width / (this._viewSizeW || e);
    this._viewSizeW = e, this._viewSizeH = o;
    const r = i.x + i.width / 2, a = i.y + i.height / 2, c = e * s, l = o * s;
    this.canvas.viewbox(r - c / 2, a - l / 2, c, l), this.options.viewPort = this.options.viewPort || {}, this.options.viewPort.originalWidth = e, this.options.viewPort.originalHeight = o, this.frameViewChanged();
  }
  /**
   * Bounding-box orientation of the current content (v1 contract):
   * `{orientation, width, height, left, top}` computed over all nodes with
   * 10px padding, falling back to the viewport dimensions when empty.
   */
  getOrientation() {
    const t = this.nodes?.allNodes ?? [], e = this.options.viewPort || {};
    let o = e.width ?? e.originalWidth ?? 800, i = e.height ?? e.originalHeight ?? 600, s = 0, r = 0, a = "landscape";
    if (t.length > 0) {
      let l = 1 / 0, d = 1 / 0, h = -1 / 0, u = -1 / 0;
      t.forEach((p) => {
        const m = p.options.x ?? 0, g = p.options.y ?? 0, y = p.options.width ?? 0, b = p.options.height ?? 0;
        l = Math.min(l, m - 10), d = Math.min(d, g - 10), h = Math.max(h, m + y + 10), u = Math.max(u, g + b + 10);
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
        !m || ![m.x, m.y, m.width, m.height].every(Number.isFinite) || (l = Math.min(l, m.x - 10), d = Math.min(d, m.y - 10), h = Math.max(h, m.x + m.width + 10), u = Math.max(u, m.y + m.height + 10));
      }
      s = Math.abs(l), r = Math.abs(d), o = h - l, i = u - d, i > o && (a = "portrait");
    }
    return { orientation: a, width: o, height: i, left: s, top: r };
  }
  // Selection Management
  setupSelectionHandling() {
    const t = (e) => {
      const o = e.target, i = document.activeElement;
      if (o && this.element?.contains(o) && i && i !== document.body && !this.element.contains(i)) i.blur?.();
      else if (o && i && i instanceof SVGElement && i !== this.canvas?.node && this.element?.contains(i)) {
        const s = o.closest?.("[data-node-id]");
        s && !s.contains(i) && i.blur?.();
      }
      e.pointerType === "touch" && e.isPrimary && o === this.canvas.node && this.selectedNodes.length === 1 && this.selectedNodes[0].beginNearbyTouchConnection(e) || (this._lastPointerDown = {
        x: e.clientX,
        y: e.clientY,
        onCanvas: !!o && (o === this.canvas.node || o.tagName?.toLowerCase() === "svg"),
        time: Date.now()
      });
    };
    window.addEventListener("pointerdown", t, !0), this._windowPointerDownHandler = t, this.canvas.on("click", (e) => {
      console.log(
        "SELECTION_DEBUG: Canvas click detected",
        e.target,
        "vs",
        this.canvas.node
      );
      const o = e.target === this.canvas.node || e.target && e.target.tagName === "svg";
      if (Date.now() - (this._rubberBandSelectedAt || 0) < 400) {
        this._rubberBandSelectedAt = 0;
        return;
      }
      const s = this._lastPointerDown, r = !!s && (!s.onCanvas || Math.hypot(
        (e.clientX ?? 0) - s.x,
        (e.clientY ?? 0) - s.y
      ) > 6);
      if (o && r) {
        console.log(
          "SELECTION_DEBUG: Drag-tail click (started on a handle/node or travelled) - not deselecting"
        );
        return;
      }
      o ? (console.log("SELECTION_DEBUG: Canvas clicked - deselecting all"), this.enteredGroupId = null, this.clearSelection(), this.clearLineCog(), this.options.events?.onCanvasClicked?.(e)) : console.log(
        "SELECTION_DEBUG: Click on non-canvas element, not deselecting"
      );
    }), this.canvas.on("dblclick", (e) => {
      if ((e.target === this.canvas.node || e.target && e.target.tagName === "svg") && !this.isReadOnly?.())
        try {
          const i = this.canvas.point(e.clientX, e.clientY), s = 120, r = 70, a = this.addNode({
            x: Math.round(i.x - s / 2),
            y: Math.round(i.y - r / 2),
            width: s,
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
    if (console.log(
      "SELECTION_DEBUG: Selecting nodes",
      t.map((i) => i.id),
      "addToSelection:",
      e
    ), this.clearLineCog(), t.some((i) => i?.isRemoved) && (t = t.filter((i) => !i.isRemoved), t.length === 0 && e))
      return;
    if (this._dragPolicies.length) {
      const i = this.screenSelection(t, e);
      t = i.nodes, e = i.addToSelection;
    }
    if (t.length === 1) {
      const i = this.getGroupIdOf(t[0]);
      if (this.enteredGroupId && i !== this.enteredGroupId && (this.enteredGroupId = null), i && i !== this.enteredGroupId) {
        const s = this.getGroupMembers(i);
        s.length > 1 && (t = s);
      }
    }
    e || this.clearSelection(), t.forEach((i) => {
      this.selectedNodes.includes(i) || (this.selectedNodes.push(i), i.onSelected());
    }), this.updateSelectionResizeRotate(), this.selectionChanged();
    const o = this.selectedNodes.length;
    o === 0 ? this.announce("No nodes selected") : o === 1 ? this.announce(`Node selected: ${this.selectedNodes[0].options.text || "(unnamed)"}`) : this.announce(`${o} nodes selected`), o > 1 && (this._hadGroupSelection = !0, this.options.events?.onGroupSelection?.(this.selectedNodes.slice()));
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
    if (console.log(
      "SELECTION_DEBUG: Updating resize/rotate for",
      this.selectedNodes.length,
      "selected nodes"
    ), this.nodes.allNodes.forEach((t) => {
      t.resizeRotate?.isEnabled?.() && (t.resizeRotate.disable(), console.log("SELECTION_DEBUG: Disabled resize/rotate on", t.id)), t.isConnectionHandlesEnabled?.() && (t.disableConnectionHandles(), console.log("SELECTION_DEBUG: Disabled connection handles on", t.id)), t.hideNodeCog?.();
    }), this.disableGroupResizeRotate(), this.selectedNodes.length === 0) {
      console.log(
        "SELECTION_DEBUG: No nodes selected - all resize/rotate disabled"
      );
      return;
    }
    if (!this.isReadOnly())
      if (this.selectedNodes.length === 1) {
        const t = this.selectedNodes[0];
        t.resizeRotate?.enable?.(), t.enableConnectionHandles?.(), t.showNodeCog?.(), console.log(
          "SELECTION_DEBUG: Enabled individual resize/rotate and connection handles on",
          t.id
        );
      } else
        console.log(
          "SELECTION_DEBUG: Creating group resize/rotate for",
          this.selectedNodes.length,
          "nodes (connection handles disabled for multi-selection)"
        ), this.createGroupResizeRotate();
  }
  // Node-level resize/rotate control (called by Node methods)
  /** Request resize/rotate enable for a specific node (checked against selection). */
  enableNodeResizeRotate(t) {
    this.selectedNodes.includes(t) ? console.log(
      "SELECTION_DEBUG: Node",
      t.id,
      "requested resize/rotate enable - already selected"
    ) : (console.log(
      "SELECTION_DEBUG: Node",
      t.id,
      "requested resize/rotate enable - selecting it"
    ), this.selectNodes([t], !1));
  }
  /** Disable resize/rotate for a specific node. */
  disableNodeResizeRotate(t) {
    console.log(
      "SELECTION_DEBUG: Node",
      t.id,
      "requested resize/rotate disable"
    ), t.resizeRotate?.isEnabled?.() && t.resizeRotate?.disable?.(), t.isConnectionHandlesEnabled() && t.disableConnectionHandles();
  }
  disableGroupResizeRotate() {
    console.log("SELECTION_DEBUG: Disabling group resize/rotate"), this.selectedNodes.forEach((t) => {
      t.disableResizeRotate();
    }), this.groupResizeRotate && (this.groupResizeRotate.remove(), this.groupResizeRotate = null);
  }
  createGroupResizeRotate() {
    console.log("SELECTION_DEBUG: Creating group resize/rotate controller"), this.groupResizeRotate && this.groupResizeRotate.remove();
    const t = this.calculateGroupBoundingBox();
    if (![t.x, t.y, t.width, t.height].every(
      Number.isFinite
    ) || t.width <= 0 || t.height <= 0)
      return;
    this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((o) => o.options.isLocked) || this.addGroupRotateHandle(t);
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
        const o = t.x + t.width / 2, i = t.y + t.height / 2, s = e.group().addClass("slatebox-group-rotate");
        Jl(s);
        const r = s.node;
        r.setAttribute("aria-label", "Rotate selection"), r.style.touchAction = "none";
        const { x: a, y: c, width: l, height: d } = t, h = [
          [a, c],
          [o, c],
          [a + l, c],
          [a + l, i],
          [a + l, c + d],
          [o, c + d],
          [a, c + d],
          [a, i]
        ], u = () => {
          const C = e.node.getScreenCTM?.(), M = C ? Math.hypot(C.a, C.b) : 1;
          return M > 0 && Number.isFinite(M) ? M : 1;
        }, f = () => th(s, h, u());
        s.__relayout = f, r.__relayout = f, f();
        const p = new eh();
        let m = !1, g = 0, y = { x: 0, y: 0 }, b = [];
        const _ = () => {
          const C = e.node.getScreenCTM();
          return C ? { x: C.a * o + C.c * i + C.e, y: C.b * o + C.d * i + C.f } : { x: 0, y: 0 };
        }, A = (C) => {
          const M = C * Math.PI / 180, O = Math.cos(M), I = Math.sin(M);
          b.forEach((R) => {
            const E = R.cx - o, T = R.cy - i, P = o + E * O - T * I, N = i + E * I + T * O, D = R.node.options.width || 0, G = R.node.options.height || 0, H = R.node.options.rotate = R.node.options.rotate || {};
            H.rotationAngle = C ? Ve(R.angle + C) : R.angle, R.node.position(P - D / 2, N - G / 2);
          });
        };
        let w = 0;
        const v = (C) => {
          if (!m) return;
          this.frameGestureStart("group-rotate");
          const M = Math.atan2(C.clientY - y.y, C.clientX - y.x), O = C.pointerType === "touch";
          w = yr((M - g) * 180 / Math.PI, { shift: C.shiftKey, coarse: O }), A(w);
          const I = _s(C);
          I && p.show(w, I.x, I.y, O);
        }, x = () => {
          m = !1, p.hide(), document.documentElement.style.cursor = "", r.removeAttribute("data-state"), r.__paintKnob?.(), window.removeEventListener("pointermove", v), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), window.removeEventListener("keydown", k, !0);
        }, S = () => {
          m && (x(), this.broadcast("onNodesMove", {
            nodeOptions: this.selectedNodes.map((C) => ct(C.options))
          }), this.announce(`Rotated the selection by ${Math.round(w)} degrees`), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        }, k = (C) => {
          C.key !== "Escape" || !m || (C.preventDefault(), C.stopImmediatePropagation(), x(), A(0), this.announce("Rotate cancelled"), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        };
        s.on("pointerdown", (C) => {
          C.preventDefault?.(), C.stopPropagation?.(), m = !0, w = 0, y = _(), g = Math.atan2(C.clientY - y.y, C.clientX - y.x), b = this.selectedNodes.map((M) => ({
            node: M,
            cx: (M.options.x || 0) + (M.options.width || 0) / 2,
            cy: (M.options.y || 0) + (M.options.height || 0) / 2,
            angle: M.options.rotate?.rotationAngle || 0
          })), r.setAttribute("data-state", "active"), r.__paintKnob?.(), f(), document.documentElement.style.cursor = gr, window.addEventListener("pointermove", v), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S), window.addEventListener("keydown", k, !0);
        });
      } catch {
      }
  }
  calculateGroupBoundingBox() {
    if (this.selectedNodes.length === 0)
      return { x: 0, y: 0, width: 100, height: 100 };
    let t = 1 / 0, e = 1 / 0, o = -1 / 0, i = -1 / 0;
    return this.selectedNodes.forEach((s) => {
      const r = this.rotatedBounds(s);
      t = Math.min(t, r.minX), e = Math.min(e, r.minY), o = Math.max(o, r.maxX), i = Math.max(i, r.maxY);
    }), {
      x: t,
      y: e,
      width: o - t,
      height: i - e
    };
  }
  createGroupHandle(t, e, o, i) {
    t.circle(8).fill("#4a90e2").stroke("#ffffff").attr("stroke-width", 2);
  }
  updateGroupHandle(t, e, o, i) {
    t.center(e[0], e[1]);
  }
  handleGroupResize(t) {
    console.log("SELECTION_DEBUG: Group resize event", t);
    const { box: e } = t.detail, o = this.calculateGroupBoundingBox(), i = e.width / o.width, s = e.height / o.height;
    this.selectedNodes.forEach((r) => {
      const a = r.svgGroup.bbox(), c = (a.x - o.x) * i, l = (a.y - o.y) * s, d = a.width * i, h = a.height * s;
      r.setSize(d, h), r.position(e.x + c, e.y + l);
    });
  }
  handleGroupRotate(t) {
    console.log("SELECTION_DEBUG: Group rotate event", t);
    const { angle: e } = t.detail, o = this.calculateGroupBoundingBox();
    o.x + o.width / 2, o.y + o.height / 2, this.selectedNodes.forEach((i) => {
      const s = i.getRotation();
      i.setRotation(s + e);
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
        } catch (o) {
          console.warn("SELECTION: a selection listener threw", o);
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
    const t = this._frameGestures.size > 0 || this._frameViewTimer !== null, e = this.selectedNodes.filter((i) => !i.isRemoved);
    if (e.length) {
      const i = this.screenRectOfNodes(e);
      return {
        kind: e.length === 1 ? "node" : "nodes",
        ids: e.map((s) => s.id),
        rect: i,
        topClearance: i ? this.measureTopClearance(e, i) : 0,
        moving: t
      };
    }
    const o = this._selectedLine;
    if (o) {
      let i = null;
      try {
        const s = o.connectable?.connector?.node;
        s?.isConnected && (i = yv(s.getBoundingClientRect()));
      } catch {
        i = null;
      }
      if (i)
        return {
          kind: "line",
          avoid: [o.node, this.getNode?.(o.childId)].filter(Boolean).map((a) => this.screenRectOfNodes([a])).filter((a) => !!a),
          ids: [o.associationId],
          rect: i,
          // The endpoint handles stand a little proud of the line.
          topClearance: 10,
          moving: t,
          line: { nodeId: o.node.id, associationId: o.associationId, childId: o.childId }
        };
    }
    return { kind: "none", ids: [], rect: null, topClearance: 0, moving: !1 };
  }
  /** The line selected on the canvas, with its association, or null. */
  getSelectedLine() {
    const t = this._selectedLine;
    if (!t) return null;
    const e = t.node.relationships, o = e?.associations?.find((i) => i.id === t.associationId) ?? e?.getAssociation?.(t.childId) ?? null;
    return !o || t.node.isRemoved ? null : { node: t.node, association: o };
  }
  /**
   * Remove the selected line, the same way the engine's own pill does (the change
   * is broadcast, saved and undoable like any removed connection). False when no
   * line is selected or the line may not be removed.
   */
  removeSelectedLine() {
    const t = this._selectedLine;
    if (!t || this.isReadOnly()) return !1;
    const o = t.node.relationships?.removeAssociation?.(t.associationId);
    return this.clearLineCog(), o !== !1;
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
  lineEndAnchor(t, e, o) {
    return this.nodes.one(t)?.connector?.currentAnchor?.(e, o) ?? null;
  }
  /** Whether an end of a line follows its note, is pinned to a spot on its edge, or is free. */
  lineEndState(t, e, o) {
    return this.nodes.one(t)?.connector?.endState?.(e, o) ?? null;
  }
  /**
   * Pin an end of a line where it is now ("pinned"), at a spot on its note's
   * edge ({x, y}), or let it follow its note ("follow"). Saved, shared and
   * undoable. False for a free end, or when the slate cannot be edited.
   */
  setLineEnd(t, e, o, i) {
    return this.isReadOnly() || this.isCommentOnly() ? !1 : !!this.nodes.one(t)?.connector?.setEnd?.(e, o, i);
  }
  /**
   * The line tool: a line follows the pointer from the note; a click or tap on
   * another note connects to it, on empty canvas leaves its end free there;
   * Escape cancels. Resolves with what happened (see LineTool.ts).
   */
  startLineFrom(t) {
    const e = typeof t == "string" ? this.nodes.one(t) : t;
    return Eb().startLineTool(this, e);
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
  setSelectedLine(t, e, o, i) {
    this.selectedNodes.length && this.clearSelection(), this._selectedLine = { node: t, associationId: e, childId: o, connectable: i }, this.scheduleSelectionFrame();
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
    this._destroyed || (kg(this.element), this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameViewTimer = setTimeout(() => {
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
    const e = t.rect, o = [
      t.kind,
      t.ids.join(","),
      t.moving,
      e ? [e.left, e.top, e.width, e.height].map((i) => Math.round(i)).join(",") : "-",
      Math.round(t.topClearance)
    ].join("|");
    if (o !== this._frameLastKey) {
      this._frameLastKey = o;
      try {
        this.options.events?.onSelectionFrame?.(t);
      } catch (i) {
        console.warn("SELECTION: onSelectionFrame threw", i);
      }
    }
  }
  /** The notes' (rotated) boxes, together, on screen. */
  screenRectOfNodes(t) {
    let e = 1 / 0, o = 1 / 0, i = -1 / 0, s = -1 / 0;
    for (const r of t) {
      const a = this.rotatedBounds(r);
      for (const [c, l] of [
        [a.minX, a.minY],
        [a.maxX, a.minY],
        [a.maxX, a.maxY],
        [a.minX, a.maxY]
      ]) {
        const d = this.worldToClient({ x: c, y: l });
        e = Math.min(e, d.x), o = Math.min(o, d.y), i = Math.max(i, d.x), s = Math.max(s, d.y);
      }
    }
    return [e, o, i, s].every(Number.isFinite) ? { left: e, top: o, right: i, bottom: s, width: i - e, height: s - o } : null;
  }
  /**
   * Room above the frame taken by the engine's handles: the top connect dot and
   * the rotate handle of one note, or the group's rotate knob. Read from what is
   * drawn when it is there, otherwise from the handles' known offsets.
   */
  measureTopClearance(t, e) {
    const o = this.getZoom?.() || 1;
    let i = 1 / 0;
    const s = (r) => {
      if (!r || !r.isConnected) return;
      const a = r.getBoundingClientRect();
      a.width > 0 && a.height > 0 && (a.right < e.left - Ac || a.left > e.right + Ac || a.top < e.top - 120 * Math.max(1, o) || a.top > e.bottom || (i = Math.min(i, a.top)));
    };
    if (t.length === 1) {
      const r = t[0];
      s(r.connectionHandles?.top?.node), this.element?.querySelectorAll?.(".svg_select_handle_rot").forEach((a) => s(a));
    } else if (this.groupResizeRotate)
      try {
        this.groupResizeRotate.node.querySelectorAll("circle").forEach((r) => s(r));
      } catch {
      }
    return Number.isFinite(i) && i < e.top ? Math.ceil(e.top - i) : t.length === 1 ? Math.ceil(35 * o + 9) : li + mr / 2 + 4;
  }
  /** Deselect a single node. */
  deselectNode(t) {
    this.selectedNodes.includes(t) && (console.log("SELECTION_DEBUG: Deselecting node", t.id), this.selectedNodes = this.selectedNodes.filter((e) => e !== t), t.onDeselected(), this.putAwaySelectionUi(t), this.selectionChanged(), this.selectedNodes.length === 0 ? this.disableGroupResizeRotate() : this.updateSelectionResizeRotate());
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
    console.log("SELECTION_DEBUG: Clearing selection"), this.selectedNodes.forEach((t) => {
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
    const e = t.options, o = e.x || 0, i = e.y || 0, s = e.width || 0, r = e.height || 0, a = e.rotate?.rotationAngle || 0;
    if (!a) return { minX: o, minY: i, maxX: o + s, maxY: i + r };
    const c = o + s / 2, l = i + r / 2, d = a * Math.PI / 180, h = Math.cos(d), u = Math.sin(d);
    let f = 1 / 0, p = 1 / 0, m = -1 / 0, g = -1 / 0;
    const y = [
      [o, i],
      [o + s, i],
      [o + s, i + r],
      [o, i + r]
    ];
    for (const [b, _] of y) {
      const A = b - c, w = _ - l, v = c + A * h - w * u, x = l + A * u + w * h;
      f = Math.min(f, v), p = Math.min(p, x), m = Math.max(m, v), g = Math.max(g, x);
    }
    return { minX: f, minY: p, maxX: m, maxY: g };
  }
  alignNodes(t, e) {
    const o = this.freeNodes(e || this.getSelectedNodes());
    !o || o.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(o, Pd(t, o.map((i) => this.layoutBoxOf(i))));
  }
  /**
   * Evenly distribute the selected (or given) nodes along an axis so the gaps
   * between them are equal; the outermost two stay put. axis: horizontal |
   * vertical. Broadcasts onNodesMove. No-op for < 3 nodes.
   */
  distributeNodes(t, e) {
    const o = this.freeNodes(e || this.getSelectedNodes());
    !o || o.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(o, Dd(t, o.map((i) => this.layoutBoxOf(i))));
  }
  layoutBoxOf(t) {
    const e = t.options;
    return { id: t.id, x: e.x || 0, y: e.y || 0, width: e.width || 0, height: e.height || 0, rotationAngle: e.rotate?.rotationAngle || 0 };
  }
  moveToPositions(t, e) {
    e.forEach((o, i) => t[i].position(o.x, o.y)), this.broadcast("onNodesMove", {
      nodeOptions: t.map((o) => ct(o.options))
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
    return t.forEach((o) => {
      e.set(o.id, o);
      const i = this.getGroupIdOf(o);
      i && this.getGroupMembers(i).forEach((s) => e.set(s.id, s));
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
    const o = "grp-" + be(8);
    return e.forEach((i) => {
      i.options.groupId = o;
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      nodeOptions: e.map((i) => ct(i.options))
    }), this.selectNodes(e), o;
  }
  /**
   * Ungroup: dissolve every group represented in the selected (or given) nodes by
   * clearing each member's groupId. Persists and keeps the nodes multi-selected.
   */
  ungroupNodes(t) {
    const e = this.freeNodes(t || this.getSelectedNodes()), o = /* @__PURE__ */ new Set();
    if (e.forEach((s) => {
      const r = this.getGroupIdOf(s);
      r && o.add(r);
    }), !o.size) return;
    const i = [];
    o.forEach((s) => {
      this.getGroupMembers(s).forEach((r) => {
        r.options.groupId = void 0, i.push(r);
      });
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      // Use an explicit null tombstone in the collaboration package. JSON/Yjs
      // transports may omit `undefined`, which would leave peers in the old
      // group forever instead of clearing it.
      nodeOptions: i.map((s) => ({
        ...ct(s.options),
        groupId: null
      }))
    }), this.selectNodes(i);
  }
  /**
   * Lock the selected (or given) nodes — and, for any grouped node, its whole
   * group — disabling drag/resize. Persists via onNodesMove.
   */
  lockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((o) => o.lock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((o) => ct(o.options))
    }), this.updateSelectionResizeRotate());
  }
  /** Unlock the selected (or given) nodes and their groups. */
  unlockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((o) => o.unlock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((o) => ct(o.options))
    }), this.updateSelectionResizeRotate());
  }
  /** True if every given (or selected) node is locked. */
  isSelectionLocked(t) {
    const e = t || this.getSelectedNodes();
    return e.length > 0 && e.every((o) => !!o.options.isLocked);
  }
  /**
   * Enter a group for individual-member editing (Miro double-click-into-group).
   * Selects `member` if given, else the first member. While entered, clicking a
   * member selects just that member instead of the whole group.
   */
  enterGroup(t, e) {
    const o = this.getGroupMembers(t);
    o.length && (this.enteredGroupId = t, this.selectNodes([e && o.includes(e) ? e : o[0]]));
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
      e || (e = !0, this._governedDragNode && this.governanceOf(this._governedDragNode)?.policy === t && this.cancelGovernedDrag("host"), this._dragPolicies = this._dragPolicies.filter((o) => o !== t), this.refreshGovernance());
    };
  }
  /**
   * Whether `node` may be dragged although the slate is view-only: a governed note whose policy says so
   * (viewOnlyMove), such as a learner's answer chip on a knowledge check. Never an ordinary note.
   */
  movesWhileViewOnly(t) {
    if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
    const e = this.governanceOf(t)?.capabilities;
    return !!(e?.canMove && e.viewOnlyMove);
  }
  /**
   * A small, transient effect on one note, by id: a ripple as an answer lands, a pulse on its lane, a glow on a right
   * answer, a gentle shake on one that is not (core/effects). Never saved. Answers whether anything was drawn. The
   * legacy Raphael shape has no effect() at all: hosts call it as slate.effect?.(...) and get nothing there.
   */
  effect(t, e, o = {}) {
    const i = typeof t == "string" ? this.nodes?.one?.(t) : null;
    return Iw(i, e, o);
  }
  /** Whether the note an element of the canvas belongs to (its [data-node-id] group) may be dragged on a view-only slate. */
  viewOnlyMoverAt(t) {
    const o = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    return !!o && this.movesWhileViewOnly(this.nodes.one(o));
  }
  /** The policy governing `node` and the note's capabilities, or null for an ordinary note. */
  governanceOf(t) {
    return !t || this._dragPolicies.length === 0 ? null : W0(this._dragPolicies, t);
  }
  /**
   * What may be done to `node` right now. Ordinary notes can do everything; so can
   * governed notes while their host is changing them (withPolicyAuthority).
   */
  capabilitiesOf(t) {
    if (this._policyAuthority > 0) return Bi;
    const e = this._dragPolicies.length === 0 ? Bi : this.governanceOf(t)?.capabilities ?? Bi, o = this.hostCapabilities(t);
    return o ? Object.freeze({ ...e, ...o }) : e;
  }
  /** True when the host's events.nodeCapabilities takes something away from `node`. */
  isHostNarrowed(t) {
    return this._policyAuthority === 0 && this.hostCapabilities(t) !== null;
  }
  /** What the host's events.nodeCapabilities takes away from `node` (only false values), or null. */
  hostCapabilities(t) {
    const e = this.options?.events?.nodeCapabilities;
    if (!t || typeof e != "function") return null;
    let o;
    try {
      o = e(t);
    } catch {
      return null;
    }
    if (!o || typeof o != "object") return null;
    const i = {};
    for (const s of gv) o[s] === !1 && (i[s] = !1);
    return Object.keys(i).length ? i : null;
  }
  /** True for a governed note that is a drawing of host state (left out of saves and undo). */
  isDerivedNode(t) {
    const e = this.governanceOf(t);
    return !!e && !e.capabilities.persist;
  }
  /** The notes among `nodes` (default: all) that no policy governs. */
  freeNodes(t) {
    const e = t ?? this.nodes.allNodes;
    return this._dragPolicies.length === 0 ? e : e.filter((o) => !this.governanceOf(o));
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
    const { text: o, selection: i, returnFocus: s } = t.draft;
    return e.editor.startInline({ text: o, selection: i ?? { start: o.length, end: o.length }, returnFocus: s, preventScroll: !0 }) === !0;
  }
  /**
   * Show the policies an ordinary note on the move (see DragPolicy.onFreeMove). Only a
   * single ordinary note is offered; a group drag and a governed note are not.
   */
  offerFreeMove(t, e) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const o of this._dragPolicies.slice())
        try {
          o.onFreeMove?.(t, e);
        } catch (i) {
          console.warn("DRAG_POLICY: onFreeMove threw", i);
        }
  }
  /**
   * Offer a dropped ordinary note to the policies (see DragPolicy.onFreeDrop). The first
   * that takes or refuses it decides; with none, the drop is an ordinary move.
   */
  offerFreeDrop(t, e, o) {
    if (!this._dragPolicies.length || this.governanceOf(t)) return null;
    for (const i of this._dragPolicies.slice()) {
      let s;
      try {
        s = i.onFreeDrop?.(t, e, o);
      } catch (r) {
        console.warn("DRAG_POLICY: onFreeDrop threw; the drop stays an ordinary move", r);
      }
      if (s === "taken" || s === "refused") return s;
    }
    return null;
  }
  /**
   * Offer several ordinary notes dropped together to the policies (see
   * DragPolicy.onFreeGroupDrop). The first that takes or refuses them decides; with none,
   * the drop is an ordinary move.
   */
  offerFreeGroupDrop(t, e, o) {
    if (!this._dragPolicies.length || t.some((i) => this.governanceOf(i))) return null;
    for (const i of this._dragPolicies.slice()) {
      let s;
      try {
        s = i.onFreeGroupDrop?.(t, e, o);
      } catch (r) {
        console.warn("DRAG_POLICY: onFreeGroupDrop threw; the drop stays an ordinary move", r);
      }
      if (s === "taken" || s === "refused") return s;
    }
    return null;
  }
  /** Tell the policies an ordinary note's words were committed (see DragPolicy.onFreeTextCommit). */
  offerFreeTextCommit(t) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const e of this._dragPolicies.slice())
        try {
          e.onFreeTextCommit?.(t);
        } catch (o) {
          console.warn("DRAG_POLICY: onFreeTextCommit threw", o);
        }
  }
  /** What each policy keeps with an undo record (see DragPolicy.undoState). Null when none keeps anything. */
  undoHostState() {
    const t = /* @__PURE__ */ new Map();
    for (const e of this._dragPolicies)
      if (typeof e.undoState == "function")
        try {
          t.set(e, e.undoState());
        } catch (o) {
          console.warn("DRAG_POLICY: undoState threw", o);
        }
    return t.size ? t : null;
  }
  /** This person's undo or redo went back to a record: hand each policy what it kept with it. */
  restoreUndoHostState(t, e) {
    const o = t instanceof Map ? t : null;
    for (const i of this._dragPolicies.slice())
      if (typeof i.onUndoRestore == "function")
        try {
          i.onUndoRestore(o?.get(i), e);
        } catch (s) {
          console.warn("DRAG_POLICY: onUndoRestore threw", s);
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
      } catch (o) {
        console.warn("DRAG_POLICY: onNotesReplaced threw", o);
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
    const o = (s) => typeof s == "string" && !!this.governanceOf(this.nodes.one(s));
    if (Array.isArray(e)) {
      const s = e.filter((r) => !o(r?.id));
      return s.length ? s.length === e.length ? e : s : null;
    }
    if (t === "addRelationship" || t === "removeRelationship")
      return o(e.parentId) || o(e.childId) ? null : e;
    let i = e;
    for (const s of ["nodeOptions", "nodes"]) {
      const r = i[s];
      if (Array.isArray(r)) {
        const a = r.filter((c) => !o(c?.id));
        if (a.length === r.length) continue;
        if (!a.length) return null;
        i = { ...i, [s]: a };
      } else if (r && typeof r == "object" && o(r.id))
        return null;
    }
    return /^onNode|^onLine/.test(t) && o(i.id) ? null : i;
  }
  /** A note arrived and is drawn: each policy hears of it (DragPolicy.onNodeAdded). */
  nodeAdded(t) {
    if (!this._destroyed) {
      for (const e of this._dragPolicies.slice())
        if (typeof e.onNodeAdded == "function")
          try {
            e.onNodeAdded(t);
          } catch (o) {
            console.warn("DRAG_POLICY: onNodeAdded threw", o);
          }
    }
  }
  /** Hand a line change that touches a governed note to the policy that governs it (once per policy). */
  offerGovernedLine(t, e) {
    if (t !== "addRelationship" && t !== "removeRelationship" && t !== "onLinePropertiesChanged") return;
    const o = t === "onLinePropertiesChanged" ? (Array.isArray(e) ? e : [e]).map((s) => s?.id) : [e?.parentId, e?.childId], i = /* @__PURE__ */ new Set();
    for (const s of o) {
      const r = typeof s == "string" ? this.governanceOf(this.nodes.one(s)) : null;
      if (!(!r || i.has(r.policy))) {
        i.add(r.policy);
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
    if (t = t.filter((i) => this.capabilitiesOf(i).canSelect), this._policyAuthority > 0) return { nodes: t, addToSelection: e };
    const o = (i) => !!this.governanceOf(i);
    return t.length > 1 ? t = t.filter((i) => !o(i)) : t.length === 1 && o(t[0]) && (e = !1), e && this.selectedNodes.some(o) && (e = !1), { nodes: t, addToSelection: e };
  }
  // ─── Coordinates and hit testing ────────────────────────────────────
  /** Convert a point on screen (clientX/clientY) to world coordinates. */
  clientToWorld(t) {
    const e = this.canvas.point(t.x, t.y);
    return { x: e.x, y: e.y };
  }
  /** Convert a world point to screen (client) coordinates, through the current pan and zoom. */
  worldToClient(t) {
    const o = this.canvas.node.getScreenCTM?.();
    return o ? {
      x: o.a * t.x + o.c * t.y + o.e,
      y: o.b * t.x + o.d * t.y + o.f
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
  hitTestNodes(t, e, o = {}) {
    const i = (e ?? this.nodes.allNodes).filter((s) => s && s !== o.exclude);
    return q0(t, i, o.padding ?? 0);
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
    const o = hi(this, t, e);
    return JSON.stringify(o);
  }
  /**
   * Load a v1-compatible JSON string or object into this slate.
   *
   * @param json - JSON string or SlateJSON object
   * @param preserve - If true, merge with existing nodes instead of replacing
   * @param skipZoom - If true, don't adjust zoom/pan after load
   * @param useMainCanvas - Reserved for future use
   */
  async loadJSON(t, e = !1, o = !1, i) {
    await di(t, this, e, o), this.collab?.documentLoaded?.(), this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0);
  }
  /**
   * Take a snapshot of the current slate state.
   * Used by undo/redo system.
   *
   * @returns SlateJSON object (not stringified)
   */
  snapshot() {
    return mh(this);
  }
  // ─── Export API ─────────────────────────────────────────────────
  /**
   * Export the slate as an SVG string.
   */
  svg(t, e) {
    return Wr(this, t, e);
  }
  /**
   * Export the slate as a PNG (async).
   */
  async png(t, e) {
    return Od(this, t, e);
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
    $d(this, t);
  }
  /** Apply pre-computed layout moves */
  applyLayout(t, e, o) {
    zd(this, t, e, o);
  }
  /** Package current node positions for layout transfer */
  packageLayout() {
    return Bd(this);
  }
  // ─── Lock display API ───────────────────────────────────────────
  /** Show lock icons on all locked nodes */
  displayLocks() {
    this.nodes.allNodes.forEach((t) => {
      t.options.isLocked && console.log("LOCK_DEBUG: Displaying lock for", t.id);
    });
  }
  /** Hide all lock icons */
  hideLocks() {
    console.log("LOCK_DEBUG: Hiding all locks");
  }
  // ─── Font loading ───────────────────────────────────────────────
  /** Load all fonts used by nodes in this slate */
  async loadAllFonts() {
    await Yh(this);
  }
};
Qo.NON_UNDOABLE = /* @__PURE__ */ new Set([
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
let Vn = Qo;
function bv(n, t) {
  return n.addNode({
    text: t.text,
    x: t.x || 100,
    y: t.y || 100,
    width: 150,
    height: 80,
    backgroundColor: "#fffde7",
    borderColor: "#ffd54f",
    borderWidth: 1,
    fontColor: "#333",
    fontSize: 12,
    isComment: !0,
    showMenu: !1,
    allowResize: !0,
    // Author/timestamp must be part of the node at creation so they're carried
    // by the onNodeAdded broadcast + the save. Setting them AFTER addNode left
    // them out of the persisted state, so they were lost on reload.
    commentAuthor: t.author,
    commentTimestamp: t.timestamp || Date.now()
  });
}
function wv(n, t) {
  const e = n.nodes.one(t);
  return !e || !e.options.isComment ? !1 : n.removeNode(t);
}
function vv(n) {
  return n.nodes.allNodes.filter(
    (t) => t.options.isComment === !0
  );
}
const xv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createComment: bv,
  getComments: vv,
  removeComment: wv
}, Symbol.toStringTag, { value: "Module" })), _v = ["svg", "fit", "align", "tokens"];
function Sv(n, t) {
  if (n === null) return null;
  if (!q(n)) return `${t} must be an object {svg, fit?, align?, tokens?}, or null.`;
  const e = Object.keys(n).filter((i) => !_v.includes(i));
  if (e.length) return `${t} has an unknown field: ${e.join(", ")}.`;
  if (n.fit !== void 0 && !Go.includes(n.fit)) return `${t}.fit must be one of: ${Go.join(", ")}.`;
  if (n.align !== void 0 && !Fo.includes(n.align)) return `${t}.align must be one of: ${Fo.join(", ")}.`;
  if (n.tokens !== void 0) {
    if (!q(n.tokens)) return `${t}.tokens must be an object of token names and colors.`;
    const i = Object.entries(n.tokens);
    if (i.length > xt.maxTokens) return `${t}.tokens may name at most ${xt.maxTokens} tokens.`;
    for (const [s, r] of i) {
      if (!xt.tokenName.test(s)) return `${t}.tokens has the name "${s.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
      const a = et({ type: "color" }, r, `${t}.tokens.${s}`);
      if (a) return a;
    }
  }
  if (typeof n.svg != "string") return `${t}.svg must be SVG markup: one <svg> element.`;
  const o = Or(n.svg);
  return o.ok ? null : `${t}.svg is not usable: ${o.message}`;
}
function Av() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["svg"],
    properties: {
      svg: {
        type: "string",
        maxLength: xt.maxChars,
        description: "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it."
      },
      fit: { type: "string", enum: [...Go], description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
      align: { type: "string", enum: [...Fo], description: "Where it sits when it does not fill the note (default xMidYMid)." },
      tokens: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 }
      }
    }
  };
}
function kv() {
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
const Cv = {
  artwork: {
    spec: () => ({ type: "custom", check: Sv, schema: Av() }),
    description: "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (n, t) => {
      if (t === null) {
        delete n.svgContent, delete n.artwork;
        return;
      }
      const e = Or(t.svg);
      if (!e.ok) return;
      const o = {
        fit: t.fit ?? "meet",
        align: t.align ?? "xMidYMid",
        tokens: Object.fromEntries(Object.entries(t.tokens ?? {}).map(([i, s]) => [i, s.trim()])),
        viewBox: e.viewBox,
        v: 1
      };
      n.svgContent = e.svg, n.artwork = o;
    },
    read: (n) => {
      const t = n.artwork;
      return !q(t) || typeof n.svgContent != "string" ? null : { fit: t.fit, align: t.align, tokens: { ...t.tokens || {} }, viewBox: Array.isArray(t.viewBox) ? [...t.viewBox] : null, chars: n.svgContent.length };
    }
  },
  role: {
    spec: () => ({ type: "enum", values: Ho, nullable: !0 }),
    description: "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
    store: (n, t) => {
      t === null ? delete n.sbRole : n.sbRole = t;
    },
    read: (n) => Ho.includes(n.sbRole) ? n.sbRole : null
  },
  part: {
    spec: () => ({ type: "custom", check: wd, schema: kv() }),
    description: "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (n, t) => {
      t === null ? delete n.sbPart : n.sbPart = { section: t.section, slot: t.slot, ...t.index !== void 0 ? { index: t.index } : {}, ...t.manual !== void 0 ? { manual: t.manual } : {} };
    },
    read: (n) => vd(n.sbPart) ? { ...n.sbPart } : null
  }
};
function Ev(n, t, e) {
  const o = [];
  return t.artwork !== void 0 && o.push({ type: "onNodeArtworkChanged", data: { id: n, svgContent: e.svgContent ?? null, artwork: e.artwork ?? null } }), t.role !== void 0 && o.push({ type: "onNodeOptionsChanged", data: { id: n, options: { sbRole: e.sbRole ?? null } } }), t.part !== void 0 && o.push({ type: "onNodeOptionsChanged", data: { id: n, options: { sbPart: e.sbPart ?? null } } }), o;
}
const Lt = (n) => ({
  store: (t, e) => {
    t[n] = e;
  },
  read: (t) => t[n]
}), Mv = ["solid", "dashed", "dotted", "combo"], Tv = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), Nv = ["front", "back"], Ov = ["left", "middle", "right"], Rv = ["top", "middle", "bottom"], Iv = 50, J = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...Lt("text") },
  shape: {
    spec: (n) => ({ type: "shape", values: n.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (n, t, e) => {
      if (delete n.ink, t && typeof t == "object") {
        const i = Br(t);
        i.ok && u0(n, i.shape);
        return;
      }
      const o = qo(e.shapes, t);
      n.shape = o, n.vectorPath = o, n.shapeHint = o, delete n.fillRule, delete n.textBox, delete n.shapeRef;
    },
    // A custom outline reads as its name, never its (long) path.
    // A named shape (or a shapeHint like "rect") reads as itself, even when
    // the note also stores its drawn path.
    read: (n) => {
      const t = String(n.shape || n.shapeHint || n.vectorPath || "rectangle");
      if (t === "custom" || /^[Mm]/.test(t.trim())) {
        const e = n.shapeRef?.name;
        return typeof e == "string" && e ? `custom:${e}` : "custom";
      }
      return t;
    }
  },
  x: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Left edge on the canvas.",
    store: (n, t) => {
      n.xPos = t, delete n.x;
    },
    read: (n) => Number(n.xPos ?? n.x ?? 0)
  },
  y: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Top edge on the canvas.",
    store: (n, t) => {
      n.yPos = t, delete n.y;
    },
    read: (n) => Number(n.yPos ?? n.y ?? 0)
  },
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...Lt("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...Lt("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (n, t) => {
      n.rotate = { ...n.rotate || {}, rotationAngle: t }, delete n.rotationAngle;
    },
    read: (n) => Number(n.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill colour.", ...Lt("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text colour.",
    store: (n, t) => {
      n.foregroundColor = t, n.fontColor = t;
    },
    read: (n) => n.fontColor ?? n.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border colour.", ...Lt("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...Lt("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...Lt("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: Mv }),
    description: "Border line style.",
    ...Lt("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...Lt("opacity") },
  fontFamily: {
    spec: (n) => ({ type: "enum", values: n.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (n, t, e) => {
      n.fontFamily = qo(e.fonts, t);
    },
    read: (n) => n.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...Lt("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: Ov }), description: "Horizontal text alignment.", ...Lt("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: Rv }), description: "Vertical text alignment.", ...Lt("textYAlign") },
  textOffset: {
    spec: () => ({ type: "point" }),
    description: "Moves the words from where their alignment puts them, in canvas units: {x: 0, y: 24} lowers them 24 (room for an icon above centred words). {x: 0, y: 0} for none.",
    store: (n, t) => {
      !t.x && !t.y ? delete n.textOffset : n.textOffset = { x: t.x, y: t.y };
    },
    read: (n) => ({ x: Number(n.textOffset?.x) || 0, y: Number(n.textOffset?.y) || 0 })
  },
  textLines: {
    spec: () => ({ type: "lineStyles", max: Iv }),
    description: "A style per paragraph of the words (the text split at line breaks), in order: null keeps the note's own, or {fontSize, color, weight} (a title above smaller lines in one note). An empty list styles every paragraph alike.",
    store: (n, t) => {
      t.length ? n.textLines = t.map((e) => e ? { ...e } : null) : delete n.textLines;
    },
    read: (n) => Array.isArray(n.textLines) ? n.textLines : []
  },
  animation: {
    spec: (n) => ({ type: "enum", values: n.animations, nullable: !0 }),
    description: "An entrance or looping animation, or null for none.",
    store: (n, t) => {
      n.animations = { ...n.animations || {}, vect: t ?? null };
    },
    read: (n) => n.animations?.vect ?? null
  },
  textOpacity: {
    spec: () => ({ type: "number", min: 0, max: 1 }),
    description: "Text opacity from 0 to 1.",
    store: (n, t) => {
      n.textOpacity = t;
    },
    // A note with none stored draws its text fully opaque (Node's default).
    read: (n) => n.textOpacity ?? 1
  },
  link: {
    spec: () => ({ type: "url", nullable: !0 }),
    description: "A web address the note opens (http or https), or null to remove it.",
    store: (n, t) => {
      t === null ? delete n.link : n.link = { show: !0, type: "url", data: `${t}`.trim() };
    },
    read: (n) => n.link?.show && n.link.type === "url" ? n.link.data : null
  },
  effect: {
    spec: (n) => ({ type: "enum", values: n.effects, nullable: !0 }),
    description: "A note effect such as dropShadow or postItNote, or null for none.",
    store: (n, t) => {
      n.filters = { ...n.filters || {}, vect: t ?? null };
    },
    read: (n) => n.filters?.vect ?? null
  },
  groupId: {
    spec: () => ({ type: "id", nullable: !0 }),
    description: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
    store: (n, t) => {
      t === null ? delete n.groupId : n.groupId = t;
    },
    read: (n) => n.groupId ?? null
  },
  templateCategory: {
    spec: () => ({ type: "string", minLength: 1, maxLength: 200, nullable: !0 }),
    description: "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labelling notes by theme (use groupId or text). null makes it an ordinary note.",
    store: (n, t) => {
      t === null ? (n.isCategory = !1, delete n.categoryName) : (n.isCategory = !0, n.categoryName = `${t}`.trim());
    },
    // Read the way the template conversation reads it: a category has a name.
    read: (n) => n.isCategory === !0 && n.categoryName ? n.categoryName : null
  },
  hiddenControls: {
    spec: () => ({ type: "list", values: dc }),
    description: "Controls left off this note's style bar: color (fill and border), text (text colour, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (n, t) => {
      for (const [e, o] of Object.entries(Xn)) n[o] = !t.includes(e);
    },
    read: (n) => dc.filter((t) => n[Xn[t]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (n, t) => {
      n.isLocked = t;
    },
    read: (n) => n.isLocked === !0
  },
  // Infographic keys (docs/infographics-engine-contract.md): paint is builder X's, type and
  // artwork builder Y's. Each lives in its own file so the two never edit this table.
  ...Gr,
  ...zh,
  ...Cv
}, bi = {
  order: {
    spec: { type: "enum", values: Nv },
    description: "Bring the note to the front or send it to the back."
  }
}, Pv = [...Object.keys(J), ...Object.keys(bi)], Dv = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), Yd = Object.keys(J).filter((n) => !Dv.has(n)), Vr = [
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
], Wd = {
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
}, qd = ["left", "right", "above", "below", "center"], Xd = ["row", "column", "grid"], Lv = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], $v = ["distribute-horizontal", "distribute-vertical"], Vd = ["row", "column", "grid", "circle", ...Lv, ...$v, "tidy", "tree"], Zd = ["text", "sticky"], zv = 75, Bv = Object.freeze({ x: 20, y: 20 }), Gv = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), Wi = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, kc = 200, Fv = Object.freeze([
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
function Zr(n = {}) {
  return {
    shapes: [...n.shapes ?? lh()],
    fonts: [...n.fonts ?? Fv],
    animations: Object.keys($r()),
    effects: [...Tv]
  };
}
function Kr(n = {}) {
  return { ...Gv, ...n.limits || {} };
}
class wt extends Error {
  constructor(t, e, o, i) {
    super(o), this.name = "OperationPlanError", this.code = t, this.status = e, i && (this.details = i);
  }
}
const Hv = ["bezier", "orthogonal", "straight", "linear", "curved"], jv = ["cubic", "quadratic"], Uv = ["solid", "dashed", "dotted"], Yv = ["follow", "pinned"], Cc = ["follow", "pinned", "top", "right", "bottom", "left"], rn = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line colour." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: Hv }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: jv }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: Uv }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: Yv },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: Cc },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: Cc },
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
}, Kd = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], Jd = Object.keys(rn).filter((n) => !Kd.includes(n)), qi = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, Zn = "__free_", Qd = ["linear", "radial"], tu = ["horizontal", "vertical", "diagonal"], eu = ["cover", "contain", "repeat"], js = 0.8, nu = Object.freeze({ maxOpacity: 0.3, minFrequency: 0.2, maxFrequency: 2, maxSeed: 9999 }), ou = Object.freeze({ minRadius: 20, maxRadius: 5e3, maxCoordinate: 1e6 }), iu = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, su = 2e3;
function Wv(n) {
  return typeof n == "string" && n.length <= su && iu.test(n) && !/(^|\/)\.\.(\/|$)/.test(n);
}
const _o = (n) => ({
  store: (t, e) => {
    t.options[n] = e;
  }
}), Ec = (n) => ({
  store: (t, e) => {
    t.options.viewPort = { ...t.options.viewPort || {}, [n]: e };
  }
}), Kn = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ..._o("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ..._o("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors or stops, direction?, angle?}} or {color, picture: {url, fit?, dim?}}, either with grain? {opacity, frequency?, seed?} and glows? (up to 4 {x, y, radius, color, opacity} in canvas units). A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (n, t) => {
      const e = { ...n.options.containerStyle || {}, ...au(t) };
      delete e.backgroundEffect;
      for (const i of Object.keys(e)) e[i] === void 0 && delete e[i];
      n.options.containerStyle = e;
      const o = n.options.style;
      if (q(o) && typeof o.id == "string") {
        const i = { ...q(o.overrides) ? o.overrides : {}, bg: t.color }, s = ex(t);
        s ? i.background = s : delete i.background, n.options.style = { ...o, overrides: i };
      }
    }
  },
  style: {
    spec: { type: "object" },
    description: "The style the slate wears, as a record: {id, overrides?: {bg?, palette?, fonts?: {display?, body?}}, v?}, or null to take it off. The look itself lives in the slate's background, its notes and its style art (real notes the app writes with the style); sent alone, the app wears the whole style.",
    store: (n, t) => {
      t === null ? delete n.options.style : n.options.style = t;
    }
  },
  mindMapMode: {
    spec: { type: "boolean" },
    description: "Mind map mode: the slate's style colors notes by their depth in the connected tree.",
    ..._o("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ..._o("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...Ec("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbours.", ...Ec("snapToObjects") },
  defaultLineColor: {
    spec: { type: "color" },
    description: "The slate's line colour: every connector and every note's line colour takes it, as the Colours panel does.",
    store: (n, t) => {
      n.options.defaultLineColor = t;
      for (const e of n.nodes) {
        e.options.lineColor = t;
        for (const o of e.relationships.associations) o.lineColor = t;
      }
    }
  },
  // The infographic record (docs/infographics-engine-contract.md 4.5, builder Y): the app owns
  // its schema; the engine checks only that it is plain JSON of a bounded size, and never reads it.
  infographic: {
    spec: { type: "custom", check: qv, schema: { type: ["object", "null"], description: "The infographic record the app keeps for this slate (its own schema), or null." } },
    description: "The infographic this slate is: the app's record of its sections, facts and theme, or null when it is an ordinary slate.",
    store: (n, t) => {
      t === null ? delete n.options.infographic : n.options.infographic = JSON.parse(JSON.stringify(t));
    }
  }
}, Mc = 2e5;
function Us(n, t = 0) {
  if (t > 64) return !1;
  if (n === null || typeof n == "boolean" || typeof n == "string") return !0;
  if (typeof n == "number") return Number.isFinite(n);
  if (Array.isArray(n)) return n.every((e) => Us(e, t + 1));
  if (typeof n == "object") {
    const e = Object.getPrototypeOf(n);
    return e !== Object.prototype && e !== null ? !1 : Object.values(n).every((o) => Us(o, t + 1));
  }
  return !1;
}
function qv(n, t) {
  return n === null ? null : !q(n) || !Us(n) ? `${t} must be an object of plain JSON values, or null.` : JSON.stringify(n).length > Mc ? `${t} must be at most ${Mc} characters as JSON.` : null;
}
function ru(n, t) {
  if (!q(n)) return [`${t} must be an object {color, gradient?}.`];
  const e = [];
  for (const i of Object.keys(n))
    ["color", "gradient", "picture", "grain", "glows"].includes(i) || e.push(`${t} has an unknown field: ${i}.`);
  n.grain !== void 0 && e.push(...Xv(n.grain, `${t}.grain`)), n.glows !== void 0 && e.push(...Vv(n.glows, `${t}.glows`));
  const o = et({ type: "color" }, n.color, `${t}.color`);
  if (o && e.push(o), n.gradient !== void 0 && n.picture !== void 0 && e.push(`${t} is a gradient or a picture, not both.`), n.picture !== void 0 && e.push(...Zv(n.picture, `${t}.picture`)), n.gradient !== void 0) {
    const i = n.gradient;
    if (!q(i)) return [...e, `${t}.gradient must be an object {type, colors or stops, direction?, angle?}.`];
    for (const r of Object.keys(i))
      ["type", "colors", "stops", "direction", "angle"].includes(r) || e.push(`${t}.gradient has an unknown field: ${r}.`);
    if (i.stops !== void 0) {
      const r = Qh(i.stops, `${t}.gradient.stops`);
      r && e.push(r);
    }
    i.angle !== void 0 && (typeof i.angle != "number" || !Number.isInteger(i.angle) || i.angle < 0 || i.angle > 359) && e.push(`${t}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const s = et({ type: "enum", values: Qd }, i.type, `${t}.gradient.type`);
    if (s && e.push(s), i.direction !== void 0) {
      const r = et({ type: "enum", values: tu }, i.direction, `${t}.gradient.direction`);
      r && e.push(r);
    }
    i.colors === void 0 && i.stops !== void 0 || (!Array.isArray(i.colors) || i.colors.length < 2 || i.colors.length > 8 ? e.push(`${t}.gradient.colors must list 2 to 8 colours.`) : i.colors.forEach((r, a) => {
      const c = et({ type: "color" }, r, `${t}.gradient.colors[${a}]`);
      c && e.push(c);
    }));
  }
  return e;
}
function Xv(n, t) {
  if (!q(n)) return [`${t} must be an object {opacity, frequency?, seed?}.`];
  const e = [];
  for (const a of Object.keys(n)) ["opacity", "frequency", "seed"].includes(a) || e.push(`${t} has an unknown field: ${a}.`);
  const { maxOpacity: o, minFrequency: i, maxFrequency: s, maxSeed: r } = nu;
  return (typeof n.opacity != "number" || !Number.isFinite(n.opacity) || n.opacity < 0 || n.opacity > o) && e.push(`${t}.opacity must be a number from 0 to ${o}.`), n.frequency !== void 0 && (typeof n.frequency != "number" || !Number.isFinite(n.frequency) || n.frequency < i || n.frequency > s) && e.push(`${t}.frequency must be a number from ${i} to ${s}.`), n.seed !== void 0 && !(Number.isInteger(n.seed) && n.seed >= 0 && n.seed <= r) && e.push(`${t}.seed must be a whole number from 0 to ${r}.`), e;
}
function Vv(n, t) {
  if (!Array.isArray(n) || n.length > Os) return [`${t} must list at most ${Os} glows {x, y, radius, color, opacity}.`];
  const e = [], { minRadius: o, maxRadius: i, maxCoordinate: s } = ou, r = (a) => typeof a == "number" && Number.isFinite(a);
  return n.forEach((a, c) => {
    const l = `${t}[${c}]`;
    if (!q(a)) {
      e.push(`${l} must be an object {x, y, radius, color, opacity}.`);
      return;
    }
    for (const h of Object.keys(a)) ["x", "y", "radius", "color", "opacity"].includes(h) || e.push(`${l} has an unknown field: ${h}.`);
    (!r(a.x) || !r(a.y) || Math.abs(a.x) > s || Math.abs(a.y) > s) && e.push(`${l}.x and ${l}.y must be numbers from -${s} to ${s}.`), (!r(a.radius) || a.radius < o || a.radius > i) && e.push(`${l}.radius must be a number from ${o} to ${i}.`);
    const d = et({ type: "color" }, a.color, `${l}.color`);
    d && e.push(d), (!r(a.opacity) || a.opacity < 0 || a.opacity > 1) && e.push(`${l}.opacity must be a number from 0 to 1.`);
  }), e;
}
function Zv(n, t) {
  if (!q(n)) return [`${t} must be an object {url, fit?, dim?}.`];
  const e = [];
  for (const o of Object.keys(n))
    ["url", "fit", "dim"].includes(o) || e.push(`${t} has an unknown field: ${o}.`);
  if (Wv(n.url) || e.push(`${t}.url must be an https address or a file this app stored (a path such as /files/...).`), n.fit !== void 0) {
    const o = et({ type: "enum", values: eu }, n.fit, `${t}.fit`);
    o && e.push(o);
  }
  return n.dim !== void 0 && (typeof n.dim != "number" || !Number.isFinite(n.dim) || n.dim < 0 || n.dim > js) && e.push(`${t}.dim must be a number from 0 to ${js}.`), e;
}
const Kv = /^[a-z][a-z-]{0,39}$/, Jv = ["bg", "palette", "fonts", "background"];
function Qv(n, t, e) {
  if (n === null) return [];
  if (!q(n)) return [`${t} must be an object {id, overrides?, v?} or null.`];
  const o = [];
  for (const s of Object.keys(n))
    ["id", "overrides", "v"].includes(s) || o.push(`${t} has an unknown field: ${s}.`);
  (typeof n.id != "string" || !Kv.test(n.id)) && o.push(`${t}.id must be a style name (lowercase letters and hyphens, at most 40).`), n.v !== void 0 && (typeof n.v != "number" || !Number.isInteger(n.v) || n.v < 1 || n.v > 1e3) && o.push(`${t}.v must be a whole number from 1 to 1000.`);
  const i = n.overrides;
  if (i === void 0) return o;
  if (!q(i)) return [...o, `${t}.overrides must be an object.`];
  for (const s of Object.keys(i))
    Jv.includes(s) || o.push(`${t}.overrides has an unknown field: ${s}.`);
  if (i.bg !== void 0) {
    const s = et({ type: "color" }, i.bg, `${t}.overrides.bg`);
    s && o.push(s);
  }
  if (i.background !== void 0) {
    const s = i.background, r = `${t}.overrides.background`;
    if (!q(s) || Object.keys(s).length !== 1 || !["gradient", "picture"].includes(Object.keys(s)[0]))
      o.push(`${r} must be {gradient} or {picture}.`);
    else {
      const a = typeof i.bg == "string" ? i.bg : "#ffffff";
      o.push(...ru({ color: a, ...s }, r).filter((c) => !c.startsWith(`${r}.color`)));
    }
  }
  if (i.palette !== void 0 && (!Array.isArray(i.palette) || i.palette.length < 1 || i.palette.length > 12 ? o.push(`${t}.overrides.palette must list 1 to 12 colors.`) : i.palette.forEach((s, r) => {
    const a = typeof s == "string" ? s.split("-") : [s];
    a.length > 2 && o.push(`${t}.overrides.palette[${r}] must be a color or a "from-to" pair.`);
    for (const c of a) {
      const l = et({ type: "color" }, c, `${t}.overrides.palette[${r}]`);
      if (l) {
        o.push(l);
        break;
      }
    }
  })), i.fonts !== void 0)
    if (!q(i.fonts)) o.push(`${t}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [s, r] of Object.entries(i.fonts))
        s !== "display" && s !== "body" ? o.push(`${t}.overrides.fonts has an unknown field: ${s}.`) : (typeof r != "string" || !e.some((a) => a.toLowerCase() === r.toLowerCase())) && o.push(`${t}.overrides.fonts.${s} must be a font this instance offers.`);
  return o;
}
const tx = (n) => {
  const t = (n % 180 + 180) % 180;
  return t < 22.5 || t >= 157.5 ? "vertical" : t >= 67.5 && t < 112.5 ? "horizontal" : "diagonal";
};
function au(n) {
  const t = n.gradient, e = n.picture, o = typeof t?.angle == "number" ? t.angle : void 0, i = Array.isArray(t?.stops) ? t.stops.map((s) => ({ offset: s.offset, color: s.color, ...s.opacity !== void 0 ? { opacity: s.opacity } : {} })) : void 0;
  return {
    backgroundColor: n.color,
    backgroundColorAsGradient: !!t,
    backgroundGradientType: t?.type ?? "linear",
    // An older reader draws the colors evenly spaced: with stops they are the stops' colors.
    backgroundGradientColors: t?.colors ?? i?.map((s) => s.color) ?? [],
    backgroundGradientStops: i,
    backgroundGrain: n.grain ? { ...n.grain } : void 0,
    backgroundGlows: n.glows?.length ? n.glows.map((s) => ({ ...s })) : void 0,
    backgroundGradientStrategy: t?.direction ?? (o !== void 0 ? tx(o) : "horizontal"),
    backgroundGradientAngle: t?.type === "linear" ? o : void 0,
    backgroundImage: e?.url,
    backgroundSize: e ? e.fit ?? "cover" : void 0,
    backgroundDim: e && e.dim ? e.dim : void 0
  };
}
function ex(n) {
  if (n.picture) {
    const { url: t, fit: e = "cover", dim: o = 0 } = n.picture;
    return { picture: { url: t, fit: e, dim: o } };
  }
  if (n.gradient) {
    const { type: t, colors: e, stops: o, angle: i } = n.gradient;
    return {
      gradient: {
        type: t,
        ...e ? { colors: [...e] } : {},
        ...o ? { stops: o.map((s) => ({ ...s })) } : {},
        ...t === "linear" && typeof i == "number" ? { angle: i } : {}
      }
    };
  }
  return null;
}
function nx() {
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
          bg: Rt({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: cu(), picture: lu() }
          }
        }
      }
    }
  };
}
function cu() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type"],
    description: "colors (spaced evenly) or stops (each at its own offset); stops win when both are given.",
    properties: {
      type: { type: "string", enum: [...Qd] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: Rt({ type: "color" }) },
      stops: { type: "array", minItems: 2, maxItems: 8, items: td() },
      direction: { type: "string", enum: [...tu] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function lu() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: su, pattern: iu.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...eu], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: js, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function ox() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: Rt({ type: "color" }),
      gradient: cu(),
      picture: lu(),
      grain: ix(),
      glows: { type: "array", maxItems: Os, items: sx() }
    }
  };
}
function ix() {
  const { maxOpacity: n, minFrequency: t, maxFrequency: e, maxSeed: o } = nu;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["opacity"],
    description: "Paper grain over the background. 0.05 to 0.1 reads as print.",
    properties: {
      opacity: { type: "number", minimum: 0, maximum: n },
      frequency: { type: "number", minimum: t, maximum: e, description: "Grain size: higher is finer (default 0.9)." },
      seed: { type: "integer", minimum: 0, maximum: o }
    }
  };
}
function sx() {
  const { minRadius: n, maxRadius: t } = ou;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["x", "y", "radius", "color", "opacity"],
    description: "A soft radial glow on the background, its center and radius in canvas units.",
    properties: {
      x: { type: "number" },
      y: { type: "number" },
      radius: { type: "number", minimum: n, maximum: t },
      color: Rt({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
const rx = ["ids", "text", "match", "all", "within", "groupId"], ax = ["ids", "text", "within", "groupId"];
function je(n, t) {
  if (!q(n)) return [`${t} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const e = [];
  for (const i of Object.keys(n))
    rx.includes(i) || e.push(`${t} has an unknown field: ${i}.`);
  const o = ax.filter((i) => n[i] !== void 0);
  if (o.length > 1 && e.push(`${t} must name notes one way, not by ${o.join(" and ")}.`), !o.length && n.all !== !0 && e.push(`${t} must name notes by ids, text, within, groupId or all: true.`), n.ids !== void 0 && (!Array.isArray(n.ids) || !n.ids.length || n.ids.some((i) => typeof i != "string" || !i)) && e.push(`${t}.ids must be a list of note ids.`), n.text !== void 0 && (typeof n.text != "string" || !n.text.trim()) && e.push(`${t}.text must be the text of a note.`), n.match !== void 0) {
    n.text === void 0 && e.push(`${t}.match goes with text.`);
    const i = et({ type: "enum", values: ["exact", "contains"] }, n.match, `${t}.match`);
    i && e.push(i);
  }
  if (n.all !== void 0 && n.all !== !0 && e.push(`${t}.all must be true when given.`), n.groupId !== void 0 && (typeof n.groupId != "string" || !n.groupId) && e.push(`${t}.groupId must be a group id.`), n.within !== void 0) {
    const i = n.within;
    q(i) && Object.keys(i).every((r) => ["x", "y", "width", "height"].includes(r)) && ["x", "y", "width", "height"].every((r) => typeof i[r] == "number" && Number.isFinite(i[r])) && i.width > 0 && i.height > 0 || e.push(`${t}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return e;
}
function cx() {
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
const Zt = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), lx = 320, hx = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, an = (n) => typeof n == "number" && Number.isFinite(n) && n >= 1 && n <= Zt.dimension ? Math.round(n) : void 0, dx = (n, t) => typeof n != "string" ? void 0 : n.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t) || void 0;
function hu(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const t = n, e = Object.keys(t).filter((r) => !["url", "width", "height", "alt"].includes(r));
  if (e.length) return { ok: !1, message: `has fields it does not take: ${e.join(", ")}.` };
  if (typeof t.url != "string" || t.url.length > Zt.urlLength || !hx.test(t.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const o = an(t.width), i = an(t.height);
  if (!o || !i) return { ok: !1, message: `width and height must be numbers from 1 to ${Zt.dimension}.` };
  if (t.alt !== void 0 && (typeof t.alt != "string" || t.alt.length > Zt.altLength))
    return { ok: !1, message: `alt must be text of at most ${Zt.altLength} characters.` };
  const s = dx(t.alt, Zt.altLength);
  return { ok: !0, photo: { url: t.url, width: o, height: i, ...s ? { alt: s } : {} } };
}
function ux(n, t) {
  const e = an(n) ?? 1, o = an(t) ?? 1, i = lx / Math.max(e, o);
  return { width: Math.max(20, Math.round(e * i)), height: Math.max(20, Math.round(o * i)) };
}
function fx(n, t) {
  n.photo = { ...t }, n.text = "", n.shape = "rectangle", n.vectorPath = "rectangle", n.shapeHint = "rectangle", n.image = t.url, n.imageOrigWidth = t.width, n.imageOrigHeight = t.height, n.imageFit = "cover", n.showTextTab = !1;
}
function a_(n) {
  const t = n?.photo;
  if (!t || typeof t != "object" || typeof n.image != "string" || !n.image) return null;
  const e = an(t.width), o = an(t.height);
  return !e || !o ? null : { url: n.image, width: e, height: o, ...typeof t.alt == "string" && t.alt ? { alt: t.alt } : {} };
}
const du = ["pen", "highlighter"];
function wi(n) {
  const t = n?.ink;
  return !!t && typeof t == "object" && Array.isArray(t.points) && du.includes(t.tool);
}
const Ot = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), Bt = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), px = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, Et = (n, t = 1) => {
  const e = 10 ** t;
  return Math.round(n * e) / e;
}, Ce = (n) => typeof n == "number" && Number.isFinite(n);
function uu(n) {
  if (!n || typeof n != "object" || Array.isArray(n)) return { ok: !1, message: "must be an object with the stroke's points." };
  const t = n, e = Object.keys(t).filter((l) => !["points", "tool", "color", "size"].includes(l));
  if (e.length) return { ok: !1, message: `has fields it does not take: ${e.join(", ")}.` };
  const o = t.tool === void 0 ? "pen" : t.tool;
  if (!du.includes(o)) return { ok: !1, message: "tool must be pen or highlighter." };
  const i = t.color === void 0 ? Bt.color : t.color;
  if (typeof i != "string" || !px.test(i)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const s = o === "highlighter" ? Bt.highlighterSize : Bt.penSize, r = t.size === void 0 ? s : t.size;
  if (!Ce(r) || r < Ot.minSize || r > Ot.maxSize)
    return { ok: !1, message: `size must be a number from ${Ot.minSize} to ${Ot.maxSize}.` };
  const a = t.points;
  if (!Array.isArray(a) || a.length < 1 || a.length > Ot.points)
    return { ok: !1, message: `points must be a list of 1 to ${Ot.points} points, each [x, y] or [x, y, pressure].` };
  const c = [];
  for (const l of a) {
    if (!Array.isArray(l) || l.length < 2 || l.length > 3 || !l.every(Ce))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [d, h, u = 0.5] = l;
    if (Math.abs(d) > Ot.coordinate || Math.abs(h) > Ot.coordinate)
      return { ok: !1, message: `each point must lie within ${Ot.coordinate} of the origin.` };
    if (u < 0 || u > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    c.push([d, h, u]);
  }
  return { ok: !0, ink: { tool: o, color: i.toLowerCase(), size: r, points: c } };
}
function vi(n, t = 1) {
  if (n.length <= 2) return n.slice();
  const e = [n[0]];
  for (let o = 1; o < n.length - 1; o += 1) {
    const i = e[e.length - 1];
    Math.hypot(n[o][0] - i[0], n[o][1] - i[1]) >= t && e.push(n[o]);
  }
  return e.push(n[n.length - 1]), e;
}
const So = (n, t, e) => n === "highlighter" ? t / 2 : Math.max(0.5, t / 2 * (0.5 + e));
function mx(n) {
  return n.length < 3 ? n : n.map((t, e) => {
    if (e === 0 || e === n.length - 1) return t;
    const o = n[e - 1], i = n[e + 1];
    return [(o[0] + 2 * t[0] + i[0]) / 4, (o[1] + 2 * t[1] + i[1]) / 4, t[2]];
  });
}
function fu(n, t, e = "pen") {
  const o = mx(vi(n, Math.max(0.5, t / 8))), i = (p, m, g, y, b = 8) => Array.from({ length: b + 1 }, (_, A) => {
    const w = y + Math.PI * A / b;
    return [p + Math.cos(w) * g, m + Math.sin(w) * g];
  }), s = o[0], r = o[o.length - 1];
  if (o.length < 2 || o.every((p) => Math.hypot(p[0] - s[0], p[1] - s[1]) < 0.5)) {
    const p = So(e, t, s[2]);
    return [...i(s[0], s[1], p, 0, 12), ...i(s[0], s[1], p, Math.PI, 12).slice(1, -1)];
  }
  const a = [], c = [];
  o.forEach((p, m) => {
    const g = o[Math.max(0, m - 1)], y = o[Math.min(o.length - 1, m + 1)];
    let b = y[0] - g[0], _ = y[1] - g[1];
    const A = Math.hypot(b, _) || 1;
    b /= A, _ /= A;
    const w = So(e, t, p[2]);
    a.push([p[0] - _ * w, p[1] + b * w]), c.push([p[0] + _ * w, p[1] - b * w]);
  });
  const l = (p, m) => Math.atan2(m[1] - p[1], m[0] - p[0]), d = l(o[o.length - 2], r) + Math.PI / 2, h = l(o[1], s) + Math.PI / 2, u = i(r[0], r[1], So(e, t, r[2]), d).slice(1, -1), f = i(s[0], s[1], So(e, t, s[2]), h).slice(1, -1);
  return [...a, ...u, ...c.reverse(), ...f];
}
function Tc(n, t = 0, e = 0) {
  const o = n.length;
  if (o < 3) return "";
  const i = (l) => n[(l + o) % o], s = (l, d) => [(l[0] + d[0]) / 2 - t, (l[1] + d[1]) / 2 - e], r = (l) => `${Et(l, 2)}`, a = s(i(0), i(1)), c = [`M${r(a[0])} ${r(a[1])}`];
  for (let l = 1; l <= o; l += 1) {
    const d = i(l), h = s(i(l), i(l + 1));
    c.push(`Q${r(d[0] - t)} ${r(d[1] - e)} ${r(h[0])} ${r(h[1])}`);
  }
  return c.join("") + "Z";
}
function gx(n) {
  let t = 1 / 0, e = 1 / 0, o = -1 / 0, i = -1 / 0;
  for (const [s, r] of n)
    s < t && (t = s), r < e && (e = r), s > o && (o = s), r > i && (i = r);
  return { x: t, y: e, width: Math.max(o - t, 1), height: Math.max(i - e, 1) };
}
function Jr(n) {
  const t = vi(n.points, 0.5), e = fu(t, n.size, n.tool), o = ao(Tc(e)), i = Et(o.x, 2), s = Et(o.y, 2), r = Et(Math.max(o.width, 1), 2), a = Et(Math.max(o.height, 1), 2), c = { x: i, y: s, width: r, height: a };
  return yx(c, n, { x: i, y: s, width: r, height: a }, Tc(e, i, s)), { x: i, y: s, width: r, height: a, options: c };
}
function yx(n, t, e, o) {
  const i = [];
  for (const [s, r, a] of vi(t.points, 0.5)) i.push(Et(s - e.x), Et(r - e.y), Et(a, 2));
  n.ink = { tool: t.tool, size: t.size, points: i, w: e.width, h: e.height }, n.text = "", n.shape = "custom", n.shapeHint = "custom", n.vectorPath = o, n.fillRule = "nonzero", n.textBox = null, n.backgroundColor = t.color, n.borderWidth = 0, n.borderColor = t.color, n.borderOpacity = 0, n.opacity = t.tool === "highlighter" ? Bt.highlighterOpacity : 1, n.filters = { vect: null, text: null }, n.showTextTab = !1, n.showShapeTab = !1, n.showAITab = !1, n.showImageTab = !1;
}
function bx(n) {
  if (!wi(n)) return null;
  const t = n.ink, e = Ce(t.w) && t.w > 0 && Ce(n.width) ? n.width / t.w : 1, o = Ce(t.h) && t.h > 0 && Ce(n.height) ? n.height / t.h : 1, i = Number(n.xPos ?? n.x ?? 0) || 0, s = Number(n.yPos ?? n.y ?? 0) || 0, r = [];
  for (let a = 0; a + 2 < t.points.length; a += 3) {
    const c = Ce(t.points[a + 2]) ? t.points[a + 2] : 0.5;
    r.push([Et(i + t.points[a] * e), Et(s + t.points[a + 1] * o), c]);
  }
  return { tool: t.tool, color: typeof n.backgroundColor == "string" ? n.backgroundColor : Bt.color, size: t.size, points: r };
}
function wx(n) {
  const t = vi(n, 1);
  if (t.length < 2) return null;
  const e = t.map((w) => [w[0], w[1]]), o = gx(e), i = Math.hypot(o.width, o.height);
  if (i < 12) return null;
  let s = 0;
  for (let w = 1; w < e.length; w += 1) s += Math.hypot(e[w][0] - e[w - 1][0], e[w][1] - e[w - 1][1]);
  const r = e[0], a = e[e.length - 1], c = Math.hypot(a[0] - r[0], a[1] - r[1]);
  if (c >= 0.92 * s) return { shape: "line", ...o, from: r, to: a };
  if (c > Math.max(0.25 * i, 24) || e.length < 8) return null;
  const l = 2 * (o.width + o.height);
  if (s > 1.6 * l) return null;
  const d = s / 48, h = [[e[0][0], e[0][1]]];
  let u = 0;
  for (let w = 1; w < e.length; w += 1) {
    let [v, x] = e[w - 1];
    const [S, k] = e[w];
    let C = Math.hypot(S - v, k - x);
    for (; C > 0 && u + C >= d; ) {
      const M = (d - u) / C;
      v += (S - v) * M, x += (k - x) * M, h.push([v, x]), C = Math.hypot(S - v, k - x), u = 0;
    }
    u += C;
  }
  const f = h.length;
  if (f < 8) return null;
  const p = [], m = Math.max(2, Math.round(f / 16));
  for (let w = 0; w < f; w += 1) {
    const v = h[(w - m + f) % f], x = h[w], S = h[(w + m) % f], k = [x[0] - v[0], x[1] - v[1]], C = [S[0] - x[0], S[1] - x[1]], M = k[0] * C[0] + k[1] * C[1];
    Math.acos(Math.max(-1, Math.min(1, M / ((Math.hypot(k[0], k[1]) || 1) * (Math.hypot(C[0], C[1]) || 1))))) > 0.95 && p.push(w);
  }
  const g = [];
  p.forEach((w, v) => {
    (v === 0 || w - p[v - 1] > m) && g.push(w);
  }), g.length > 1 && g[0] + f - g[g.length - 1] <= m && g.pop();
  const y = g.length;
  let b = 0;
  for (let w = 0; w < f; w += 1) {
    const [v, x] = h[w], [S, k] = h[(w + 1) % f];
    b += v * k - S * x;
  }
  const _ = Math.abs(b) / 2 / (o.width * o.height), A = (w) => ({ shape: w, ...o });
  return y <= 1 && _ > 0.62 && _ < 0.92 ? A("ellipse") : y === 3 && _ < 0.7 ? A("triangle") : y === 4 && _ < 0.7 && g.filter((v) => {
    const [x, S] = h[v], k = o.x + o.width / 2, C = o.y + o.height / 2;
    return Math.abs(x - k) < o.width * 0.2 || Math.abs(S - C) < o.height * 0.2;
  }).length >= 3 ? A("diamond") : y >= 3 && y <= 5 && _ >= 0.78 ? A("rectangle") : y <= 2 && _ > 0.62 && _ < 0.92 ? A("ellipse") : null;
}
function pu(n) {
  const t = bx(n);
  if (!t || t.tool !== "pen") return null;
  const e = wx(t.points);
  if (!e) return null;
  const o = typeof n.groupId == "string" && n.groupId ? { groupId: n.groupId } : {};
  if (e.shape === "line") {
    const r = t.points.reduce((c, l) => c + l[2], 0) / t.points.length;
    return { ...Jr({ tool: "pen", color: t.color, size: t.size, points: [[...e.from, r], [...e.to, r]] }).options, ...o };
  }
  const i = Math.max(20, Et(e.width)), s = Math.max(20, Et(e.height));
  return {
    ...o,
    x: Et(e.x + (e.width - i) / 2),
    y: Et(e.y + (e.height - s) / 2),
    width: i,
    height: s,
    text: "",
    shape: e.shape,
    vectorPath: e.shape,
    shapeHint: e.shape,
    backgroundColor: "#ffffff",
    borderColor: t.color,
    borderWidth: Math.min(8, Math.max(1, Math.round(t.size / 2))),
    borderOpacity: 1,
    borderStyle: "solid",
    opacity: 1,
    fontFamily: "Manrope",
    fontSize: 20,
    fontColor: "#000000",
    foregroundColor: "#000000",
    textXAlign: "middle",
    textYAlign: "middle",
    lineColor: t.color,
    lineWidth: 3,
    filters: { vect: null, text: null },
    animations: { vect: null, text: null }
  };
}
const vx = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, mu = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function xn(n, t, e, o, i, { required: s = !0, plural: r = `${o}s` } = {}) {
  const a = [];
  if (n === void 0 && !s) return a;
  if (!q(n) || s && !Object.keys(n).length)
    return [s ? `${e} requires at least one ${o}.` : `${e} ${r} must be an object.`];
  const c = Object.keys(n).filter((l) => !t.includes(l));
  c.length && a.push(`${e} contains unsupported ${r}: ${c.join(", ")}.`);
  for (const [l, d] of Object.entries(n))
    t.includes(l) && i(l, d, a);
  return a;
}
function Nc(n, t) {
  return (e, o, i) => {
    const s = bi[e]?.spec ?? J[e].spec(n), r = et(s, o, `${t} ${e}`);
    r && i.push(r);
  };
}
function Oc(n) {
  return (t, e, o) => {
    const i = et(rn[t].spec, e, `${n} ${t}`);
    i && o.push(i);
  };
}
function Yt(n) {
  return Array.isArray(n) && n.length > 0 && n.every((t) => typeof t == "string" && t.length > 0);
}
function xx(n, t = {}) {
  const e = Zr(t), o = Kr(t), i = t.userMessage || "";
  if (!q(n)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const s = [];
  for (const h of Object.keys(n))
    h !== "message" && h !== "operations" && s.push(`The plan has an unknown field: ${h}.`);
  (typeof n.message != "string" || !n.message.trim()) && s.push("A natural completion message is required."), !Array.isArray(n.operations) || n.operations.length === 0 ? s.push("At least one slate operation is required.") : n.operations.length > o.operationsPerPlan && s.push(`A plan cannot contain more than ${o.operationsPerPlan} operations.`);
  const r = !!t.existingNodeIds?.length, a = new Set((t.existingNodeIds || []).filter(Boolean)), c = !!t.existingConnectionIds?.length, l = new Set((t.existingConnectionIds || []).filter(Boolean)), d = (h, u) => {
    r && q(h) && Array.isArray(h.ids) && h.ids.some((f) => !a.has(f)) && s.push(`${u} references notes that are not in the slate.`);
  };
  return (Array.isArray(n.operations) ? n.operations : []).forEach((h, u) => {
    const f = `Operation ${u + 1}`;
    if (!q(h) || !Vr.includes(h.kind)) {
      s.push(`${f} has an unsupported kind.`);
      return;
    }
    const p = Wd[h.kind], m = Object.keys(h).filter((g) => !p.includes(g));
    for (const g of m) s.push(`${f} has an unknown field: ${g}.`);
    switch (h.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(h.count) || h.count < 1 || h.count > o.notesPerAdd) && s.push(`${f} count must be an integer from 1 to ${o.notesPerAdd}.`), h.preset !== void 0) {
          const w = et({ type: "enum", values: Zd }, h.preset, `${f} preset`);
          w && s.push(w);
        }
        const g = q(h.placement) && h.placement.connect === !0, y = h.media !== void 0;
        if (y) {
          const w = vh(h.media);
          w.ok || s.push(`${f} media ${w.message}`), h.count !== 1 && s.push(`${f} adds one media note at a time (count 1).`);
          for (const v of ["shape", "preset", "text"])
            h[v] !== void 0 && s.push(`${f} is a media note, so it takes no ${v}.`);
          g && s.push(`${f} is a media note, so it cannot copy and connect from another note.`);
        }
        const b = h.photo !== void 0;
        if (b) {
          const w = hu(h.photo);
          w.ok || s.push(`${f} photo ${w.message}`), h.count !== 1 && s.push(`${f} adds one photo note at a time (count 1).`);
          for (const v of ["shape", "preset", "text", "media"])
            h[v] !== void 0 && s.push(`${f} is a photo note, so it takes no ${v}.`);
          g && s.push(`${f} is a photo note, so it cannot copy and connect from another note.`);
        }
        const _ = h.ink !== void 0;
        if (_) {
          const w = uu(h.ink);
          w.ok || s.push(`${f} ink ${w.message}`), h.count !== 1 && s.push(`${f} adds one ink stroke at a time (count 1).`);
          for (const v of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            h[v] !== void 0 && s.push(`${f} is an ink stroke, so it takes no ${v}.`);
        }
        if (!y && !b && !_ && (h.shape !== void 0 || h.preset === void 0 && !g)) {
          const w = et(J.shape.spec(e), h.shape, `${f} shape`);
          w && s.push(w);
        }
        for (const w of ["text", "width", "height"]) {
          if (h[w] === void 0) continue;
          const v = et(J[w].spec(e), h[w], `${f} ${w}`);
          v && s.push(v);
        }
        h.x === void 0 != (h.y === void 0) && s.push(`${f} needs both x and y, or neither.`);
        for (const w of ["x", "y"]) {
          if (h[w] === void 0) continue;
          const v = et(J[w].spec(e), h[w], `${f} ${w}`);
          v && s.push(v);
        }
        h.ids !== void 0 && (!Yt(h.ids) || new Set(h.ids).size !== h.ids.length ? s.push(`${f} ids must be a list of different note ids.`) : h.ids.some((w) => !Wi.test(w)) ? s.push(`${f} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(h.count) && h.ids.length > h.count && s.push(`${f} has more ids than notes to add.`));
        const A = h.placement;
        if (A !== void 0)
          if (!q(A))
            s.push(`${f} placement must be an object.`);
          else {
            const w = h.x !== void 0 ? ["arrangement", "gap", ...A.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const v of Object.keys(A))
              w.includes(v) || s.push(
                h.x !== void 0 && ["relativeTo", "direction", "connect"].includes(v) ? `${f} gives x and y, so placement cannot also give ${v}.` : `${f} placement has an unknown field: ${v}.`
              );
            A.connect !== void 0 && (typeof A.connect != "boolean" ? s.push(`${f} placement.connect must be true or false.`) : A.connect && (A.relativeTo === void 0 && s.push(`${f} placement.connect needs relativeTo, the note to copy and connect from.`), A.direction === "center" && s.push(`${f} cannot connect a note placed at the centre of another; choose left, right, above or below.`))), A.relativeTo !== void 0 && typeof A.relativeTo != "string" ? s.push(`${f} placement.relativeTo must be a note id.`) : A.relativeTo && r && !a.has(A.relativeTo) && s.push(`${f} references a note that is not in the slate.`);
            for (const [v, x] of [["direction", qd], ["arrangement", Xd]]) {
              if (A[v] === void 0) continue;
              const S = et({ type: "enum", values: x }, A[v], `${f} placement.${v}`);
              S && s.push(S);
            }
            if (A.gap !== void 0) {
              const v = et({ type: "number", min: 0, max: 2e3 }, A.gap, `${f} placement.gap`);
              v && s.push(v);
            }
          }
        s.push(...xn(h.style, Yd, f, "node style", Nc(e, f), { required: !1 })), Yt(h.ids) && h.ids.forEach((w) => a.add(w));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const g = je(h.target, `${f} target`);
        if (s.push(...g), g.length || d(h.target, f), h.kind === "update_nodes" && s.push(...xn(h.changes, Pv, f, "node change", Nc(e, f), { plural: "changes" })), h.kind === "delete_nodes" && q(h.target) && h.target.all === !0 && Object.keys(h.target).length === 1 && !mu.test(i) && s.push(`${f} cannot delete every note without an explicit request.`), h.kind === "arrange_nodes") {
          const y = et({ type: "enum", values: Vd }, h.layout, `${f} layout`);
          if (y && s.push(y), h.gap !== void 0) {
            const b = et({ type: "number", min: 0, max: 2e3 }, h.gap, `${f} gap`);
            b && s.push(b);
          }
        }
        return;
      }
      case "tidy_ink": {
        const g = je(h.target, `${f} target`);
        s.push(...g), g.length || d(h.target, f), h.ids !== void 0 && (!Yt(h.ids) || new Set(h.ids).size !== h.ids.length ? s.push(`${f} ids must be a list of different note ids.`) : h.ids.some((y) => !Wi.test(y)) ? s.push(`${f} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : h.ids.forEach((y) => a.add(y)));
        return;
      }
      case "duplicate_nodes": {
        const g = je(h.target, `${f} target`);
        if (s.push(...g), g.length || d(h.target, f), h.offset !== void 0) {
          const y = et({ type: "point" }, h.offset, `${f} offset`);
          y && s.push(y);
        }
        h.ids !== void 0 && (!Yt(h.ids) || new Set(h.ids).size !== h.ids.length ? s.push(`${f} ids must be a list of different note ids.`) : h.ids.some((y) => !Wi.test(y)) ? s.push(`${f} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : q(h.target) && Yt(h.target.ids) && h.ids.length > h.target.ids.length && s.push(`${f} has more ids than notes to copy.`)), Yt(h.ids) && h.ids.forEach((y) => a.add(y));
        return;
      }
      case "connect_nodes": {
        const g = je(h.from, `${f} from`);
        if (s.push(...g), g.length || d(h.from, f), q(h.to) && h.to.point !== void 0) {
          Object.keys(h.to).length !== 1 && s.push(`${f} to must be a note selector or {point}, not both.`);
          const _ = et({ type: "point" }, h.to.point, `${f} to.point`);
          _ && s.push(_);
        } else {
          const _ = je(h.to, `${f} to`);
          s.push(..._), _.length || d(h.to, f);
        }
        h.ids !== void 0 && (!Yt(h.ids) || new Set(h.ids).size !== h.ids.length ? s.push(`${f} ids must be a list of different connector ids.`) : h.ids.some((_) => _.length > kc) && s.push(`${f} connector ids can be at most ${kc} characters.`)), s.push(...xn(h.style, Jd, f, "connection style", Oc(f), { required: !1 })), Yt(h.ids) && h.ids.forEach((_) => l.add(_));
        const y = h.from?.ids, b = h.to?.ids;
        Yt(y) && Yt(b) && y.forEach((_) => b.forEach((A) => l.add(`${_}->${A}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const g = h.connectionIds !== void 0, y = h.from !== void 0 || h.to !== void 0;
        if (g && y && s.push(`${f} names connectors by connectionIds or by from and to, not both.`), !g && !y && s.push(`${f} requires connectionIds or both from and to note selectors.`), g && (Yt(h.connectionIds) ? c && h.connectionIds.some((b) => !l.has(b)) && s.push(`${f} references connectors that are not in the slate.`) : s.push(`${f} connectionIds must be a list of connector ids.`)), y)
          for (const b of ["from", "to"]) {
            const _ = je(h[b], `${f} ${b}`);
            s.push(..._), _.length || d(h[b], f);
          }
        if (h.kind === "update_connections") {
          s.push(...xn(h.changes, Object.keys(rn), f, "connection change", Oc(f)));
          const b = q(h.changes) ? h.changes : {};
          b.toNote !== void 0 && b.toPoint !== void 0 && s.push(`${f} moves the far end with toNote or toPoint, not both.`), b.fromNote !== void 0 && b.fromPoint !== void 0 && s.push(`${f} moves the starting end with fromNote or fromPoint, not both.`), b.ends !== void 0 && (b.fromEnd !== void 0 || b.toEnd !== void 0) && s.push(`${f} sets ends, or fromEnd and toEnd, not both.`), b.toPoint !== void 0 && b.toEnd !== void 0 && s.push(`${f} cannot pin a far end it leaves free (toPoint with toEnd).`), b.fromPoint !== void 0 && (b.toPoint !== void 0 || b.fromEnd !== void 0) && s.push(`${f} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        s.push(
          ...xn(h.changes, Object.keys(Kn), f, "slate change", (g, y, b) => {
            if (g === "background") {
              b.push(...ru(y, `${f} background`));
              return;
            }
            if (g === "style") {
              b.push(...Qv(y, `${f} style`, e.fonts));
              return;
            }
            const _ = et(Kn[g].spec, y, `${f} ${g}`);
            _ && b.push(_);
          })
        ), q(h.changes) && h.changes.background !== void 0 && !vx.test(i) && s.push(`${f} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: s.length === 0, errors: s };
}
const $ = (n) => n.options.id, zt = (n, t) => J[t].read(n.options), qt = (n) => ({
  x: zt(n, "x"),
  y: zt(n, "y"),
  width: Number(n.options.width ?? 120),
  height: Number(n.options.height ?? 80)
}), Je = (n) => !!n.targetPoint || `${n.childId || ""}`.startsWith(Zn), Cn = (n, t) => `${n}->${t}`;
function Jo(n) {
  return JSON.parse(JSON.stringify(n ?? null));
}
function gu(n) {
  const t = n?.nodes && !Array.isArray(n.nodes), e = t ? n.v2 ?? n : null, o = t ? {
    options: Jo(e.options || {}),
    nodes: (e.freeNodes?.() ?? e.nodes.allNodes ?? []).map((i) => _x(i?.v2 ?? i))
  } : Jo(n || {});
  return o.options || (o.options = {}), o.nodes = (Array.isArray(o.nodes) ? o.nodes : []).map((i) => {
    const s = i?.options ? i : { options: { ...i || {} }, relationships: i?.relationships };
    return s.options.relationships && delete s.options.relationships, s.relationships = { ...s.relationships || {}, associations: [...s.relationships?.associations || []] }, s.relationships.associations.forEach((r) => {
      r.parentId || (r.parentId = s.options.id), r.id || (r.id = Cn(r.parentId, r.childId));
    }), s;
  }), o;
}
function _x(n) {
  const t = Jo(n.options || {});
  t.x !== void 0 && (t.xPos = t.x, delete t.x), t.y !== void 0 && (t.yPos = t.y, delete t.y), t.fontColor !== void 0 && t.foregroundColor === void 0 && (t.foregroundColor = t.fontColor);
  const e = typeof n.getRotation == "function" ? n.getRotation() : void 0;
  typeof e == "number" && (t.rotate = { ...t.rotate || {}, rotationAngle: e });
  const o = n.relationships, i = typeof o?.getAssociations == "function" ? o.getAssociations() : Array.from(o?.associations || []);
  return {
    options: t,
    relationships: {
      associations: i.map(({ parent: s, child: r, ...a }) => Jo(a))
    }
  };
}
function Se(n) {
  const t = /* @__PURE__ */ new Set(), e = [];
  for (const o of n.nodes)
    for (const i of o.relationships.associations)
      t.has(i.id) || (t.add(i.id), e.push({ node: o, association: i }));
  return e;
}
const Xi = (n) => `${n ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function ne(n, t, e) {
  const o = n.nodes;
  if (t.ids)
    return t.ids.map((i) => o.find((s) => $(s) === i)).filter(Boolean);
  if (t.text !== void 0) {
    const i = Xi(t.text), s = o.filter(
      (r) => t.match === "contains" ? Xi(r.options.text).includes(i) : Xi(r.options.text) === i
    );
    if (s.length > 1 && t.all !== !0)
      throw new wt(
        "ambiguous_selector",
        400,
        `${e} "${t.text}" matches ${s.length} notes (${s.map($).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: s.map((r) => ({ id: $(r), text: r.options.text ?? "" })) }
      );
    return s;
  }
  if (t.within) {
    const i = t.within;
    return o.filter((s) => {
      const r = qt(s);
      return r.x >= i.x && r.y >= i.y && r.x + r.width <= i.x + i.width && r.y + r.height <= i.y + i.height;
    });
  }
  return t.groupId !== void 0 ? o.filter((i) => i.options.groupId === t.groupId) : t.all === !0 ? [...o] : [];
}
const Vi = (n) => ({ ...qt(n), rotation: Number(zt(n, "rotationAngle")) || 0 }), Sx = (n) => ({ x: n.x + n.width / 2, y: n.y + n.height / 2 });
function Ax(n, t, e, o, i, s) {
  const r = (f) => n.nodes.find((p) => $(p) === f), a = (f) => {
    throw new wt("invalid_operation_plan", 400, `${i} ${f}`);
  }, c = (f) => {
    throw new wt("no_match", 409, `${i} names no note ${JSON.stringify(f)} on the slate.`);
  }, l = (f, p) => {
    f !== p && (f.relationships.associations = f.relationships.associations.filter((m) => m !== e), p.relationships.associations.push(e));
  };
  let d = t;
  if (o.toNote !== void 0) {
    const f = r(o.toNote) ?? c(o.toNote);
    e.childId = $(f), delete e.targetPoint, e.targetAnchor = null;
  } else o.toPoint !== void 0 && (Je(e) || (e.childId = `${Zn}${s()}`), e.targetPoint = { x: o.toPoint.x, y: o.toPoint.y }, e.targetAnchor = null);
  if (o.fromNote !== void 0) {
    const f = r(o.fromNote) ?? c(o.fromNote);
    e.parentId = $(f), e.sourceAnchor = null, l(d, f), d = f;
  } else if (o.fromPoint !== void 0) {
    Je(e) && a(`keeps one end on a note: the far end of ${e.id} is already free.`);
    const f = r(e.childId) ?? c(e.childId), p = Hl(e);
    for (const m of Object.keys(e)) delete e[m];
    Object.assign(e, p, {
      parentId: $(f),
      childId: `${Zn}${s()}`,
      targetPoint: { x: o.fromPoint.x, y: o.fromPoint.y }
    }), l(d, f), d = f;
  }
  e.parentId === e.childId && a(`cannot connect ${e.id} from a note to itself.`);
  const h = (f) => {
    if (f === "target" && Je(e)) return e.targetPoint;
    const p = r(f === "source" ? e.parentId : e.childId);
    if (!p) return null;
    const m = f === "source" ? e.sourceAnchor : e.targetAnchor;
    return m ? Gl(Vi(p), m) : Sx(Vi(p));
  }, u = (f, p, m) => {
    if (f === "target" && Je(e)) {
      m && a(`cannot pin or follow the far end of ${e.id}: it is free, on no note.`);
      return;
    }
    const g = f === "source" ? "sourceAnchor" : "targetAnchor";
    if (p === "follow") e[g] = null;
    else if (p !== "pinned") e[g] = Um(p);
    else if (!e[g]) {
      const y = r(f === "source" ? e.parentId : e.childId), b = h(f === "source" ? "target" : "source");
      y && b && (e[g] = Fl(Vi(y), b));
    }
  };
  return o.ends !== void 0 && (u("source", o.ends, !1), u("target", o.ends, !1)), o.fromEnd !== void 0 && u("source", o.fromEnd, !0), o.toEnd !== void 0 && u("target", o.toEnd, !0), d;
}
function kx() {
  const n = "abcdefghijklmnopqrstuvwxyz0123456789";
  let t = "";
  for (let e = 0; e < 12; e += 1) t += n[Math.floor(Math.random() * n.length)];
  return t;
}
function Cx(n) {
  const t = (s) => {
    const r = (parseInt(s, 16) || 0) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  }, e = (s) => 0.2126 * t(s.substr(1, 2)) + 0.7152 * t(s.substr(3, 2)) + 0.0722 * t(s.substr(-2)), o = (s, r) => {
    const [a, c] = [e(s), e(r)];
    return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
  }, i = /^#[0-9a-f]{6}$/i.test(n) ? n : "#7aa2c8";
  return o(i, "#ffffff") > o(i, "#000000") ? "#ffffff" : "#000000";
}
function Ex(n, t, e) {
  return n.x < t.x + t.width + e && n.x + n.width + e > t.x && n.y < t.y + t.height + e && n.y + n.height + e > t.y;
}
function Mx(n, t, e, o, i, s) {
  let r = n;
  for (let a = 0; a <= t.length; a += 1) {
    const c = t.filter((h) => r.some((u) => Ex({ ...u, width: e, height: o }, h, s)));
    if (!c.length) return r;
    let l = 0, d = 0;
    i === "left" ? l = Math.min(...c.map((h) => h.x - s)) - Math.max(...r.map((h) => h.x + e)) : i === "above" ? d = Math.min(...c.map((h) => h.y - s)) - Math.max(...r.map((h) => h.y + o)) : i === "below" || i === "center" ? d = Math.max(...c.map((h) => h.y + h.height + s)) - Math.min(...r.map((h) => h.y)) : l = Math.max(...c.map((h) => h.x + h.width + s)) - Math.min(...r.map((h) => h.x)), r = r.map((h) => ({ x: h.x + l, y: h.y + d }));
  }
  return r;
}
function yu(n, t) {
  if (t) {
    const e = n.nodes.find((i) => $(i) === t);
    if (e) return e;
    const o = n.nodes.filter((i) => `${i.options.text ?? ""}`.trim().toLowerCase() === t.trim().toLowerCase());
    if (o.length === 1) return o[0];
  }
  return [...n.nodes].sort((e, o) => qt(o).x + qt(o).width - (qt(e).x + qt(e).width))[0];
}
function Ys(n, t) {
  const e = t === "grid" ? Math.ceil(Math.sqrt(n)) : n;
  return Array.from({ length: n }, (o, i) => ({
    row: t === "column" ? i : t === "grid" ? Math.floor(i / e) : 0,
    column: t === "column" ? 0 : t === "grid" ? i % e : i
  }));
}
function Tx(n, t, e, o) {
  const i = t.count, s = t.placement || {}, r = s.gap ?? (s.connect ? zv : 48);
  if (t.x !== void 0 && t.y !== void 0) {
    const u = s.arrangement || "row";
    return { points: Ys(i, u).map(({ row: p, column: m }) => ({
      x: t.x + m * (e + r),
      y: t.y + p * (o + r)
    })), arrangement: u, gap: r };
  }
  const a = yu(n, s.relativeTo), c = a ? qt(a) : { x: 0, y: 0, width: 160, height: 100 }, l = s.direction || "right", d = s.arrangement || (["left", "right"].includes(l) ? "column" : "row"), h = Ys(i, d).map(({ row: u, column: f }) => {
    let p = c.x + f * (e + r), m = c.y + u * (o + r);
    return l === "right" && (p += c.width + r), l === "left" && (p -= e + r), l === "below" && (m += c.height + r), l === "above" && (m -= o + r), { x: p, y: m };
  });
  return { points: Mx(h, n.nodes.map(qt), e, o, l, r), arrangement: d, gap: r };
}
function Nx(n, t) {
  if (!n) return { childId: `${Zn}${t()}` };
  const e = n.match(/->(__free_.+)$/);
  return { id: n, childId: e ? e[1] : `${Zn}${n.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function Zi(n, t) {
  if (!n.has(t)) return t;
  let e = 2;
  for (; n.has(`${t}~${e}`); ) e += 1;
  return `${t}~${e}`;
}
const Ki = (n, t) => JSON.stringify([n, t]);
function _n(n, t, e) {
  return new wt(
    "id_taken",
    409,
    `${n} names ${t} ids already in use: ${e.join(", ")}. Choose new ids, or name the existing ${t}s in a later operation.`,
    { ids: e }
  );
}
const Rc = (n, t) => JSON.stringify(n) === JSON.stringify(t), Ox = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], Ji = (n) => JSON.parse(JSON.stringify(n)), Ao = 1e6, Ic = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, Ue = (n) => ({ id: $(n), ...qt(n), rotationAngle: zt(n, "rotationAngle") });
function Pc(n, t, e = {}) {
  const o = Zr(e), i = Kr(e), s = e.idFactory || kx, r = gu(n), a = xx(t, {
    ...e,
    existingNodeIds: r.nodes.map($),
    existingConnectionIds: Se(r).map(({ association: u }) => u.id)
  });
  if (!a.valid)
    throw new wt("invalid_operation_plan", 400, a.errors.join(" "), { errors: a.errors });
  const c = JSON.stringify(r), l = r.nodes.length, d = [], h = {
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
  if (t.operations.forEach((u, f) => {
    const p = f + 1, m = `Operation ${p}`, g = { operation: p, kind: u.kind, matched: [], changed: [] };
    h.operations.push(g);
    const y = () => h.warnings.push(`${m} matched no notes.`), b = (w) => {
      h.skipped.push({ operation: p, id: $(w), reason: "locked" });
    }, _ = (w) => {
      const v = r.nodes.length + w;
      if (w > 0 && v > i.notesPerSlate && v > l)
        throw new wt(
          "note_limit",
          422,
          `${m} would leave ${v} notes; a slate can hold at most ${i.notesPerSlate} notes.`,
          { limit: i.notesPerSlate, operation: p }
        );
    }, A = (w, v) => {
      if (v > 0 && w > i.connectorsPerSlate)
        throw new wt(
          "connector_limit",
          422,
          `${m} would leave ${w} connectors; a slate can hold at most ${i.connectorsPerSlate} connectors.`,
          { limit: i.connectorsPerSlate, operation: p }
        );
    };
    switch (u.kind) {
      case "add_nodes": {
        if (u.ink !== void 0) {
          const tt = uu(u.ink);
          if (!tt.ok) throw new wt("invalid_operation_plan", 400, `${m} ink ${tt.message}`, { operation: p });
          const At = new Set(r.nodes.map($)), _t = u.ids?.[0] || s();
          if (g.matched.push(_t), At.has(_t)) {
            if (!e.replay) throw _n(m, "note", [_t]);
          } else {
            _(1);
            const nt = Jr(tt.ink), le = { ...nt.options, id: _t, name: _t };
            J.x.store(le, nt.x, o), J.y.store(le, nt.y, o), r.nodes.push({ options: le, relationships: { associations: [] } }), g.changed.push(_t), h.created.push(_t);
          }
          d.push({ ...u, ids: [_t] });
          return;
        }
        const w = u.preset ? V0[u.preset] : void 0, v = u.placement?.connect === !0, x = v ? r.nodes.find((tt) => $(tt) === u.placement.relativeTo) : void 0;
        if (v && !x)
          throw new wt("no_match", 409, `${m} placement.relativeTo names no note on the slate to connect from.`, { operation: p });
        if (x && x.options.isLocked === !0) {
          b(x);
          return;
        }
        const S = u.shape ?? w?.shape, k = x ? qt(x) : void 0, C = typeof S == "string" && S.toLowerCase() === "triangle", M = S && typeof S == "object" ? bu(S) : 0, O = u.media !== void 0 ? vh(u.media) : null;
        if (O && !O.ok) throw new wt("invalid_operation_plan", 400, `${m} media ${O.message}`, { operation: p });
        const I = u.photo !== void 0 ? hu(u.photo) : null;
        if (I && !I.ok) throw new wt("invalid_operation_plan", 400, `${m} photo ${I.message}`, { operation: p });
        const R = O?.ok ? gh(O.media.provider) : I?.ok ? ux(I.photo.width, I.photo.height) : void 0, E = u.width ?? R?.width ?? w?.width ?? k?.width ?? (C ? 150 : M ? Math.round(M >= 1 ? 180 : 180 * M) : 180), T = u.height ?? R?.height ?? w?.height ?? k?.height ?? (C ? 130 : M ? Math.round(M >= 1 ? 180 / M : 180) : 110), P = x ?? yu(r, u.placement?.relativeTo), N = u.style?.backgroundColor || w?.style?.backgroundColor || P?.options.backgroundColor || "#7aa2c8", { points: D, arrangement: G, gap: H } = Tx(r, u, E, T), F = new Set(Se(r).map(({ association: tt }) => tt.id)), B = new Set(r.nodes.map($)), z = (u.ids || []).filter((tt) => B.has(tt));
        if (z.length && !e.replay) throw _n(m, "note", z);
        const Q = D.map((tt, At) => u.ids?.[At] || s());
        _(Q.filter((tt) => !B.has(tt)).length), x && A(F.size + Q.filter((tt) => !B.has(tt)).length, Q.length), D.forEach(({ x: tt, y: At }, _t) => {
          const nt = Q[_t];
          if (g.matched.push(nt), B.has(nt)) return;
          const le = u.text ? u.count > 1 ? u.text.replace(/\{n\}/g, `${_t + 1}`) : u.text : "", Le = x ? Ji(x.options) : void 0;
          if (Le) for (const ee of Ox) delete Le[ee];
          const te = Le ? { ...Le, id: nt, name: nt, text: le, width: E, height: T } : {
            id: nt,
            name: nt,
            text: le,
            defaultShaped: !0,
            width: E,
            height: T,
            backgroundColor: N,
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
          S && J.shape.store(te, S, o), J.x.store(te, tt, o), J.y.store(te, At, o), x || J.foregroundColor.store(te, Cx(N), o);
          for (const [ee, xi] of Object.entries(w?.style || {})) J[ee].store(te, xi, o);
          for (const [ee, xi] of Object.entries(u.style || {})) J[ee].store(te, xi, o);
          if (O?.ok && xh(te, O.media), I?.ok && fx(te, I.photo), r.nodes.push({ options: te, relationships: { associations: [] } }), g.changed.push(nt), h.created.push(nt), x) {
            const ee = Zi(F, Cn($(x), nt));
            F.add(ee), x.relationships.associations.push({ id: ee, parentId: $(x), childId: nt, ...qi }), h.connected.push(ee);
          }
        });
        const { placement: yt, ...dt } = u;
        d.push({
          ...dt,
          ids: Q,
          x: D[0].x,
          y: D[0].y,
          placement: { arrangement: G, gap: H, ...x ? { relativeTo: $(x), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const w = ne(r, u.target, `${m} target`);
        g.matched = w.map($), w.length || y();
        const v = [];
        for (const x of w) {
          if (x.options.isLocked === !0 && u.changes.locked !== !1) {
            b(x);
            continue;
          }
          const S = JSON.stringify(x.options);
          for (const [k, C] of Object.entries(u.changes))
            bi[k] || J[k].store(x.options, C, o);
          Rx(x.options, u.changes), v.push($(x)), JSON.stringify(x.options) !== S && g.changed.push($(x));
        }
        if (u.changes.order && v.length) {
          const x = new Set(v), S = r.nodes.map($), k = r.nodes.filter((M) => x.has($(M))), C = r.nodes.filter((M) => !x.has($(M)));
          r.nodes = u.changes.order === "front" ? [...C, ...k] : [...k, ...C], r.nodes.forEach((M, O) => {
            const I = $(M);
            x.has(I) && S[O] !== I && !g.changed.includes(I) && g.changed.push(I);
          });
        }
        h.updated.push(...v), v.length && d.push({ kind: "update_nodes", target: { ids: v }, changes: u.changes });
        return;
      }
      case "delete_nodes": {
        const w = ne(r, u.target, `${m} target`);
        if (g.matched = w.map($), w.length || y(), !u.target.ids && r.nodes.length > 1 && w.length === r.nodes.length && !mu.test(e.userMessage || ""))
          throw new wt("invalid_operation_plan", 400, `${m} cannot delete every note without an explicit request.`);
        const x = /* @__PURE__ */ new Set();
        for (const S of w)
          S.options.isLocked === !0 ? b(S) : x.add($(S));
        r.nodes = r.nodes.filter((S) => !x.has($(S)));
        for (const S of r.nodes)
          S.relationships.associations = S.relationships.associations.filter(
            (k) => !x.has(k.parentId) && !x.has(k.childId)
          );
        g.changed = [...x], h.deleted.push(...x), x.size && d.push({ kind: "delete_nodes", target: { ids: [...x] } });
        return;
      }
      case "tidy_ink": {
        const w = ne(r, u.target, `${m} target`).filter((k) => wi(k.options));
        g.matched = w.map($), w.length || y();
        const v = new Set(r.nodes.map($)), x = [], S = [];
        for (const k of w) {
          if (k.options.isLocked === !0) {
            b(k);
            continue;
          }
          const C = pu(k.options);
          if (!C) continue;
          const M = $(k), O = u.ids?.[S.length] || s();
          if (v.has(O)) throw _n(m, "note", [O]);
          v.add(O);
          const I = r.nodes.indexOf(k), R = { ...C, id: O, name: O };
          J.x.store(R, C.x, o), J.y.store(R, C.y, o), r.nodes[I] = { options: R, relationships: k.relationships };
          for (const E of r.nodes)
            for (const T of E.relationships.associations)
              T.parentId === M && (T.parentId = O), T.childId === M && (T.childId = O);
          x.push(M), S.push(O);
        }
        g.changed = S, h.deleted.push(...x), h.created.push(...S), w.length && !S.length && h.warnings.push(`${m} found no stroke that looks like a shape or a straight line.`), S.length && d.push({ kind: "tidy_ink", target: { ids: x }, ids: S });
        return;
      }
      case "duplicate_nodes": {
        const w = ne(r, u.target, `${m} target`);
        g.matched = w.map($), w.length || y();
        const v = u.offset ?? Bv, x = new Set(r.nodes.map($)), S = (u.ids || []).filter((R) => x.has(R));
        if (S.length && !e.replay) throw _n(m, "note", S);
        const k = w.map((R, E) => u.ids?.[E] || s());
        _(k.filter((R) => !x.has(R)).length);
        for (const R of w) {
          const E = zt(R, "x") + v.x, T = zt(R, "y") + v.y;
          if (Math.abs(E) > Ao || Math.abs(T) > Ao)
            throw new wt(
              "invalid_operation_plan",
              400,
              `${m} would put the copy of ${$(R)} at ${E}, ${T}; a note's position must be from -${Ao} to ${Ao}.`
            );
        }
        const C = new Map(w.map((R, E) => [$(R), k[E]])), M = /* @__PURE__ */ new Map();
        w.forEach((R, E) => {
          const T = k[E];
          if (x.has(T)) return;
          const P = { options: { ...Ji(R.options), id: T, name: T }, relationships: { associations: [] } };
          J.x.store(P.options, zt(R, "x") + v.x, o), J.y.store(P.options, zt(R, "y") + v.y, o), r.nodes.push(P), M.set(T, P), g.changed.push(T), h.created.push(T);
        });
        const O = new Set(Se(r).map(({ association: R }) => R.id));
        let I = 0;
        for (const R of w) {
          const E = M.get(C.get($(R)));
          if (E)
            for (const T of R.relationships.associations) {
              const P = C.get(T.childId);
              if (!P || Je(T)) continue;
              const N = Zi(O, Cn($(E), P));
              O.add(N), E.relationships.associations.push({ ...Ji(T), id: N, parentId: $(E), childId: P }), h.connected.push(N), I += 1;
            }
        }
        A(O.size, I), w.length && d.push({ kind: "duplicate_nodes", target: { ids: w.map($) }, ids: k, offset: { ...v } });
        return;
      }
      case "connect_nodes": {
        const w = ne(r, u.from, `${m} from`), v = u.to?.point, x = v ? [] : ne(r, u.to, `${m} to`);
        (!w.length || !v && !x.length) && y();
        const S = w.length * (v ? 1 : x.length);
        if (S > i.connectorsPerOperation)
          throw new wt(
            "connector_limit",
            422,
            `${m} would join ${S} pairs of notes; one operation may join at most ${i.connectorsPerOperation}.`,
            { limit: i.connectorsPerOperation }
          );
        const k = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map();
        for (const { association: E } of Se(r)) {
          k.add(E.id);
          const T = Ki(E.parentId, E.childId);
          C.has(T) || C.set(T, E.id);
        }
        const M = [], O = [], I = [];
        let R = 0;
        for (const E of w) {
          const T = $(E), P = v ? [null] : x.filter((N) => $(N) !== T);
          if (E.options.isLocked === !0) {
            P.length && b(E), R += P.length;
            continue;
          }
          P.length && I.push(T);
          for (const N of P) {
            const D = u.ids?.[R];
            if (R += 1, !N) {
              const B = Nx(D, s), z = B.id ?? Cn(T, B.childId);
              if (k.has(z)) {
                e.replay || M.push(z), O.push(z), g.matched.push(z);
                continue;
              }
              E.relationships.associations.push({ id: z, parentId: T, childId: B.childId, targetPoint: { ...v }, ...qi, ...u.style || {} }), k.add(z), O.push(z), g.matched.push(z), g.changed.push(z), h.connected.push(z);
              continue;
            }
            const G = $(N), H = C.get(Ki(T, G));
            if (H) {
              O.push(H), g.matched.push(H);
              continue;
            }
            if (D && k.has(D)) {
              e.replay || M.push(D), O.push(D), g.matched.push(D);
              continue;
            }
            const F = D || Zi(k, Cn(T, G));
            E.relationships.associations.push({ id: F, parentId: T, childId: G, ...qi, ...u.style || {} }), k.add(F), C.set(Ki(T, G), F), O.push(F), g.matched.push(F), g.changed.push(F), h.connected.push(F);
          }
        }
        if (M.length) throw _n(m, "connector", M);
        if (k.size > i.connectorsPerSlate && g.changed.length)
          throw new wt(
            "connector_limit",
            422,
            `A slate can hold at most ${i.connectorsPerSlate} connectors; this plan would leave ${k.size}.`,
            { limit: i.connectorsPerSlate }
          );
        g.changed.length && d.push({
          kind: "connect_nodes",
          from: { ids: I },
          to: v ? { point: { ...v } } : { ids: x.map($) },
          ids: O,
          ...u.style ? { style: u.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let w;
        if (u.connectionIds) {
          const v = new Set(u.connectionIds);
          w = Se(r).filter(({ association: x }) => v.has(x.id));
        } else {
          const v = new Set(ne(r, u.from, `${m} from`).map($)), x = new Set(ne(r, u.to, `${m} to`).map($));
          w = Se(r).filter(
            ({ association: S }) => v.has(S.parentId) && x.has(S.childId) || x.has(S.parentId) && v.has(S.childId)
          );
        }
        if (g.matched = w.map(({ association: v }) => v.id), w.length || h.warnings.push(`${m} matched no connectors.`), u.kind === "disconnect_nodes") {
          for (const { node: v, association: x } of w)
            v.relationships.associations = v.relationships.associations.filter((S) => S !== x);
          g.changed = [...g.matched], h.disconnected.push(...g.matched), w.length && d.push({ kind: "disconnect_nodes", connectionIds: g.matched });
          return;
        }
        for (const { node: v, association: x } of w) {
          const S = JSON.stringify([$(v), x]), k = Object.entries(u.changes).filter(([M]) => !Kd.includes(M));
          for (const [M, O] of k) x[rn[M].field || M] = O;
          const C = Ax(r, v, x, u.changes, m, s);
          JSON.stringify([$(C), x]) !== S && g.changed.push(x.id);
        }
        h.connectionsUpdated.push(...g.matched), w.length && d.push({ kind: "update_connections", connectionIds: g.matched, changes: u.changes });
        return;
      }
      case "arrange_nodes": {
        const w = ne(r, u.target, `${m} target`);
        g.matched = w.map($), w.length || y();
        const v = w.filter((T) => T.options.isLocked !== !0 ? !0 : (b(T), !1));
        if (!v.length) return;
        const x = u.layout;
        let S;
        if (Ic[x]) S = Pd(Ic[x], v.map(Ue));
        else if (x === "distribute-horizontal" || x === "distribute-vertical")
          S = Dd(x === "distribute-horizontal" ? "horizontal" : "vertical", v.map(Ue));
        else if (x === "tidy") {
          const T = new Set(v.map($)), P = r.nodes.filter((N) => !T.has($(N))).map(Ue);
          S = Ld(v.map(Ue), P, { gap: u.gap ?? 20 });
        } else if (x === "tree") {
          const T = Se(r).filter(({ association: D }) => !Je(D)).map(({ association: D }) => [D.parentId, D.childId]), P = new Set(v.map($)), N = r.nodes.filter((D) => !P.has($(D))).map(Ue);
          S = Qw(v.map(Ue), T, { gap: u.gap ?? 48, obstacles: N });
        }
        if (S) {
          const T = new Map(v.map((P) => [$(P), P]));
          for (const P of S) {
            const N = T.get(P.id), D = [zt(N, "x"), zt(N, "y")];
            J.x.store(N.options, P.x, o), J.y.store(N.options, P.y, o), Rc(D, [P.x, P.y]) || g.changed.push(P.id);
          }
          h.updated.push(...v.map($)), d.push({ kind: "arrange_nodes", target: { ids: v.map($) }, layout: u.layout, ...u.gap !== void 0 ? { gap: u.gap } : {} });
          return;
        }
        const k = v.map(qt), C = u.gap ?? 48, M = Math.min(...k.map((T) => T.x)), O = Math.min(...k.map((T) => T.y)), I = Math.max(...k.map((T) => T.width), 120), R = Math.max(...k.map((T) => T.height), 80), E = Ys(v.length, u.layout === "circle" ? "row" : u.layout);
        v.forEach((T, P) => {
          const N = [zt(T, "x"), zt(T, "y")];
          let D, G;
          if (u.layout === "circle") {
            const H = Math.max(180, v.length * 35), F = Math.PI * 2 * P / v.length;
            D = M + H + Math.cos(F) * H, G = O + H + Math.sin(F) * H;
          } else
            D = M + E[P].column * (I + C), G = O + E[P].row * (R + C);
          J.x.store(T.options, D, o), J.y.store(T.options, G, o), Rc(N, [D, G]) || g.changed.push($(T));
        }), h.updated.push(...v.map($)), d.push({ kind: "arrange_nodes", target: { ids: v.map($) }, layout: u.layout, ...u.gap !== void 0 ? { gap: C } : {} });
        return;
      }
      case "update_slate": {
        const w = u.changes, v = JSON.stringify(r);
        for (const [x, S] of Object.entries(Kn))
          w[x] !== void 0 && S.store(r, w[x]);
        JSON.stringify(r) !== v && g.changed.push("slate"), d.push({ kind: "update_slate", changes: w });
        return;
      }
    }
  }), e.requireMatches && h.warnings.length) {
    const u = h.warnings[0];
    throw new wt("no_match", 409, u, { operation: Number(u.match(/^Operation (\d+)/)?.[1]) });
  }
  return h.unchanged = JSON.stringify(r) === c, { slate: r, materializedPlan: { message: t.message.trim(), operations: d }, report: h };
}
function Rx(n, t) {
  const e = t.shape;
  if (!e || typeof e != "object" || n.shape !== "custom" || t.width !== void 0 && t.height !== void 0) return;
  const o = bu(e);
  if (!o) return;
  const i = (s) => Math.round(Math.min(5e3, Math.max(20, s)));
  t.height !== void 0 ? n.width = i(Number(n.height) * o) : n.height = i(Number(n.width || 180) / o);
}
function bu(n) {
  const t = Br(n);
  return t.ok && t.shape.aspect > 0 ? Math.min(10, Math.max(0.1, t.shape.aspect)) : 0;
}
[...Object.keys(J)];
function Ix(n = {}, t = {}) {
  const e = Zr(n), o = Kr(n), i = (h) => {
    const u = Rt(J[h].spec(e));
    return t.modelTool ? g0(u) : u;
  }, s = (h) => Object.fromEntries(h.map((u) => [u, i(u)])), r = (h) => Object.fromEntries(h.map((u) => [u, { ...i(u), description: J[u].description }])), a = (h) => Object.fromEntries(h.map((u) => [u, Rt(rn[u].spec)])), c = cx(), l = { type: "array", items: { type: "string" } }, d = wu();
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
        maxItems: o.operationsPerPlan,
        // On the array as well as its items: a renderer that reads property descriptions only
        // (the exec declarations) still shows which fields each kind takes, and that add_nodes needs count.
        description: Px(o.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${d}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...Vr], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: o.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${o.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...s(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...Zd],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...l, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...l,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...Rt({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...qd] },
                arrangement: { type: "string", enum: [...Xd] },
                gap: { type: "number", minimum: 0, maximum: 2e3 },
                connect: { type: "boolean" }
              }
            },
            // Not in a model's tool: a model asks the host's add-media action, which fetches and stores the poster.
            ...t.modelTool ? {} : { media: {
              type: "object",
              additionalProperties: !1,
              required: ["url"],
              description: "add_nodes, count 1, no shape, preset or text: a media note, a video from YouTube, Vimeo or Loom drawn as its poster with a play button; it plays where it sits when someone presses play, never on its own. Hosts add videos through their own add-media action, which fetches the title and stores the poster.",
              properties: {
                url: { type: "string", maxLength: Ft.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: Ft.titleLength },
                author: { type: "string", maxLength: Ft.authorLength },
                start: { type: "integer", minimum: 1, maximum: Ft.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: Ft.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
                posterWidth: { type: "number", minimum: 1, maximum: 1e4 },
                posterHeight: { type: "number", minimum: 1, maximum: 1e4 }
              }
            } },
            // Not in a model's tool: a photo comes from a person's phone through the host's add-photo action, which cleans and stores it.
            ...t.modelTool ? {} : { photo: {
              type: "object",
              additionalProperties: !1,
              required: ["url", "width", "height"],
              description: "add_nodes, count 1, no shape, preset, text or media: a photo note, a picture the host stored, drawn as the whole note at 320 on its longer side. Hosts add photos through their own add-photo action, which turns the picture upright, shrinks it and removes its location data.",
              properties: {
                url: { type: "string", maxLength: Zt.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: Zt.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: Zt.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: Zt.altLength, description: "What the photo shows, for a screen reader." }
              }
            } },
            // Not in a model's tool: a model tidies ink (tidy_ink) but does not draw strokes point by point.
            ...t.modelTool ? {} : { ink: {
              type: "object",
              additionalProperties: !1,
              required: ["points"],
              description: "add_nodes, count 1, no shape, preset, text, x, y, width, height, placement or style: one freehand stroke, drawn as a note whose outline is the stroke (wider where a pen pressed harder). Its points give its place and size. tidy_ink turns pen strokes that look like a box, oval, triangle, diamond or straight line into that shape.",
              properties: {
                points: {
                  type: "array",
                  minItems: 1,
                  maxItems: Ot.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: Ot.minSize, maximum: Ot.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...s(Yd), ...a(Jd) }
            },
            target: c,
            from: c,
            to: {
              ...c,
              description: `${c.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...c.properties, point: Rt({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...Vd],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(Kn).join(", ")}.`,
              properties: {
                ...r(Object.keys(J)),
                ...Object.fromEntries(Object.entries(bi).map(([h, u]) => [h, Rt(u.spec)])),
                ...a(Object.keys(rn)),
                ...Object.fromEntries(
                  Object.entries(Kn).map(([h, u]) => [h, h === "background" ? ox() : h === "style" ? nx() : Rt(u.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function wu() {
  return Vr.map((n) => `${n}: ${Wd[n].filter((t) => t !== "kind").join(", ")}`).join("; ");
}
function Px(n = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${wu()}.`,
    `add_nodes requires count (1 to ${n}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: Ix({}, { modelTool: !0 })
});
function Dc(n) {
  return new Map(n.nodes.map((t) => [t.options.id, t]));
}
function Lc(n) {
  const t = /* @__PURE__ */ new Map();
  return n.nodes.forEach((e) => e.relationships.associations.forEach((o) => t.set(o.id, o))), t;
}
function Dx(n, t, e) {
  const o = (a) => J[a].read(e), i = (...a) => a.some((c) => t[c] !== void 0), s = [];
  if (i("shape")) {
    const a = e.shape === "custom";
    s.push({
      type: "onNodeShapeChanged",
      data: a ? { id: n, shape: "custom", vectorPath: e.vectorPath, fillRule: e.fillRule, textBox: e.textBox ?? null, shapeRef: e.shapeRef } : { id: n, shape: o("shape"), vectorPath: e.vectorPath }
    });
  }
  i("backgroundColor", "opacity") && s.push({ type: "onNodeColorChanged", data: { id: n, color: e.backgroundColor, opacity: e.opacity, borderColor: e.borderColor } }), i("text", "fontFamily", "fontSize", "foregroundColor", "textOpacity", "textXAlign", "textYAlign", "textOffset", "textLines") && s.push({
    type: "onNodeTextChanged",
    data: {
      id: n,
      ...i("text") ? { text: o("text") } : {},
      ...i("fontFamily") ? { fontFamily: o("fontFamily") } : {},
      ...i("fontSize") ? { fontSize: o("fontSize") } : {},
      ...i("foregroundColor") ? { fontColor: o("foregroundColor") } : {},
      ...i("textOpacity") ? { textOpacity: o("textOpacity") } : {},
      ...i("textXAlign") ? { textXAlign: o("textXAlign") } : {},
      ...i("textYAlign") ? { textYAlign: o("textYAlign") } : {},
      // Stored as left out when there is none: the package says so with an explicit empty value.
      ...i("textOffset") ? { textOffset: e.textOffset ?? { x: 0, y: 0 } } : {},
      ...i("textLines") ? { textLines: e.textLines ?? [] } : {}
    }
  });
  for (const a of ["borderColor", "borderWidth", "borderOpacity", "borderStyle"])
    i(a) && s.push({ type: "onNodeBorderPropertiesChanged", data: { id: n, prop: a, val: e[a] } });
  const r = i("shape") && t.shape && typeof t.shape == "object";
  if ((i("width", "height") || r) && s.push({ type: "onNodeResized", data: { id: n, width: e.width, height: e.height } }), i("x", "y") && s.push({ type: "onNodesMove", data: { dur: 350, nodes: [{ id: n, x: o("x"), y: o("y") }] } }), i("rotationAngle") && s.push({ type: "onNodeRotated", data: { id: n, rotationAngle: o("rotationAngle") } }), i("locked") && s.push({ type: o("locked") ? "onNodeLocked" : "onNodeUnlocked", data: { id: n } }), i("templateCategory", "hiddenControls")) {
    const a = {};
    if (i("templateCategory") && Object.assign(a, { isCategory: e.isCategory === !0, categoryName: e.categoryName ?? null }), i("hiddenControls")) for (const c of Object.values(Xn)) a[c] = e[c] !== !1;
    s.push({ type: "onNodeOptionsChanged", data: { id: n, options: a } });
  }
  return i("animation") && s.push({ type: "onNodeEffectChanged", data: { id: n, filter: { apply: "vect", id: o("animation"), isAnimation: !0 } } }), i("effect") && s.push({ type: "onNodeEffectChanged", data: { id: n, filter: { apply: "vect", id: o("effect") } } }), i("link") && s.push(e.link ? { type: "onNodeLinkAdded", data: { id: n, link: { ...e.link } } } : { type: "onNodeLinkRemoved", data: { id: n } }), i("groupId") && s.push({ type: "onNodesMove", data: { dur: 0, nodes: [{ id: n, groupId: o("groupId") }] } }), s.push(...E0(n, t, e), ...Jy(n, t, e), ...Ev(n, t, e)), s;
}
function vu(n, t, e) {
  const o = Dc(t), i = Dc(e), s = Lc(t), r = Lc(e);
  switch (n.kind) {
    case "add_nodes":
    case "duplicate_nodes": {
      const a = (n.ids || []).filter((d) => !o.has(d) && i.has(d)), c = new Set(a), l = [...r.values()].filter((d) => !s.has(d.id) && c.has(d.childId));
      return [
        ...a.map((d) => ({ type: "onNodeAdded", data: { nodeOptions: { ...i.get(d).options } } })),
        ...l.map((d) => ({ type: "addRelationship", data: { ...d } }))
      ];
    }
    case "update_nodes": {
      const a = (n.target?.ids || []).filter((d) => i.has(d)), c = a.flatMap((d) => Dx(d, n.changes || {}, i.get(d).options)), l = n.changes?.order;
      return l && a.length && c.push({ type: l === "front" ? "onNodeToFront" : "onNodeToBack", data: { id: a[0], order: e.nodes.map((d) => d.options.id) } }), c;
    }
    case "delete_nodes":
      return (n.target?.ids || []).map((a) => ({ type: "onNodeDeleted", data: { id: a } }));
    case "connect_nodes":
      return (n.ids || []).filter((a) => !s.has(a) && r.has(a)).map((a) => ({ type: "addRelationship", data: { ...r.get(a) } }));
    case "disconnect_nodes":
      return (n.connectionIds || []).flatMap((a) => {
        const c = s.get(a);
        return c ? [{ type: "removeRelationship", data: { id: a, parentId: c.parentId, childId: c.childId } }] : [];
      });
    case "update_connections":
      return (n.connectionIds || []).flatMap((a) => {
        const c = r.get(a), l = s.get(a);
        if (!c) return [];
        const d = n.changes || {};
        if (["toNote", "fromNote", "toPoint", "fromPoint"].some((f) => d[f] !== void 0) && l)
          return [
            { type: "removeRelationship", data: { id: a, parentId: l.parentId, childId: l.childId } },
            { type: "addRelationship", data: { ...c } }
          ];
        const u = Object.keys(d).flatMap(
          (f) => f === "ends" ? ["sourceAnchor", "targetAnchor"] : f === "fromEnd" ? ["sourceAnchor"] : f === "toEnd" ? ["targetAnchor"] : [f]
        );
        return [...new Set(u)].map((f) => ({
          type: "onLinePropertiesChanged",
          data: { id: c.parentId, associationId: a, prop: f, val: c[f] ?? null }
        }));
      });
    case "arrange_nodes": {
      const a = (n.target?.ids || []).flatMap((c) => {
        const l = i.get(c);
        return l ? [{ id: c, x: J.x.read(l.options), y: J.y.read(l.options) }] : [];
      });
      return a.length ? [{ type: "onNodesMove", data: { dur: 450, nodes: a } }] : [];
    }
    case "update_slate": {
      const a = n.changes || {}, c = [], l = e.options;
      if (a.name !== void 0 && c.push({ type: "onSlateNameChanged", data: { name: e.options.name } }), a.description !== void 0 && c.push({ type: "onSlateDescriptionChanged", data: { description: e.options.description } }), a.background !== void 0) {
        const d = au(a.background);
        c.push({
          type: "onSlateBackgroundColorChanged",
          data: {
            color: d.backgroundColor,
            asGradient: d.backgroundColorAsGradient,
            gradientType: d.backgroundGradientType,
            gradientColors: d.backgroundGradientColors,
            gradientStrategy: d.backgroundGradientStrategy,
            gradientAngle: d.backgroundGradientAngle,
            image: d.backgroundImage,
            size: d.backgroundSize,
            dim: d.backgroundDim,
            // Infographic paint (keys/slate.ts): stops with offsets, paper grain, radial glows. Left
            // out when unset: the applier clears what a package does not carry.
            ...d.backgroundGradientStops ? { gradientStops: d.backgroundGradientStops } : {},
            ...d.backgroundGrain ? { grain: d.backgroundGrain } : {},
            ...d.backgroundGlows ? { glows: d.backgroundGlows } : {},
            // The style record the background is kept in (overrides.bg, overrides.background),
            // so every open copy holds the same record and Revert or the style worn again agree.
            ...e.options?.style && typeof e.options.style == "object" ? { style: e.options.style } : {}
          }
        });
      }
      return a.mindMapMode !== void 0 && c.push({ type: "onSlateMindMapModeChanged", data: { mindMapMode: l.mindMapMode } }), a.autoResizeNodesBasedOnText !== void 0 && c.push({ type: "onSlateAutoResizeNodesBasedOnTextChanged", data: { autoResizeNodesBasedOnText: l.autoResizeNodesBasedOnText } }), a.showGrid !== void 0 && c.push({ type: "onSlateShowGridChanged", data: { showGrid: l.viewPort.showGrid } }), a.snapToObjects !== void 0 && c.push({ type: "onSlateSnapToObjectsChanged", data: { snapToObjects: l.viewPort.snapToObjects } }), a.defaultLineColor !== void 0 && c.push({ type: "onLineColorChanged", data: { color: l.defaultLineColor } }), a.infographic !== void 0 && c.push({ type: "onSlateInfographicChanged", data: { infographic: l.infographic ?? null } }), c;
    }
  }
  return [];
}
function Lx(n, t, {
  userMessage: e = "",
  replay: o = !1,
  send: i = !0,
  as: s,
  ...r
} = {}) {
  let a = gu(n);
  const c = Pc(a, t, { userMessage: e, replay: o, ...r }), l = [];
  for (const y of c.materializedPlan.operations) {
    const b = Pc(a, { message: t.message, operations: [y] }, { userMessage: e, replay: !0, ...r }).slate, _ = vu(y, a, b), A = new Set(a.nodes.map((w) => w.options.id));
    l.push({ packages: _, created: b.nodes.map((w) => w.options.id).filter((w) => !A.has(w)) }), a = b;
  }
  const d = n.v2 ?? n, h = (y) => y.map((b) => d.nodes?.one?.(b)).filter((b) => b?.ready && !b.relationships), u = (y) => {
    y.packages.length && n.collab.invoke(y.packages);
    const b = h(y.created);
    return b.length ? Promise.all(b.map((_) => _.ready)) : null;
  }, f = () => {
    let y = null;
    for (const b of l)
      y ? y = y.then(() => u(b)) : y = u(b);
    return (y ?? Promise.resolve()).then(() => {
    });
  }, p = s ?? (i ? null : "others");
  let m;
  p === "others" && typeof d.othersChange == "function" ? m = d.othersChange(f) : p === "own" && typeof d.ownStep == "function" ? m = d.ownStep(f) : m = f();
  const g = l.flatMap((y) => y.packages);
  return i && g.length && n.collab.send(g), {
    message: c.materializedPlan.message,
    report: c.report,
    materializedPlan: c.materializedPlan,
    applied: m
  };
}
const c_ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applySlateOperations: Lx,
  packagesForOperation: vu
}, Symbol.toStringTag, { value: "Module" }));
class Te {
  constructor(t = {}) {
    this.optionState = { id: be(), ...t }, this.options = new Proxy(this.optionState, {
      get: (e, o, i) => {
        if (typeof o != "string" || !this.v2)
          return Reflect.get(e, o, i);
        const s = ct(this.v2.options || {});
        return Object.prototype.hasOwnProperty.call(s, o) ? s[o] : Reflect.get(e, o, i);
      },
      set: (e, o, i, s) => {
        const r = Reflect.set(e, o, i, s);
        return r && typeof o == "string" && this.v2 && Object.assign(this.v2.options, De({ [o]: i })), r;
      },
      deleteProperty: (e, o) => {
        const i = Reflect.deleteProperty(e, o);
        if (i && typeof o == "string" && this.v2) {
          const s = {
            xPos: "x",
            yPos: "y",
            foregroundColor: "fontColor",
            shapeHint: "shape",
            svgString: "svgContent"
          }[o] || o;
          delete this.v2.options[s];
        }
        return i;
      },
      ownKeys: (e) => {
        if (!this.v2) return Reflect.ownKeys(e);
        const o = Reflect.ownKeys(ct(this.v2.options || {}));
        return Array.from(/* @__PURE__ */ new Set([...Reflect.ownKeys(e), ...o]));
      },
      getOwnPropertyDescriptor: (e, o) => {
        const i = Reflect.getOwnPropertyDescriptor(e, o);
        if (i || !this.v2 || typeof o != "string")
          return i;
        const s = ct(this.v2.options || {});
        if (Object.prototype.hasOwnProperty.call(s, o))
          return { configurable: !0, enumerable: !0, writable: !0 };
      }
    }), this.resize = new $x(this), this.relationships = new zx(this);
  }
  /**
   * v1: `node.png(withNodes?, cb)` — export this node (or the given group of
   * node ids) as a transparent-background PNG blob.
   */
  png(t, e) {
    const o = typeof t == "function" ? t : e, i = Array.isArray(t) ? t : void 0, s = this.v2;
    if (!s || !o) return;
    const r = i && i.length > 0 ? i : [s.id];
    s.slate.png(
      { nodes: r, noBackground: !0, asBinary: !0 },
      (a) => o(a)
    );
  }
  /** v1: `node.svg(withNodes?, cb)` — same as png but returns the SVG string. */
  svg(t, e) {
    const o = typeof t == "function" ? t : e, i = Array.isArray(t) ? t : void 0, s = this.v2;
    if (!s || !o) return;
    const r = i && i.length > 0 ? i : [s.id];
    s.slate.svg(
      { nodes: r, noBackground: !0 },
      (a) => o(a)
    );
  }
  /**
   * v1 API: position the node. `position('center')` centers it in the current
   * viewport (used right after adding a node from the shape palette);
   * `position({x, y})` / `position(x, y)` sets an explicit position. Before the
   * node is added (no v2 yet) this just stashes coordinates on options.
   */
  position(t, e) {
    const o = this.v2, i = t && typeof t == "object" ? { x: t.x, y: t.y } : typeof t == "number" ? { x: t, y: e } : null;
    if (!o)
      return i && (this.options.x = i.x, this.options.y = i.y), this;
    if (i && i.x != null && i.y != null)
      return o.position(i.x, i.y), this;
    try {
      const r = o.slate?.canvas?.node?.getAttribute?.("viewBox");
      if (r) {
        const a = String(r).split(/[\s,]+/).map(Number);
        if (a.length === 4 && a.every((c) => !isNaN(c))) {
          const c = a[0] + a[2] / 2, l = a[1] + a[3] / 2, d = o.options.width || 0, h = o.options.height || 0;
          o.position(c - d / 2, l - h / 2);
        }
      }
    } catch {
    }
    return this;
  }
}
class $x {
  constructor(t) {
    this.owner = t;
  }
  set(t, e) {
    this.pending = { width: t, height: e }, this.owner.options.width = t, this.owner.options.height = e, this.owner.v2?.setSize(t, e);
  }
  send() {
    if (!this.pending || !this.owner.v2) return;
    const t = this.owner.v2;
    t.setSize(this.pending.width, this.pending.height), t.slate?.emitSlateChange?.("onNodeResized", {
      id: t.id,
      width: this.pending.width,
      height: this.pending.height,
      rotate: t.options.rotate,
      vectorPath: t.options.vectorPath,
      associations: (t.relationships?.getAssociations?.() ?? []).map((e) => ({
        parentId: e.parentId,
        childId: e.childId,
        linePath: ""
      }))
    }), this.pending = void 0;
  }
}
class zx {
  constructor(t) {
    this.owner = t;
  }
  /** v1: `node.relationships.addAssociation(childNode, data?)` */
  addAssociation(t, e) {
    if (!this.owner.v2)
      throw new Error(
        "SLATEBOX_COMPAT: add the node to a slate before creating associations"
      );
    const o = t instanceof Te ? t.v2 : t;
    if (!o)
      throw new Error(
        "SLATEBOX_COMPAT: child node must be added to the slate first"
      );
    return this.owner.v2.relationships?.addAssociation(o, e);
  }
  /** v1: `.associations` — array with live parent/child wrapper references */
  get associations() {
    const t = this.owner.v2, e = this.owner.slate;
    return !t || !e ? [] : (t.relationships?.getAssociations?.() ?? []).map((i) => ({
      ...i,
      parent: e.nodes.one(i.parentId),
      child: e.nodes.one(i.childId)
    }));
  }
}
class Bx {
  constructor(t) {
    this.wrappers = /* @__PURE__ */ new Map(), this.owner = t;
  }
  get v2Slate() {
    if (!this.owner.v2)
      throw new Error(
        "SLATEBOX_COMPAT: slate.init() must complete before using slate.nodes"
      );
    return this.owner.v2;
  }
  /** v1: `slate.nodes.add(nodeInstance)` — also accepts a plain options object. */
  add(t) {
    const e = t instanceof Te ? t : new Te(t), o = De(e.options), i = this.v2Slate.addNode(o);
    return e.v2 = i, e.slate = this.owner, this.wrappers.set(i.id, e), e;
  }
  /** v1: `slate.nodes.addRange([...])` */
  addRange(t) {
    return (t || []).map((e) => this.add(e));
  }
  /** v1: `slate.nodes.one(id)` → node (or undefined) */
  one(t) {
    const e = this.v2Slate.nodes.one(t);
    if (e)
      return this.wrap(e);
  }
  /** v1: `slate.nodes.allNodes` → array property */
  get allNodes() {
    return this.v2Slate.nodes.allNodes.map((t) => this.wrap(t));
  }
  /**
   * v1: `slate.nodes.packageLayout()` — payload sent to the server-side
   * layout calculator: `{layoutType, associations, nodes, uniqueIds, subgraphs}`.
   */
  packageLayout() {
    const e = this.v2Slate.nodes.allNodes, o = [], i = {}, s = {};
    return e.forEach((r) => {
      const a = r.options || {}, c = ct(a);
      (r.relationships?.getAssociations?.() ?? []).forEach((d) => {
        o.push({
          parentId: d.parentId,
          childId: d.childId,
          lineWidth: d.lineWidth,
          lineType: d.lineType,
          lineCurveType: d.lineCurveType,
          lineCurviness: d.lineCurviness,
          lineOpacity: d.lineOpacity,
          showParentArrow: d.showParentArrow,
          showChildArrow: d.showChildArrow
        });
      }), i[r.id] || (i[r.id] = {
        width: +(a.width || 0),
        height: +(a.height || 0),
        shape: c.shapeHint || a.shape || "rect",
        color: a.backgroundColor,
        textColor: c.foregroundColor ?? a.fontColor,
        text: a.text,
        groupId: a.groupId ?? null
      });
      const l = String(a.groupId ?? "null");
      s[l] || (s[l] = []), s[l].push(r.id);
    }), {
      layoutType: this.owner.options.layoutType,
      associations: o,
      nodes: i,
      uniqueIds: Object.keys(i),
      subgraphs: s
    };
  }
  /**
   * v1: `slate.nodes.applyLayout(layout, cbOrOpts?)` — layout is the server
   * response `{exportNodes: {id: {x, y}}}` with stringly coordinates.
   */
  applyLayout(t, e) {
    const o = this.v2Slate, i = t?.exportNodes || {}, s = typeof e == "function" ? e : void 0, r = typeof e == "object" ? e : {}, a = Object.keys(i).filter((c) => o.nodes.one(c)).map((c) => ({
      id: c,
      x: parseFloat(i[c].x),
      y: parseFloat(i[c].y)
    }));
    o.applyLayout(a, s), r.skipCenter || o.centerContent();
  }
  /**
   * v1: `slate.nodes.nodeMovePackage({dur, moves: [{id, x: dx, y: dy}]})` —
   * moves are RELATIVE deltas; the returned package carries the resulting
   * ABSOLUTE positions in v1 shape, ready for `collab.exe({type:'onNodesMove'})`.
   */
  nodeMovePackage(t = {}) {
    const e = this.v2Slate, o = new Map((t.moves || []).map((s) => [s.id, s])), i = t.nodes ? t.nodes.map((s) => s instanceof Te ? s.v2 : s).filter(Boolean) : t.moves ? t.moves.map((s) => e.nodes.one(s.id)).filter(Boolean) : e.nodes.allNodes;
    return {
      dur: t.dur ?? 300,
      easing: t.easing ?? ">",
      textPositions: i.map((s) => ({
        id: s.id,
        textPosition: { x: 0, y: 0, transform: "" }
      })),
      nodeOptions: i.map((s) => {
        const r = o.get(s.id), a = ct(s.options || {});
        return {
          id: s.id,
          vectorPath: a.vectorPath,
          xPos: (a.xPos ?? 0) + (r?.x ?? 0),
          yPos: (a.yPos ?? 0) + (r?.y ?? 0)
        };
      }),
      associations: i.flatMap(
        (s) => (s.relationships?.getAssociations?.() ?? []).map((r) => ({
          parentId: r.parentId,
          childId: r.childId,
          linePath: "",
          id: r.id
        }))
      )
    };
  }
  /**
   * Return the stable wrapper for a v2 node, creating one lazily for nodes
   * that came into existence outside this facade (e.g. loadJSON).
   */
  wrap(t) {
    let e = this.wrappers.get(t.id);
    return e || (e = new Te({ ...t.options }), e.options.id = t.id, this.wrappers.set(t.id, e)), e.v2 = t, e.slate = this.owner, e;
  }
}
class Gx {
  constructor(t = {}, e = {}) {
    this.savingTemplateImage = !1, this.options = {
      ...t,
      id: t.id || be()
    }, this.events = e || {}, this._shareId = this.options.shareId || be(), this.nodes = new Bx(this), this.controller = {
      scaleToFitAndCenter: (o) => {
        this.assertReady(), this.v2.fitToContent(), o?.();
      }
    }, this.canvas = {
      hideBg: () => {
        this.assertReady();
        const o = this.v2.element;
        o && (o.style.backgroundColor = "transparent", o.style.backgroundImage = "none");
      }
    };
  }
  /**
   * v1: hosts assign `slate.shareId = X` AFTER init (createSlate.js does) and
   * expect it to persist through exportJSON. Route writes into the live v2
   * options (which serialization reads) once available.
   */
  get shareId() {
    return this.v2?.options?.shareId ?? this._shareId;
  }
  set shareId(t) {
    this._shareId = t, this.v2 && (this.v2.options.shareId = t);
  }
  /** The step-through presentation controller (start/next/previous/stop). */
  get presentation() {
    return this.v2?.presentation;
  }
  /** The eased camera (Prezi flights, roll, cuts) of the live slate. */
  get camera() {
    return this.v2?.camera;
  }
  /** Resolve v1 `options.container` (id string or element) to an HTMLElement. */
  resolveContainer() {
    const t = this.options.container;
    if (t && typeof t != "string")
      return t;
    if (typeof t == "string" && t.length > 0) {
      const e = document.getElementById(t);
      if (e) return e;
      const o = document.querySelector(t);
      if (o) return o;
      throw new Error(
        `SLATEBOX_COMPAT: container "${t}" not found in document`
      );
    }
    throw new Error("SLATEBOX_COMPAT: options.container is required");
  }
  /** v1: async init resolving to the slate itself. */
  async init() {
    const t = this.resolveContainer(), e = _r(this.options);
    delete e.container, this.options.shareId === void 0 && (e.shareId = this._shareId), e.events = this.events, this.v2 = new Vn(t, e), await this.v2.getViewportAsync(), this.options.viewPort || (this.options.viewPort = {});
    const o = {
      ...this.options.viewPort.zoom || {}
    };
    if (Object.defineProperty(o, "r", {
      enumerable: !0,
      get: () => {
        try {
          return this.v2?.getZoom() || 1;
        } catch {
          return 1;
        }
      }
    }), this.options.viewPort.zoom = o, (this.options.allowCollaboration ?? !0) && this.events.onInitCollaboration) {
      const i = this.v2;
      i.deferEmits?.(), setTimeout(() => {
        (i?.collab?.init({ roomName: this.options.id }) ?? Promise.resolve()).catch(
          (r) => console.warn("SLATEBOX_COMPAT: collab init failed", r)
        ).finally(() => i?.flushEmits?.());
      }, 100);
    }
    return this;
  }
  /** v1: `slate.exportJSON()` → JSON string */
  exportJSON() {
    return this.assertReady(), this.v2.exportJSON();
  }
  /** v1: `slate.loadJSON(jsonString)` */
  async loadJSON(t) {
    this.assertReady(), await this.v2.loadJSON(t);
    const e = this.v2?.options;
    if (e) {
      const o = this.options.viewPort;
      this.options = { ...this.options, ...e }, o && (this.options.viewPort = o);
    }
  }
  /**
   * Lifecycle: `slate.destroy()` — tears down the slate. Delegates to the v2
   * Slate's destroy(), which deregisters from `window.__slateboxInstances`,
   * disconnects the ResizeObserver, clears all timers/intervals, removes the
   * canvas handler, and chains destroy to sub-modules (panZoom/zoomSlider/…).
   *
   * The host app MUST call this when unmounting a canvas (React unmount / route
   * change) — otherwise every navigation LEAKS a Slate: its timers, observers,
   * and `__slateboxInstances` entry persist (the array grows unbounded across
   * navigations). Best-effort: safe to call more than once and before ready.
   */
  destroy() {
    try {
      this.v2?.destroy();
    } catch {
    }
  }
  /**
   * v1: `slate.getOrientation()` → `{orientation, width, height, left, top}`
   * computed over the bounding box of all nodes (10px padding, like v1),
   * falling back to the viewport dimensions when the slate is empty.
   */
  getOrientation() {
    return this.assertReady(), this.v2.getOrientation();
  }
  /**
   * v1: `slate.collab.exe/invoke/send/updateUserData` — the live v2 Collab
   * instance exposes the same four methods.
   */
  get collab() {
    return this.assertReady(), this.v2.collab;
  }
  /** v1: `slate.keyboard.bindGlobal()/unbindGlobal()` (NodeDrawer uses it) */
  get keyboard() {
    return this.assertReady(), this.v2.keyboard;
  }
  /**
   * v1: `slate.filters.availableFilters` — an object keyed by filter name, each
   * with a `types` array. The node Effects pane iterates Object.keys(...) and
   * reads `[name].types` to decide which effects to show, so the shape matters.
   */
  get filters() {
    return {
      availableFilters: md(),
      availableAnimations: $r()
    };
  }
  /** v1: `slate.undoRedo` / `slate.birdsEye` passthroughs */
  get undoRedo() {
    return this.assertReady(), this.v2.undoRedo;
  }
  get birdsEye() {
    return this.assertReady(), this.v2.birdsEye;
  }
  /**
   * Undo and redo of this person's own steps, on the engine's history (Slate.undo and the
   * rest): the same methods on this facade as on the engine's slate, so a host can use either.
   */
  undo() {
    return this.assertReady(), this.v2.undo?.() ?? !1;
  }
  redo() {
    return this.assertReady(), this.v2.redo?.() ?? !1;
  }
  canUndo() {
    return this.assertReady(), !!this.v2.canUndo?.();
  }
  canRedo() {
    return this.assertReady(), !!this.v2.canRedo?.();
  }
  undoRedoState() {
    return this.assertReady(), this.v2.undoRedoState?.() ?? { canUndo: !1, canRedo: !1, undoLabel: null, redoLabel: null };
  }
  onUndoRedo(t) {
    return this.assertReady(), this.v2.onUndoRedo?.(t) ?? (() => {
    });
  }
  recordHostStep(t) {
    this.assertReady(), this.v2.recordHostStep?.(t);
  }
  othersChange(t) {
    this.assertReady();
    const e = this.v2;
    return typeof e.othersChange == "function" ? e.othersChange(t) : Promise.resolve(t());
  }
  ownStep(t) {
    this.assertReady();
    const e = this.v2;
    return typeof e.ownStep == "function" ? e.ownStep(t) : Promise.resolve(t());
  }
  /**
   * Grouping/locking controls used by the canonical app. These deliberately
   * live on the facade so hosts never need to discover the active engine via
   * the internal `window.__slateboxInstances` lifecycle registry.
   *
   * Event callbacks such as `onGroupSelection` carry live v2 nodes, while
   * older integrations may pass facade node wrappers. Accept both shapes and
   * delegate the actual mutation to the engine so persistence, collaboration,
   * and undo continue through the normal `onNodesMove` path.
   */
  groupNodes(t) {
    return this.assertReady(), this.v2.groupNodes(this.unwrapNodes(t));
  }
  ungroupNodes(t) {
    this.assertReady(), this.v2.ungroupNodes(this.unwrapNodes(t));
  }
  lockNodes(t) {
    this.assertReady(), this.v2.lockNodes(this.unwrapNodes(t));
  }
  unlockNodes(t) {
    this.assertReady(), this.v2.unlockNodes(this.unwrapNodes(t));
  }
  isSelectionLocked(t) {
    return this.assertReady(), this.v2.isSelectionLocked(this.unwrapNodes(t));
  }
  /**
   * Multi-node arrangement (F2, Nov 16): expose align/distribute on the v1
   * facade so app-level selection toolbars can drive the same rotation-aware
   * engine path the v2 context menu uses (undo/persist/collab via the normal
   * onNodesMove flow). `nodes` accepts facade wrappers or live v2 nodes.
   */
  alignNodes(t, e) {
    this.assertReady(), this.v2.alignNodes(t, this.unwrapNodes(e));
  }
  distributeNodes(t, e) {
    this.assertReady(), this.v2.distributeNodes(t, this.unwrapNodes(e));
  }
  /**
   * Optimize Layout: the engine's tidy layout over every note, saved as one
   * move. The app's Settings button and AI layout call this on the facade.
   */
  removeLayoutOverlaps(t) {
    this.assertReady(), this.v2.removeLayoutOverlaps(t);
  }
  /**
   * For a host that draws its own context toolbar (`contextToolbar: 'host'`,
   * events.onSelectionFrame): what is selected and where it is on screen now.
   * The same answer as the v2 engine's `getSelectionFrame()`.
   */
  getSelectionFrame() {
    return this.assertReady(), this.v2.getSelectionFrame();
  }
  /** The line selected on the canvas (owning note and its association), or null. */
  getSelectedLine() {
    return this.assertReady(), this.v2.getSelectedLine();
  }
  /** Delete the selected notes, as the Delete key does. */
  deleteSelection() {
    this.assertReady(), this.v2.deleteSelection();
  }
  /** Duplicate the selected notes, as the right-click menu does. */
  duplicateSelection() {
    this.assertReady(), this.v2.duplicateSelection();
  }
  /** Remove the line selected on the canvas, as the engine's own pill would. */
  removeSelectedLine() {
    return this.assertReady(), this.v2.removeSelectedLine();
  }
  unwrapNodes(t) {
    if (t)
      return t.map(
        (e) => e instanceof Te ? e.v2 : e
      ).filter((e) => !!e);
  }
  /**
   * v1: `slate.disable(exemptSlate?, exemptNodes?, full?)` — freeze
   * interactions (used when the app opens read-only/embedded views).
   */
  disable(t, e, o) {
    this.assertReady();
    const i = this.v2;
    e || i.nodes.allNodes.forEach((s) => s.lock?.()), t || (this.options.enabled = !1, this.options.allowDrag = !1, i.disablePanZoom?.(), o && (i.birdsEye?.disable?.(), i.zoomSlider?.disable?.()));
  }
  /** v1: `slate.enable(exemptSlate?, exemptNodes?)` — reverse of disable() */
  enable(t, e) {
    this.assertReady();
    const o = this.v2;
    e || o.nodes.allNodes.forEach((i) => {
      i.options?.isLocked || i.unlock?.();
    }), t || (this.options.enabled = !0, this.options.allowDrag = !0, o.enablePanZoom?.());
  }
  /** v1: `slate.png({base64: true}, cb)` — thumbnail export */
  png(t, e) {
    return this.assertReady(), this.v2.png(t, e);
  }
  assertReady() {
    if (!this.v2)
      throw new Error("SLATEBOX_COMPAT: slate.init() must complete before use");
  }
}
const pe = class pe {
  constructor(t) {
    this.registerPlugins(t);
  }
  registerPlugins(t) {
    const e = this.constructor.name, o = pe.availablePlugins[e];
    o && o.forEach(({ name: i, plugin: s }) => {
      this.plugins || (this.plugins = {}), this.plugins[i] = new s(t);
    });
  }
  static registerPlugin(t) {
    if (!t?.name || !t?.plugin)
      throw new Error(
        "Plugins must provide a name and a plugin (class definition)"
      );
    const e = Object.getPrototypeOf(t.plugin).name;
    pe.availablePlugins[e] || (pe.availablePlugins[e] = []), pe.availablePlugins[e] = [...pe.availablePlugins[e], t];
  }
};
pe.availablePlugins = {};
let Ws = pe;
const Fx = {
  slate: Gx,
  node: Te,
  base: Ws,
  utils: Cy
}, Hx = (n) => n.length ? `M${n.map(([t, e]) => `${Math.round(t * 10) / 10} ${Math.round(e * 10) / 10}`).join("L")}Z` : "M0 0";
function jx(n, t, e) {
  const o = document.elementsFromPoint?.(t, e) ?? [document.elementFromPoint(t, e)];
  for (const i of o) {
    const s = i?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    if (!s) continue;
    const r = n.nodes?.one?.(s);
    if (r && wi(r.options)) return r;
  }
  return null;
}
function l_(n, t) {
  n._inkTool?.stop?.(), n.cancelLineTool?.();
  const e = n.canvas;
  if (!e || n._destroyed || n.isReadOnly?.() || n.isCommentOnly?.()) return null;
  const o = { ...t }, i = n.element ?? e.node?.parentElement ?? null, s = e.root?.()?.node ?? e.node ?? null, r = n.markersContainer || e, a = (x) => {
    const S = x.target;
    return !S || typeof S.nodeType != "number" ? !1 : !!s?.contains(S) || !!i && S === i;
  };
  let c = !1, l = null;
  const d = /* @__PURE__ */ new Set();
  let h = !1;
  const u = () => {
    if (!l || l.erasing) return;
    l.frame = 0;
    const x = o.tool === "highlighter" ? "highlighter" : "pen", S = o.size ?? (x === "highlighter" ? Bt.highlighterSize : Bt.penSize);
    try {
      l.preview.plot(Hx(fu(l.points, S, x)));
    } catch {
    }
  }, f = (x) => {
    const S = jx(n, x.clientX, x.clientY);
    !S || S.options?.isLocked || n.capabilitiesOf?.(S)?.canDelete !== !1 && n.removeNode(S.id);
  }, p = (x) => {
    const S = e.point(x.clientX, x.clientY), k = x.pointerType === "pen" && x.pressure > 0 ? Math.min(1, x.pressure) : 0.5;
    return [S.x, S.y, k];
  }, m = (x) => {
    const S = l;
    if (l = null, !S) return;
    S.frame && cancelAnimationFrame(S.frame);
    try {
      S.preview?.remove();
    } catch {
    }
    if (!x || S.erasing || !S.points.length) return;
    const k = o.tool === "highlighter" ? "highlighter" : "pen", C = Jr({
      tool: k,
      color: o.color || Bt.color,
      size: o.size ?? (k === "highlighter" ? Bt.highlighterSize : Bt.penSize),
      points: S.points
    });
    try {
      n.addNode(C.options), n.undoRedo?.snapAfterGesture?.();
    } catch (M) {
      console.warn("INK_TOOL: could not add the stroke", M);
    }
  }, g = (x) => {
    if (n._destroyed) return v.stop();
    if (!a(x)) return;
    if (x.pointerType === "pen" && (c = !0), x.pointerType === "touch") {
      if (x.isPrimary && d.clear(), d.add(x.pointerId), c) return;
      if (d.size > 1) {
        l && m(!1);
        return;
      }
    }
    if (x.pointerType === "mouse" && x.button !== 0 || l) return;
    x.preventDefault(), x.stopPropagation(), x.stopImmediatePropagation();
    const S = o.tool === "eraser" || x.pointerType === "pen" && (x.button === 5 || (x.buttons & 32) === 32), k = S ? null : r.path("M0 0").fill(o.color || Bt.color).attr({ "pointer-events": "none", "fill-opacity": o.tool === "highlighter" ? Bt.highlighterOpacity : 1 }).addClass("ink-tool-preview");
    l = { id: x.pointerId, points: [p(x)], preview: k, erasing: S, frame: 0 };
    try {
      s?.setPointerCapture?.(x.pointerId);
    } catch {
    }
    S ? f(x) : u();
  }, y = (x) => {
    if (!l || x.pointerId !== l.id) return;
    if (x.preventDefault(), x.stopPropagation(), x.stopImmediatePropagation(), l.erasing) {
      f(x);
      return;
    }
    const S = typeof x.getCoalescedEvents == "function" ? x.getCoalescedEvents() : [];
    for (const k of S.length ? S : [x]) {
      if (l.points.length >= Ot.points) break;
      const C = p(k), M = l.points[l.points.length - 1];
      Math.hypot(C[0] - M[0], C[1] - M[1]) >= 0.5 && l.points.push(C);
    }
    l.frame || (l.frame = requestAnimationFrame(u));
  }, b = (x) => {
    d.delete(x.pointerId), !(!l || x.pointerId !== l.id) && (x.preventDefault(), x.stopPropagation(), x.stopImmediatePropagation(), m(x.type === "pointerup"));
  }, _ = (x) => {
    a(x) && (x.type.startsWith("touch") && c && !l || (x.type === "contextmenu" || l || x.type === "mousedown" || x.type === "touchstart" || x.type === "click" || x.type === "dblclick") && (x.preventDefault(), x.stopPropagation(), x.stopImmediatePropagation?.()));
  }, A = ["mousedown", "mouseup", "click", "dblclick", "touchstart", "touchmove", "touchend", "contextmenu"], w = (x) => {
    x.key === "Escape" && (x.preventDefault(), x.stopPropagation(), l ? m(!1) : v.stop());
  }, v = {
    options: o,
    update(x) {
      Object.assign(o, x), i?.setAttribute?.("data-ink-tool", o.tool), n.options?.events?.onInkToolChanged?.({ ...o });
    },
    stop() {
      if (!h) {
        h = !0, m(!1), window.removeEventListener("pointerdown", g, !0), window.removeEventListener("pointermove", y, !0), window.removeEventListener("pointerup", b, !0), window.removeEventListener("pointercancel", b, !0), window.removeEventListener("keydown", w, !0), A.forEach((x) => window.removeEventListener(x, _, !0)), i?.removeAttribute?.("data-ink-tool"), n._inkTool === v && (n._inkTool = null);
        try {
          n.options?.events?.onInkToolChanged?.(null);
        } catch (x) {
          console.warn("INK_TOOL: after stopping", x);
        }
      }
    }
  };
  n._inkTool = v;
  try {
    n.clearSelection?.();
  } catch {
  }
  return window.addEventListener("pointerdown", g, !0), window.addEventListener("pointermove", y, !0), window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), window.addEventListener("keydown", w, !0), A.forEach((x) => window.addEventListener(x, _, { capture: !0, passive: !1 })), i?.setAttribute?.("data-ink-tool", o.tool), n.options?.events?.onInkToolChanged?.({ ...o }), v;
}
function h_(n, t) {
  if (!n || n._destroyed || n.isReadOnly?.() || n.isCommentOnly?.()) return { tidied: 0, ids: [] };
  const e = (t && t.length ? t : n.nodes?.allNodes || []).filter(
    (i) => i && wi(i.options) && !i.options.isLocked && n.capabilitiesOf?.(i)?.canDelete !== !1
  ), o = [];
  n.undoRedo?.flushPending?.();
  for (const i of e) {
    const s = pu({ ...i.options, xPos: i.options.x, yPos: i.options.y });
    if (!s || n.removeNode(i.id) === !1) continue;
    const r = n.addNode(s);
    r?.id && o.push(r.id);
  }
  return o.length && n.undoRedo?.snapAfterGesture?.(), { tidied: o.length, ids: o };
}
const Ux = 3e3;
function Yx(n) {
  return n.origin === "invited" && n.invitedBy ? "added by " + se(n.invitedBy) : n.origin === "visiting" && n.via ? "via " + se(n.via) : "";
}
function d_(n, t = 56) {
  const e = se(n.label), o = Yx(n), i = n.origin === "visiting" && n.via && e.endsWith("· " + se(n.via));
  return Zx(o && !i && !e.includes(o) ? e + " · " + o : e, t);
}
function u_(n) {
  if (typeof n != "string" || n.length > 2e5) return null;
  if (/^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(n)) return n;
  try {
    const t = new URL(n);
    return t.protocol === "https:" ? t.href : null;
  } catch {
    return null;
  }
}
function f_(n, t) {
  const e = se(n.say ?? ""), o = Ee(n.sayAt ?? null);
  return !e || o === null || t < o || t >= o + Ux ? null : e;
}
const p_ = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), Wx = 6e3, qx = 600, Xx = 6, Vx = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function Ee(n) {
  if (n == null) return null;
  const t = n instanceof Date ? n.getTime() : typeof n == "number" ? n : Date.parse(n);
  return Number.isFinite(t) ? t : null;
}
const Zx = (n, t) => n.length > t ? n.slice(0, t - 1).trimEnd() + "…" : n, se = (n) => String(n ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), Kx = (n) => (n.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), $c = "Suggesting…", Jx = "Waiting for you";
function m_(n, { landing: t = !1 } = {}) {
  const e = n.plan?.steps ?? [], o = e.findIndex((s) => s.status === "stopped");
  if (o >= 0) return "Stopped: " + se(e[o].text);
  if (t) return $c;
  if (n.waiting) return Jx;
  if (n.status === "live" && Ee(n.endedAt ?? null) === null && Kx(n)) return $c;
  if (e.length) {
    const s = e.findIndex((a) => a.status === "doing");
    if (e.every((a) => a.status === "done" || a.status === "skipped")) return "Done";
    const r = s >= 0 ? s : Math.min(Math.max(n.plan.current ?? 0, 0), e.length - 1);
    return se(e[r].text);
  }
  return se(n.message ?? "") || null;
}
function g_(n) {
  return (n.plan?.steps ?? []).map((t) => Vx[t.status] + " " + (t.status === "stopped" ? "Stopped: " : "") + se(t.text));
}
function y_(n, t, { holdMs: e = Wx, fadeMs: o = qx, max: i = Xx } = {}) {
  const s = [];
  for (const r of n) {
    if (!r || typeof r.agentKey != "string") continue;
    const a = Ee(r.expiresAt), c = Ee(r.endedAt);
    if (r.status === "live" && c === null) {
      if (a === null || t >= a) continue;
      s.push({ record: r, opacity: 1, until: a });
      continue;
    }
    const d = (c ?? Ee(r.updatedAt) ?? t) + e;
    t >= d + o || s.push({ record: r, opacity: t <= d ? 1 : 1 - (t - d) / o, until: d + o });
  }
  return s.sort((r, a) => (Ee(a.record.updatedAt) ?? 0) - (Ee(r.record.updatedAt) ?? 0)), s.slice(0, i);
}
function Qx(n, t = {}) {
  return new Vn(n, t);
}
typeof window < "u" && (window.SlateboxJS = Qx, window.Slate = Vn, window.Node = gi, window.PanZoom = Ad, window.ResizeRotate = nh, window.BirdsEye = hh, window.Connector = oh, window.Serialization = Vg, window.ShapeRegistry = Hg, window.Relationship = Tg, window.Relationships = ih, window.FontLoader = Fb, window.Images = sh, window.Editor = Wh, window.UndoRedo = $t, window.MultiSelection = kd, window.Grid = Cd, window.Menu = gd, window.Keyboard = Bo, window.ContextMenu = Sh, window.Filters = pd, window.Links = qh, window.MediaNote = kh, window.MediaInput = _h, window.Export = Hw, window.Collab = Rd, window.Layout = ev, window.ZoomSlider = Gd, window.Comments = xv, window.Presentation = Ah, window.Slatebox = Object.assign({}, Fx, { compat: Wg }));
export {
  p_ as AGENT_PALETTE,
  Ux as AGENT_SAY_MS,
  hh as BirdsEye,
  mv as Camera,
  Rd as Collab,
  xv as Comments,
  oh as Connector,
  Sh as ContextMenu,
  He as DEFAULT_NOTE_STYLE,
  Ow as EFFECT_ATTR,
  Nw as EFFECT_COLORS,
  Wh as Editor,
  Hw as ExportModule,
  Bi as FREE_NODE,
  pd as Filters,
  Fb as FontLoader,
  sc as GOVERNED_NODE,
  Cd as Grid,
  Bt as INK_DEFAULTS,
  du as INK_TOOLS,
  sh as Images,
  kw as Invoker,
  Bo as Keyboard,
  ev as Layout,
  qh as Links,
  n_ as MEDIA_FRAME_ORIGINS,
  ty as MEDIA_NOTE_SIZE,
  Jg as MEDIA_PROVIDERS,
  _h as MediaInput,
  kh as MediaNote,
  gd as Menu,
  kd as MultiSelection,
  gi as Node,
  Sw as NodesManager,
  Zt as PHOTO_LIMITS,
  Ad as PanZoom,
  Ah as Presentation,
  Tg as Relationship,
  ih as Relationships,
  nh as ResizeRotate,
  Vg as Serialization,
  Hg as ShapeRegistry,
  Vn as Slate,
  c_ as SlateOperations,
  Fx as Slatebox,
  Qx as SlateboxJS,
  $t as UndoRedo,
  Gd as ZoomSlider,
  g_ as agentChecklist,
  d_ as agentName,
  Yx as agentOrigin,
  f_ as agentSaying,
  m_ as agentStepText,
  uv as cameraBetween,
  dv as cameraFor,
  Wg as compat,
  Qx as default,
  Od as exportPNG,
  Wr as exportSVG,
  Fw as exportSVGFile,
  Nd as exportSVGReport,
  pv as flightDuration,
  Gw as fontsUsed,
  s_ as getFilterNames,
  q0 as hitTestNodeBoxes,
  Jr as inkNote,
  wi as isInkNote,
  o_ as isMediaUrl,
  Ir as loadExportModes,
  dy as mediaEmbedUrl,
  mn as mediaLabel,
  ui as parseMediaUrl,
  ux as photoNoteSize,
  Iw as playNodeEffect,
  bx as readInk,
  uu as readInkValue,
  a_ as readPhoto,
  hu as readPhotoValue,
  wx as recognizeInk,
  i_ as registerFilter,
  u_ as safeIconUrl,
  l_ as startInkTool,
  h_ as tidyInk,
  pu as tidyInkOptions,
  Cy as utils,
  fv as viewboxFor,
  y_ as visibleAgents
};
//# sourceMappingURL=slateboxjs.mjs.map
