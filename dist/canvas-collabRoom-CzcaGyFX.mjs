import { R as E, B as D, D as L, E as y, G as f, H as p, v as O, V as I, I as S, Z as w, J as T } from "./canvas-canvas-CR9qwWKn.mjs";
function N(e, t) {
  for (const [s, o] of Object.entries(t))
    Object.prototype.hasOwnProperty.call(e.prototype, s) || Object.defineProperty(e.prototype, s, { value: o, writable: !0, configurable: !0, enumerable: !1 });
}
function u(e, t) {
  return {
    t: typeof t.timestamp == "number" ? t.timestamp : 0,
    c: typeof t.clientID == "number" ? t.clientID : 0,
    k: e
  };
}
function b(e) {
  if (e.type !== "addRelationship" && e.type !== "removeRelationship") return null;
  const t = e.data?.id;
  return typeof t == "string" && t ? t : null;
}
const R = (e, t) => p(u(e.key, e.pkg), u(t.key, t.pkg)), A = 5e3, _ = 2 * 60 * 1e3, C = 60 * 1e3, g = 3, v = 30 * 1e3;
function k(e, t) {
  const s = /* @__PURE__ */ new Set(["set", "delete", "clear"]);
  return new Proxy(e, {
    get(o, i) {
      if (typeof i == "string" && s.has(i) && !t())
        return () => {
        };
      const r = Reflect.get(o, i, o);
      return typeof r == "function" ? r.bind(o) : r;
    }
  });
}
const M = "node-order", P = {
  async joinRoom() {
    try {
      const e = this.options.Y || await import(
        /* @vite-ignore */
        "yjs"
      ), t = this.options.WebsocketProvider || (await import(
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
        } catch (n) {
          console.warn(
            "COLLAB_DEBUG: onInitCollaboration threw; using static options",
            n
          );
        }
      if (!this.slate?.options) {
        this.doc?.destroy?.(), this.doc = null;
        return;
      }
      s && (this.userBaseData = s, s.websocketUrl && (this.options.wsUrl = s.websocketUrl), s.websocketParams && (this.options.wsParams = s.websocketParams), typeof s.refreshWebsocketParams == "function" && (this.options.refreshWebsocketParams = s.refreshWebsocketParams), s.userName && (this.options.userName = s.userName), s.color && (this.options.userColor = s.color), s.personKey && (this.options.personKey = String(s.personKey))), this.useCredentials(this.options.wsParams), this.collabMap = k(this.doc.getMap("collabPackages"), () => this.canWriteRoom()), this.collabMap.observe((n) => {
        n.transaction.local || this.applyRemoteChanges(n.keysChanged);
      });
      const i = T((n) => this.relayRefused(n));
      this.provider = new t(
        this.options.wsUrl,
        this.options.roomName,
        this.doc,
        {
          connect: !0,
          params: { ...this.credentials.params },
          ...i ? { WebSocketPolyfill: i } : {}
        }
      ), this.provider.on?.("connection-close", (n) => this.connectionClosed(n)), this.scheduleRenewal(), this.awareness = this.provider.awareness, this.awareness.setLocalStateField("user", {
        name: this.options.userName,
        color: this.options.userColor,
        ...this.options.personKey ? { key: this.options.personKey } : {}
      });
      const r = () => {
        const n = this.getCollabUsers();
        this.options.onAwarenessChange?.(n), this.slate.options.events?.onCollaborationUsersChanged?.(n), this.renderRemoteCursors(n);
      };
      this.awareness.on("change", r), this.awareness.on(
        "update",
        ({
          added: n,
          updated: a,
          removed: h
        }) => {
          const c = Date.now();
          for (const l of n) this._cursorLastSeen.set(l, c);
          for (const l of a) this._cursorLastSeen.set(l, c);
          for (const l of h) this._cursorLastSeen.delete(l);
        }
      ), this.setupCursorTracking(), this.getCollabUsers().length > 0 && r(), this.provider.on("status", (n) => {
        this.isConnected = n.status === "connected", n.status !== "connected" && (this.synced = !1), n.status !== "connected" && this.clearRemoteCursors(), this.options.onStatusChange?.(n.status);
      }), this.provider.on("sync", (n) => this.roomSynced(n)), this.provider.synced && this.roomSynced(!0), this._cursorSweepTimer = setInterval(() => {
        this.slate?.canvas && this.awareness && this.renderRemoteCursors(this.getCollabUsers());
      }, 4e3), this.options.roomName, this.clientID;
    } catch (e) {
      const t = e;
      t.code === "MODULE_NOT_FOUND" || t.message?.includes("Cannot find module") ? console.warn(
        "COLLAB_DEBUG: yjs/y-websocket not installed. Collaboration disabled.",
        "Install with: npm install yjs y-websocket"
      ) : console.error("COLLAB_DEBUG: Failed to initialize collaboration:", t);
    }
  },
  relayRefused(e) {
    if (/unauthenticated|forbidden|expired/i.test(e)) {
      if (this.refreshFn() && !this.relayGaveUp && this.authFailures < g) {
        this.renewAndReconnect("refused");
        return;
      }
      this.giveUpOnRelay(e);
    }
  },
  giveUpOnRelay(e) {
    this.relayGaveUp = !0, this.heldForRoom = [], this.clearRenewTimer(), this._relayRefusedSaid || (this._relayRefusedSaid = !0, console.warn(
      "COLLAB: the collaboration relay refused this connection (" + e.slice(0, 40) + "). Live editing with others is off until the page is opened again."
    ));
    try {
      this.provider?.disconnect();
    } catch {
    }
  },
  writeToRoom(e, t) {
    for (const i of this.fromRecord) S(e, i) !== e && this.fromRecord.delete(i);
    for (const i of this.staleTradesIn(e)) this.tellRoomOfTrade(i);
    if (e.type === f) {
      const i = this.tick(), r = [...this.ownTrades.keys()], n = r.length && e.data && typeof e.data == "object" ? { ...e.data, held: r } : e.data, a = { ...e, data: n, clientID: this.clientID, timestamp: i }, h = () => {
        this.pruneBeforeSlateReplacement(), this.collabMap.set(t, a);
      };
      this.doc ? this.doc.transact(h) : h(), this.adoptBaseline({ t: i, c: this.clientID, k: t }), this.run(async () => {
        const c = this.beforeRemote();
        await this.dropRoomCards(new Set(r)), this.afterRemote(c);
      });
      return;
    }
    e.type === "onLinePropertiesChanged" && this.pruneSupersededLineProperty(e.data);
    const s = { ...e, clientID: this.clientID, timestamp: this.tick() }, o = b(e);
    if (o && this.lineStamps.set(o, { t: s.timestamp, c: this.clientID, k: t }), e.type === "onNodeTextChanged" && typeof e.data?.text == "string" ? this.storeNodeText(t, s) : w.has(e.type) ? this.storeNodeOrder(s) : this.collabMap.set(t, s), e.type === "onNodeDeleted") {
      const i = e.data?.id;
      i != null && this.pruneNodePackages(i);
    }
  },
  settleHeld(e = !1) {
    if (this.heldForRoom.length) {
      if (this.canWriteRoom() && this.collabMap) {
        const t = this.heldForRoom;
        this.heldForRoom = [];
        for (const { key: s, pkg: o } of t)
          this.collabMap.has(s) || this.writeToRoom(o, s);
        return;
      }
      (e || !this.collabMap) && (this.heldForRoom = []);
    }
  },
  applyRemoteChanges(e) {
    const t = [], s = /* @__PURE__ */ new Set();
    let o = !1;
    for (const n of e) {
      const a = this.collabMap.get(n);
      if (a) {
        if (this.sawTime(a.timestamp), a.type === f) {
          o = !0;
          continue;
        }
        a.type !== y && (t.push({ key: n, pkg: a }), a.type === "onNodeTextChanged" && typeof a.data?.text == "string" && s.add(a.data.id));
      }
    }
    if (o) {
      const n = this.newestReplacement(), a = this.knownBaseline();
      if (n && (!a || p(n.stamp, a) > 0)) {
        this.run(() => this.rebuildFrom(n));
        return;
      }
      this.dropOlderReplacements(n);
    }
    if (t.length === 0) {
      this.scheduleTradeFix();
      return;
    }
    t.sort(R);
    const i = this.latestLabels(s), r = t.some(({ pkg: n }) => !I.has(n.type));
    this.run(() => {
      const n = r ? this.beforeRemote() : null, a = this.applyInOrder(t, i), h = () => {
        this.scheduleTradeFix(), r && this.afterRemote(n), this.slate?.viewCull?.refresh();
      };
      if (a) return a.then(h);
      h();
    });
  },
  latestLabels(e) {
    const t = /* @__PURE__ */ new Map();
    return e.size && this.collabMap.forEach((s, o) => {
      if (s.type !== "onNodeTextChanged" || typeof s.data?.text != "string" || !e.has(s.data.id)) return;
      const i = t.get(s.data.id), r = s.timestamp ?? 0;
      (!i || r > i.timestamp || r === i.timestamp && o > i.key) && t.set(s.data.id, { key: o, timestamp: r });
    }), new Map([...t].map(([s, o]) => [s, o.key]));
  },
  applyInOrder(e, t, s = 0, o = -1) {
    for (let i = s; i < e.length; i++) {
      if (!this.collabMap || !this.slate) return;
      const r = o === i ? null : this.slate.whenBuilt?.();
      if (r) return r.then(() => this.applyInOrder(e, t, i, i));
      const { key: n } = e[i];
      let { pkg: a } = e[i];
      const h = this.screenTraded(a);
      if (!h || this.staleLineChange(n, h)) continue;
      if (a = h, a.type === "onNodeTextChanged" && typeof a.data?.text == "string" && t.get(a.data.id) !== n) {
        const { text: l, ...d } = a.data;
        if (!Object.keys(d).some((m) => m !== "id")) continue;
        a = { ...a, data: d };
      }
      let c;
      try {
        c = this.applyRoomPackage(a);
      } catch (l) {
        console.warn("COLLAB_DEBUG: A package from the room could not be applied:", a.type, l);
      }
      if (c && typeof c.then == "function")
        return c.then(
          () => this.applyInOrder(e, t, i + 1),
          () => this.applyInOrder(e, t, i + 1)
        );
    }
  },
  async rebuildFrom(e) {
    if (!this.collabMap || !this.slate || (await this.slate.whenBuilt?.(), !this.collabMap || !this.slate)) return;
    const t = this.knownBaseline();
    if (t && p(e.stamp, t) <= 0) return;
    const s = !!this.baseline && this.baseline.c === this.clientID && this.clientID !== 0, o = this.hostChangeAt > 0 && Date.now() - this.hostChangeAt < A, i = this.beforeRemote(), r = Array.isArray(e.pkg.data?.held) ? e.pkg.data.held : [], n = /* @__PURE__ */ new Map();
    for (const c of [...r, ...this.ownTrades.keys()]) {
      if (typeof c != "string" || n.has(c)) continue;
      const l = this.slate.nodes?.one?.(c);
      n.set(c, l ? O(l.options) : null);
    }
    this.adoptBaseline(e.stamp), this.lineStamps.clear();
    try {
      await this.handleRemotePackage(e.pkg);
    } catch (c) {
      console.warn("COLLAB_DEBUG: The room's replacement could not be applied:", c);
    }
    if (!this.collabMap || !this.slate) return;
    this.adoptBaseline(e.stamp), this.dropOlderReplacements(e);
    for (const [c, l] of n) {
      const d = this.slate.nodes?.one?.(c);
      try {
        l && !d ? await this.handleRemotePackage({ type: "onNodeAdded", data: { id: c, nodeOptions: [{ ...l, id: c }] } }) : !l && d && await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: c, isComment: !1 } });
      } catch (m) {
        console.warn("COLLAB_DEBUG: A note whose trade is on its way could not be kept:", m);
      }
    }
    await this.dropRoomCards(new Set(n.keys()));
    const a = [], h = /* @__PURE__ */ new Set();
    this.collabMap.forEach((c, l) => {
      !c || c.type === f || c.type === y || (a.push({ key: l, pkg: c }), c.type === "onNodeTextChanged" && typeof c.data?.text == "string" && h.add(c.data.id));
    }), a.sort(R), await this.applyInOrder(a, this.latestLabels(h)), await this.enforceStaleTrades(), this.afterRemote(i), this.scheduleTradeFix(), (s || o) && this.slate && this.slate.emitSlateChange?.(f, { action: "superseded" });
  },
  roomSynced(e) {
    this.synced = e, e && (this.authFailures = 0), e && this.scheduleTradeFix();
  },
  staleLineChange(e, t) {
    const s = b(t);
    if (!s) return !1;
    const o = u(e, t), i = this.lineStamps.get(s);
    return i && p(o, i) < 0 ? !0 : (this.lineStamps.set(s, o), !1);
  },
  newestReplacement() {
    let e = null;
    return this.collabMap?.forEach((t, s) => {
      if (t?.type !== f) return;
      const o = u(s, t);
      (!e || p(o, e.stamp) > 0) && (e = { key: s, pkg: t, stamp: o });
    }), e;
  },
  dropOlderReplacements(e) {
    if (!this.collabMap) return;
    const t = this.knownBaseline(), s = [];
    if (this.collabMap.forEach((i, r) => {
      i?.type !== f || r === e?.key || t && p(u(r, i), t) < 0 && s.push(r);
    }), s.length === 0) return;
    const o = () => s.forEach((i) => this.collabMap.delete(i));
    try {
      this.doc ? this.doc.transact(o) : o();
    } catch {
    }
  },
  storeNodeOrder(e) {
    const t = () => {
      this.collabMap.forEach((s, o) => {
        o !== M && w.has(s.type) && this.collabMap.delete(o);
      }), this.collabMap.set(M, e);
    };
    this.doc ? this.doc.transact(t) : t();
  },
  storeNodeText(e, t) {
    const { id: s, text: o, ...i } = t.data, r = "node-text:" + s, n = () => {
      this.collabMap.forEach((a, h) => {
        if (h === r || a.type !== "onNodeTextChanged" || a.data?.id !== s || a.data.text === void 0) return;
        const { text: c, ...l } = a.data;
        Object.keys(l).some((d) => d !== "id") ? this.collabMap.set(h, { ...a, data: l }) : this.collabMap.delete(h);
      }), Object.keys(i).length && this.collabMap.set(e, { ...t, data: { id: s, ...i } }), this.collabMap.set(r, { ...t, data: { id: s, text: o } });
    };
    this.doc ? this.doc.transact(n) : n();
  },
  pruneNodePackages(e) {
    if (this.collabMap)
      try {
        const t = [];
        this.collabMap.forEach((s, o) => {
          const i = s?.data;
          (i && !Array.isArray(i) ? i.id : void 0) === e && s?.type !== "onNodeDeleted" && t.push(o);
        });
        for (const s of t) this.collabMap.delete(s);
      } catch {
      }
  },
  pruneBeforeSlateReplacement() {
    if (this.collabMap)
      try {
        const e = [];
        this.collabMap.forEach((t, s) => {
          t?.type !== y && e.push(s);
        });
        for (const t of e) this.collabMap.delete(t);
      } catch {
      }
  },
  pruneSupersededLineProperty(e) {
    if (!this.collabMap || !e || Array.isArray(e)) return;
    const { id: t, associationId: s, prop: o } = e;
    if (o != null)
      try {
        const i = [];
        this.collabMap.forEach((r, n) => {
          if (r?.type !== "onLinePropertiesChanged") return;
          const a = r?.data;
          !a || Array.isArray(a) || a.id === t && a.associationId === s && a.prop === o && i.push(n);
        });
        for (const r of i) this.collabMap.delete(r);
      } catch {
      }
  },
  setupCursorTracking() {
    const e = this.slate.canvas?.node;
    if (!e || typeof e.addEventListener != "function" || this._cursorMoveHandler) return;
    let t = 0;
    this._cursorMoveHandler = (s) => {
      const o = typeof performance < "u" ? performance.now() : +/* @__PURE__ */ new Date();
      if (!(o - t < 40)) {
        t = o;
        try {
          const i = this.slate.canvas.point(s.clientX, s.clientY);
          this.updateCursor(i.x, i.y);
        } catch {
        }
      }
    }, e.addEventListener("pointermove", this._cursorMoveHandler), this._cursorTrackingNode = e;
  },
  clearRemoteCursors() {
    for (const [, e] of this.cursorElements)
      try {
        e.remove();
      } catch {
      }
    this.cursorElements.clear();
  },
  renderRemoteCursors(e) {
    if (!this.slate.canvas) return;
    const t = this.options.cursorStaleMs ?? 45e3, s = Date.now(), o = e.filter((r) => {
      if (!r.cursor) return !1;
      const n = this._cursorLastSeen.get(r.clientID);
      return n === void 0 ? (this._cursorLastSeen.set(r.clientID, s), !0) : s - n <= t;
    }), i = new Set(o.map((r) => r.clientID));
    for (const [r, n] of this.cursorElements)
      if (!i.has(r)) {
        try {
          n.remove();
        } catch {
        }
        this.cursorElements.delete(r), this._cursorLastSeen.delete(r);
      }
    for (const r of o)
      this.renderCursor(r);
  },
  refreshFn() {
    const e = this.options?.refreshWebsocketParams ?? this.slate?.options?.events?.onRefreshCollaboration;
    return typeof e == "function" ? e : null;
  },
  useCredentials(e) {
    this.options.wsParams = e || void 0, this.credentials = L(e);
    const t = this.role;
    return this.role = this.credentials.role, this.credentials.kind === "token" && "" + this.role + (this.credentials.exp ? Math.round(this.msLeft() / 1e3) + "s left" : "no expiry"), t !== this.role;
  },
  msLeft() {
    const e = this.credentials.exp;
    return e == null ? 1 / 0 : e * 1e3 - Date.now();
  },
  scheduleRenewal(e) {
    if (this.clearRenewTimer(), this.relayGaveUp || !this.refreshFn() || this.credentials.kind !== "token") return;
    const t = this.msLeft();
    if (!Number.isFinite(t)) return;
    const s = e ?? Math.max(5e3, t - _);
    this.renewTimer = setTimeout(() => {
      this.renewTimer = null, this.renewInPlace();
    }, Math.min(s, 24 * 60 * 60 * 1e3));
  },
  async askHost(e) {
    const t = this.refreshFn();
    return t ? D(await t(e)) : null;
  },
  async renewInPlace(e) {
    if (this.renewing || !this.provider) return;
    const t = this.provider, s = ++this.renewAsk;
    let o;
    try {
      o = await this.askHost(e ?? (this.msLeft() > 0 ? "expiring" : "expired"));
    } catch (r) {
      if (s !== this.renewAsk) return;
      console.warn("COLLAB: could not renew the collaboration token; trying again soon", r), this.provider === t && this.scheduleRenewal(v);
      return;
    }
    if (this.provider !== t || s !== this.renewAsk) return;
    if (!o) {
      this.giveUpOnRelay("access ended");
      return;
    }
    const i = this.useCredentials(o);
    t.params = { ...this.credentials.params }, i ? this.reconnect(t) : this.renewedInPlace = !0, this.settleHeld(e === "access-changed"), this.scheduleRenewal();
  },
  connectionClosed(e) {
    if (this.relayGaveUp || this.renewing) return;
    const t = typeof e?.code == "number" ? e.code : 0, s = this.renewedInPlace;
    if (this.renewedInPlace = !1, !(t === 4401 && s && this.credentials.kind === "token" && this.msLeft() > C)) {
      if (E.has(t)) {
        if (!this.refreshFn() || this.authFailures >= g) {
          this.giveUpOnRelay("closed " + t);
          return;
        }
        this.renewAndReconnect(t === 4403 ? "refused" : "expired");
        return;
      }
      this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < C && this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
    }
  },
  reconnect(e) {
    this.renewedInPlace = !1;
    try {
      e.disconnect();
    } catch {
    }
    e.params = { ...this.credentials.params }, e.connect();
  },
  renewAndReconnect(e) {
    if (this.renewing || !this.provider) return;
    const t = this.provider;
    this.renewAsk++, this.authFailures++, this.clearRenewTimer(), this.renewing = (async () => {
      if (await Promise.resolve(), this.provider !== t) return;
      try {
        t.disconnect();
      } catch {
      }
      let s = null, o = !1;
      try {
        s = await this.askHost(e);
      } catch (i) {
        o = !0, console.warn("COLLAB: could not renew the collaboration token", i);
      }
      if (this.provider === t) {
        if (this.renewing = null, !s) {
          if (o) {
            this.authFailures--, this.renewTimer = setTimeout(() => {
              this.renewTimer = null, this.renewAndReconnect(e);
            }, v);
            return;
          }
          this.giveUpOnRelay(o ? "renewal failed" : "access ended");
          return;
        }
        this.useCredentials(s), t.params = { ...this.credentials.params }, t.connect(), this.settleHeld(), this.scheduleRenewal();
      }
    })().finally(() => {
      this.provider === t && (this.renewing = null);
    });
  }
};
export {
  N as installRoom,
  P as roomMethods
};
