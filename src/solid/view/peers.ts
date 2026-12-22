/** Other people and agents: each one's pointer stands on whatever solid is under it. */
import type { SolidPeer } from "../types";
import type { V3 } from "./camera";
import { make, put } from "./css";

const NS = "http://www.w3.org/2000/svg";
interface Drawn { el: HTMLElement; peer: SolidPeer; at: V3 | null; to: V3 | null }

const safeColor = (color: string) => (typeof CSS !== "undefined" && CSS.supports?.("color", color) ? color : "#64748b");

export class Peers {
  private readonly drawn = new Map<string, Drawn>();
  constructor(private readonly host: HTMLElement, private readonly onSurface: (x: number, y: number) => V3) {}

  set(users: SolidPeer[], jump: boolean) {
    const now = new Set(users.map((u) => u.id));
    for (const [id, one] of this.drawn) if (!now.has(id)) { one.el.remove(); this.drawn.delete(id); }
    for (const peer of users) {
      let one = this.drawn.get(peer.id);
      if (!one || one.peer.name !== peer.name || one.peer.color !== peer.color || one.peer.agent !== peer.agent || one.peer.view !== peer.view) {
        one?.el.remove();
        one = { el: this.make(peer), peer, at: one?.at ?? null, to: null };
        this.drawn.set(peer.id, one);
      }
      one.peer = peer;
      if (!peer.cursor) one.at = null;
      if (jump) one.at = null;
    }
    this.settle();
  }

  /** Where each pointer belongs, worked out again when something under it may have moved. */
  settle() {
    for (const one of this.drawn.values()) one.to = one.peer.cursor ? this.onSurface(one.peer.cursor.x, -one.peer.cursor.y) : null;
  }

  private make(peer: SolidPeer): HTMLElement {
    const el = make("div", "sbv-at sbv-peer", this.host), svg = document.createElementNS(NS, "svg"), color = safeColor(peer.color);
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    const shape = (points: string, fill: string, stroke: string | null) => {
      const p = document.createElementNS(NS, stroke && fill === "none" ? "polyline" : "polygon");
      p.setAttribute("points", points); p.setAttribute("fill", fill);
      if (stroke) { p.setAttribute("stroke", stroke); p.setAttribute("stroke-width", "1.4"); p.setAttribute("stroke-linejoin", "round"); }
      svg.append(p);
    };
    // A person is an arrow and an agent a hexagon with a chevron, as in 2D.
    shape("0,0 0,17 4.5,13 7.5,19.5 10.5,18 7.5,11.5 13,11.5", color, "#fff");
    if (peer.agent) { shape("20,9 26,12.5 26,19.5 20,23 14,19.5 14,12.5", color, "#fff"); shape("18,13.5 22,16 18,18.5", "none", "#fff"); }
    el.append(svg);
    el.dataset.peer = peer.id;
    if (peer.name && peer.name !== "Anonymous") {
      const tag = document.createElement("span"), name = document.createElement("b");
      name.style.fontWeight = "inherit";
      name.textContent = peer.name.slice(0, 40);
      tag.style.background = color;
      if (peer.agent) tag.style.left = "30px";
      tag.append(name);
      if (peer.view === "3d") { const mark = document.createElement("em"); mark.textContent = "3D"; tag.append(mark); }
      el.append(tag);
    }
    return el;
  }

  /** → whether any pointer is still on its way */
  draw(project: (p: V3) => { x: number; y: number }, elapsed: number, screen: { width: number; height: number }): boolean {
    let moving = false;
    const k = 1 - Math.exp(-elapsed / 60);
    for (const one of this.drawn.values()) {
      const { el, to } = one;
      el.classList.toggle("sbv-hide", !to);
      if (!to) continue;
      const from = one.at ?? to, left = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
      one.at = left < 0.3 ? to : [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] - from[2]) * k];
      moving ||= one.at !== to;
      const p = project(one.at);
      if (p.x < -200 || p.y < -60 || p.x > screen.width + 40 || p.y > screen.height + 40) el.classList.add("sbv-hide");
      else put(el, p.x, p.y);
    }
    return moving;
  }
}
