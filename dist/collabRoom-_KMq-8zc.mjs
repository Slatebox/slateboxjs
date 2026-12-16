import { R as E, r as O, e as D, d as w, T as y, f, g as u, v as I, V as T, h as S, Z as b, j as A } from "./slateboxjs.mjs";
function P(e, t) {
for (const [s, n] of Object.entries(t))
Object.prototype.hasOwnProperty.call(e.prototype, s) || Object.defineProperty(e.prototype, s, { value: n, writable: !0, configurable: !0, enumerable: !1 });
}
function p(e, t) {
return {
t: typeof t.timestamp == "number" ? t.timestamp : 0,
c: typeof t.clientID == "number" ? t.clientID : 0,
k: e
};
}
function R(e) {
if (e.type !== "addRelationship" && e.type !== "removeRelationship") return null;
const t = e.data?.id;
return typeof t == "string" && t ? t : null;
}
const C = (e, t) => u(p(e.key, e.pkg), p(t.key, t.pkg)), _ = 5e3, k = 2 * 60 * 1e3, g = 60 * 1e3, v = 3, M = 30 * 1e3;
function x(e, t) {
const s = /* @__PURE__ */ new Set(["set", "delete", "clear"]);
return new Proxy(e, {
get(n, i) {
if (typeof i == "string" && s.has(i) && !t())
return () => {
};
const r = Reflect.get(n, i, n);
return typeof r == "function" ? r.bind(n) : r;
}
});
}
const L = "node-order", B = {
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
const n = this.slate.options.events?.onInitCollaboration;
if (n)
try {
s = await n(this.clientID.toString()) || void 0;
} catch (o) {
console.warn(
"COLLAB_DEBUG: onInitCollaboration threw; using static options",
o
);
}
if (!this.slate?.options) {
this.doc?.destroy?.(), this.doc = null;
return;
}
s && (this.userBaseData = s, s.websocketUrl && (this.options.wsUrl = s.websocketUrl), s.websocketParams && (this.options.wsParams = s.websocketParams), typeof s.refreshWebsocketParams == "function" && (this.options.refreshWebsocketParams = s.refreshWebsocketParams), s.userName && (this.options.userName = s.userName), s.color && (this.options.userColor = s.color), s.personKey && (this.options.personKey = String(s.personKey))), this.useCredentials(this.options.wsParams), this.collabMap = x(this.doc.getMap("collabPackages"), () => this.canWriteRoom()), this.collabMap.observe((o) => {
o.transaction.local || this.applyRemoteChanges(o.keysChanged);
});
const i = A((o) => this.relayRefused(o));
this.provider = new t(
this.options.wsUrl,
this.options.roomName,
this.doc,
{
connect: !0,
params: { ...this.credentials.params },
...i ? { WebSocketPolyfill: i } : {}
}
), this.provider.on?.("connection-close", (o) => this.connectionClosed(o)), this.scheduleRenewal(), this.awareness = this.provider.awareness, this.awareness.setLocalStateField("user", {
name: this.options.userName,
color: this.options.userColor,
...this.options.personKey ? { key: this.options.personKey } : {}
});
const r = () => {
const o = this.getCollabUsers();
this.options.onAwarenessChange?.(o), this.slate.options.events?.onCollaborationUsersChanged?.(o), this.renderRemoteCursors(o);
};
this.awareness.on("change", r), this.awareness.on(
"update",
({
added: o,
updated: a,
removed: l
}) => {
const c = Date.now();
for (const h of o) this._cursorLastSeen.set(h, c);
for (const h of a) this._cursorLastSeen.set(h, c);
for (const h of l) this._cursorLastSeen.delete(h);
}
), this.setupCursorTracking(), this.getCollabUsers().length > 0 && r(), this.provider.on("status", (o) => {
this.isConnected = o.status === "connected", o.status !== "connected" && (this.synced = !1), o.status !== "connected" && this.clearRemoteCursors(), this.options.onStatusChange?.(o.status);
}), this.provider.on("sync", (o) => this.roomSynced(o)), this.provider.synced && this.roomSynced(!0), this._cursorSweepTimer = setInterval(() => {
this.slate?.canvas && this.awareness && this.renderRemoteCursors(this.getCollabUsers());
}, 4e3), w(
"COLLAB_DEBUG: Initialized collaboration for room",
this.options.roomName,
"clientID:",
this.clientID
);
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
if (this.refreshFn() && !this.relayGaveUp && this.authFailures < v) {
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
const i = this.tick(), r = [...this.ownTrades.keys()], o = r.length && e.data && typeof e.data == "object" ? { ...e.data, held: r } : e.data, a = { ...e, data: o, clientID: this.clientID, timestamp: i }, l = () => {
this.pruneBeforeSlateReplacement(), this.collabMap.set(t, a);
};
this.doc ? this.doc.transact(l) : l(), this.adoptBaseline({ t: i, c: this.clientID, k: t }), this.run(async () => {
const c = this.beforeRemote();
await this.dropRoomCards(new Set(r)), this.afterRemote(c);
});
return;
}
e.type === "onLinePropertiesChanged" && this.pruneSupersededLineProperty(e.data);
const s = { ...e, clientID: this.clientID, timestamp: this.tick() }, n = R(e);
if (n && this.lineStamps.set(n, { t: s.timestamp, c: this.clientID, k: t }), e.type === "onNodeTextChanged" && typeof e.data?.text == "string" ? this.storeNodeText(t, s) : b.has(e.type) ? this.storeNodeOrder(s) : this.collabMap.set(t, s), e.type === "onNodeDeleted") {
const i = e.data?.id;
i != null && this.pruneNodePackages(i);
}
},
settleHeld(e = !1) {
if (this.heldForRoom.length) {
if (this.canWriteRoom() && this.collabMap) {
const t = this.heldForRoom;
this.heldForRoom = [];
for (const { key: s, pkg: n } of t)
this.collabMap.has(s) || this.writeToRoom(n, s);
return;
}
(e || !this.collabMap) && (this.heldForRoom = []);
}
},
applyRemoteChanges(e) {
const t = [], s = /* @__PURE__ */ new Set();
let n = !1;
for (const o of e) {
const a = this.collabMap.get(o);
if (a) {
if (this.sawTime(a.timestamp), a.type === f) {
n = !0;
continue;
}
a.type !== y && (t.push({ key: o, pkg: a }), a.type === "onNodeTextChanged" && typeof a.data?.text == "string" && s.add(a.data.id));
}
}
if (n) {
const o = this.newestReplacement(), a = this.knownBaseline();
if (o && (!a || u(o.stamp, a) > 0)) {
this.run(() => this.rebuildFrom(o));
return;
}
this.dropOlderReplacements(o);
}
if (t.length === 0) {
this.scheduleTradeFix();
return;
}
t.sort(C);
const i = this.latestLabels(s), r = t.some(({ pkg: o }) => !T.has(o.type));
this.run(() => {
const o = r ? this.beforeRemote() : null, a = this.applyInOrder(t, i), l = () => {
this.scheduleTradeFix(), r && this.afterRemote(o), this.slate?.viewCull?.refresh();
};
if (a) return a.then(l);
l();
});
},
latestLabels(e) {
const t = /* @__PURE__ */ new Map();
return e.size && this.collabMap.forEach((s, n) => {
if (s.type !== "onNodeTextChanged" || typeof s.data?.text != "string" || !e.has(s.data.id)) return;
const i = t.get(s.data.id), r = s.timestamp ?? 0;
(!i || r > i.timestamp || r === i.timestamp && n > i.key) && t.set(s.data.id, { key: n, timestamp: r });
}), new Map([...t].map(([s, n]) => [s, n.key]));
},
applyInOrder(e, t, s = 0, n = -1) {
for (let i = s; i < e.length; i++) {
if (!this.collabMap || !this.slate) return;
const r = n === i ? null : this.slate.whenBuilt?.();
if (r) return r.then(() => this.applyInOrder(e, t, i, i));
const { key: o } = e[i];
let { pkg: a } = e[i];
const l = this.screenTraded(a);
if (!l || this.staleLineChange(o, l)) continue;
if (a = l, a.type === "onNodeTextChanged" && typeof a.data?.text == "string" && t.get(a.data.id) !== o) {
const { text: h, ...d } = a.data;
if (!Object.keys(d).some((m) => m !== "id")) continue;
a = { ...a, data: d };
}
let c;
try {
c = this.applyRoomPackage(a);
} catch (h) {
console.warn("COLLAB_DEBUG: A package from the room could not be applied:", a.type, h);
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
if (t && u(e.stamp, t) <= 0) return;
const s = !!this.baseline && this.baseline.c === this.clientID && this.clientID !== 0, n = this.hostChangeAt > 0 && Date.now() - this.hostChangeAt < _, i = this.beforeRemote(), r = Array.isArray(e.pkg.data?.held) ? e.pkg.data.held : [], o = /* @__PURE__ */ new Map();
for (const c of [...r, ...this.ownTrades.keys()]) {
if (typeof c != "string" || o.has(c)) continue;
const h = this.slate.nodes?.one?.(c);
o.set(c, h ? I(h.options) : null);
}
this.adoptBaseline(e.stamp), this.lineStamps.clear();
try {
await this.handleRemotePackage(e.pkg);
} catch (c) {
console.warn("COLLAB_DEBUG: The room's replacement could not be applied:", c);
}
if (!this.collabMap || !this.slate) return;
this.adoptBaseline(e.stamp), this.dropOlderReplacements(e);
for (const [c, h] of o) {
const d = this.slate.nodes?.one?.(c);
try {
h && !d ? await this.handleRemotePackage({ type: "onNodeAdded", data: { id: c, nodeOptions: [{ ...h, id: c }] } }) : !h && d && await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: c, isComment: !1 } });
} catch (m) {
console.warn("COLLAB_DEBUG: A note whose trade is on its way could not be kept:", m);
}
}
await this.dropRoomCards(new Set(o.keys()));
const a = [], l = /* @__PURE__ */ new Set();
this.collabMap.forEach((c, h) => {
!c || c.type === f || c.type === y || (a.push({ key: h, pkg: c }), c.type === "onNodeTextChanged" && typeof c.data?.text == "string" && l.add(c.data.id));
}), a.sort(C), await this.applyInOrder(a, this.latestLabels(l)), await this.enforceStaleTrades(), this.afterRemote(i), this.scheduleTradeFix(), (s || n) && this.slate && this.slate.emitSlateChange?.(f, { action: "superseded" });
},
roomSynced(e) {
this.synced = e, e && (this.authFailures = 0), e && this.scheduleTradeFix();
},
staleLineChange(e, t) {
const s = R(t);
if (!s) return !1;
const n = p(e, t), i = this.lineStamps.get(s);
return i && u(n, i) < 0 ? !0 : (this.lineStamps.set(s, n), !1);
},
newestReplacement() {
let e = null;
return this.collabMap?.forEach((t, s) => {
if (t?.type !== f) return;
const n = p(s, t);
(!e || u(n, e.stamp) > 0) && (e = { key: s, pkg: t, stamp: n });
}), e;
},
dropOlderReplacements(e) {
if (!this.collabMap) return;
const t = this.knownBaseline(), s = [];
if (this.collabMap.forEach((i, r) => {
i?.type !== f || r === e?.key || t && u(p(r, i), t) < 0 && s.push(r);
}), s.length === 0) return;
const n = () => s.forEach((i) => this.collabMap.delete(i));
try {
this.doc ? this.doc.transact(n) : n();
} catch {
}
},
storeNodeOrder(e) {
const t = () => {
this.collabMap.forEach((s, n) => {
n !== L && b.has(s.type) && this.collabMap.delete(n);
}), this.collabMap.set(L, e);
};
this.doc ? this.doc.transact(t) : t();
},
storeNodeText(e, t) {
const { id: s, text: n, ...i } = t.data, r = "node-text:" + s, o = () => {
this.collabMap.forEach((a, l) => {
if (l === r || a.type !== "onNodeTextChanged" || a.data?.id !== s || a.data.text === void 0) return;
const { text: c, ...h } = a.data;
Object.keys(h).some((d) => d !== "id") ? this.collabMap.set(l, { ...a, data: h }) : this.collabMap.delete(l);
}), Object.keys(i).length && this.collabMap.set(e, { ...t, data: { id: s, ...i } }), this.collabMap.set(r, { ...t, data: { id: s, text: n } });
};
this.doc ? this.doc.transact(o) : o();
},
pruneNodePackages(e) {
if (this.collabMap)
try {
const t = [];
this.collabMap.forEach((s, n) => {
const i = s?.data;
(i && !Array.isArray(i) ? i.id : void 0) === e && s?.type !== "onNodeDeleted" && t.push(n);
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
const { id: t, associationId: s, prop: n } = e;
if (n != null)
try {
const i = [];
this.collabMap.forEach((r, o) => {
if (r?.type !== "onLinePropertiesChanged") return;
const a = r?.data;
!a || Array.isArray(a) || a.id === t && a.associationId === s && a.prop === n && i.push(o);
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
const n = typeof performance < "u" ? performance.now() : +/* @__PURE__ */ new Date();
if (!(n - t < 40)) {
t = n;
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
const t = this.options.cursorStaleMs ?? 45e3, s = Date.now(), n = e.filter((r) => {
if (!r.cursor) return !1;
const o = this._cursorLastSeen.get(r.clientID);
return o === void 0 ? (this._cursorLastSeen.set(r.clientID, s), !0) : s - o <= t;
}), i = new Set(n.map((r) => r.clientID));
for (const [r, o] of this.cursorElements)
if (!i.has(r)) {
try {
o.remove();
} catch {
}
this.cursorElements.delete(r), this._cursorLastSeen.delete(r);
}
for (const r of n)
this.renderCursor(r);
},
refreshFn() {
const e = this.options?.refreshWebsocketParams ?? this.slate?.options?.events?.onRefreshCollaboration;
return typeof e == "function" ? e : null;
},
useCredentials(e) {
this.options.wsParams = e || void 0, this.credentials = D(e);
const t = this.role;
return this.role = this.credentials.role, this.credentials.kind === "token" && w(
"COLLAB_DEBUG: relay token in hand (role " + this.role + ", " + (this.credentials.exp ? Math.round(this.msLeft() / 1e3) + "s left" : "no expiry") + ")"
), t !== this.role;
},
msLeft() {
const e = this.credentials.exp;
return e == null ? 1 / 0 : e * 1e3 - Date.now();
},
scheduleRenewal(e) {
if (this.clearRenewTimer(), this.relayGaveUp || !this.refreshFn() || this.credentials.kind !== "token") return;
const t = this.msLeft();
if (!Number.isFinite(t)) return;
const s = e ?? Math.max(5e3, t - k);
this.renewTimer = setTimeout(() => {
this.renewTimer = null, this.renewInPlace();
}, Math.min(s, 24 * 60 * 60 * 1e3));
},
async askHost(e) {
const t = this.refreshFn();
return t ? O(await t(e)) : null;
},
async renewInPlace(e) {
if (this.renewing || !this.provider) return;
const t = this.provider, s = ++this.renewAsk;
let n;
try {
n = await this.askHost(e ?? (this.msLeft() > 0 ? "expiring" : "expired"));
} catch (r) {
if (s !== this.renewAsk) return;
console.warn("COLLAB: could not renew the collaboration token; trying again soon", r), this.provider === t && this.scheduleRenewal(M);
return;
}
if (this.provider !== t || s !== this.renewAsk) return;
if (!n) {
this.giveUpOnRelay("access ended");
return;
}
const i = this.useCredentials(n);
t.params = { ...this.credentials.params }, i ? this.reconnect(t) : this.renewedInPlace = !0, this.settleHeld(e === "access-changed"), this.scheduleRenewal();
},
connectionClosed(e) {
if (this.relayGaveUp || this.renewing) return;
const t = typeof e?.code == "number" ? e.code : 0, s = this.renewedInPlace;
if (this.renewedInPlace = !1, !(t === 4401 && s && this.credentials.kind === "token" && this.msLeft() > g)) {
if (E.has(t)) {
if (!this.refreshFn() || this.authFailures >= v) {
this.giveUpOnRelay("closed " + t);
return;
}
this.renewAndReconnect(t === 4403 ? "refused" : "expired");
return;
}
this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < g && this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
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
let s = null, n = !1;
try {
s = await this.askHost(e);
} catch (i) {
n = !0, console.warn("COLLAB: could not renew the collaboration token", i);
}
if (this.provider === t) {
if (this.renewing = null, !s) {
if (n) {
this.authFailures--, this.renewTimer = setTimeout(() => {
this.renewTimer = null, this.renewAndReconnect(e);
}, M);
return;
}
this.giveUpOnRelay(n ? "renewal failed" : "access ended");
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
P as installRoom,
B as roomMethods
};
//# sourceMappingURL=collabRoom-_KMq-8zc.mjs.map
