/**
 * Names that stand up. Words lie on their notes; when the view is too low to read them there, each note's name stands
 * above it, facing the reader. Names never lie over one another: a chosen note's name keeps its place first, the rest
 * by how near they are, and one with no room waits.
 */
import { make, put } from "./css";

export interface Sign { id: string; name: string; color: string; x: number; y: number; depth: number; chosen: boolean }
export interface Placed extends Sign { left: number; top: number; width: number }

export const SIGN = { most: 90, gap: 4, lift: 10 };

const overlaps = (a: Placed, b: Placed, height: number) => a.left < b.left + b.width + SIGN.gap && b.left < a.left + a.width + SIGN.gap && a.top < b.top + height + SIGN.gap && b.top < a.top + height + SIGN.gap;

/** Which names are shown and where, their middle over x and their foot at y. Pure. */
export function placeSigns(signs: Sign[], widthOf: (name: string) => number, screen: { width: number; height: number }, height = 24): Placed[] {
  const placed: Placed[] = [];
  const order = signs.filter((s) => s.chosen || (s.x > 0 && s.x < screen.width && s.y > 0 && s.y < screen.height + height))
    .sort((a, b) => Number(b.chosen) - Number(a.chosen) || b.depth - a.depth || (a.id < b.id ? -1 : 1));
  for (const sign of order) {
    if (placed.length >= SIGN.most) break;
    const width = widthOf(sign.name), one: Placed = { ...sign, width, left: sign.x - width / 2, top: sign.y - SIGN.lift - height };
    let blocked = placed.find((other) => overlaps(one, other, height));
    // A chosen note always has its name: it moves up until it is free.
    for (let i = 0; blocked && sign.chosen && i < 200; i++) { one.top = blocked.top - height - SIGN.gap - 0.01; blocked = placed.find((other) => overlaps(one, other, height)); }
    if (!blocked) placed.push(one);
  }
  return placed;
}

export class Signs {
  private readonly shown = new Map<string, HTMLElement>();
  private readonly spare: HTMLElement[] = [];
  private readonly widths = new Map<string, number>();
  private readonly pen: CanvasRenderingContext2D | null;
  constructor(private readonly host: HTMLElement, private readonly height: number) { this.pen = document.createElement("canvas").getContext("2d"); }

  private width = (name: string) => {
    let width = this.widths.get(name);
    if (width === undefined) {
      if (this.pen) this.pen.font = '560 ' + (this.height > 20 ? 12 : 10.5) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      this.widths.set(name, (width = Math.min(190, Math.ceil((this.pen?.measureText(name).width ?? name.length * 7) + (this.height > 20 ? 33 : 27)))));
    }
    return width;
  };

  draw(signs: Sign[], opacity: number, screen: { width: number; height: number }) {
    const placed = opacity > 0.02 ? placeSigns(signs, this.width, screen, this.height) : [], now = new Set(placed.map((p) => p.id));
    this.host.style.opacity = String(opacity);
    for (const [id, el] of this.shown) if (!now.has(id)) { this.shown.delete(id); el.classList.add("sbv-hide"); this.spare.push(el); }
    for (const sign of placed) {
      let el = this.shown.get(sign.id);
      if (!el) {
        el = this.spare.pop() ?? make("div", "sbv-at sbv-sign", this.host);
        if (!el.firstChild) el.append(document.createElement("i"), document.createElement("b"));
        el.classList.remove("sbv-hide");
        this.shown.set(sign.id, el);
      }
      const name = el.lastChild as HTMLElement;
      if (name.textContent !== sign.name) name.textContent = sign.name;
      (el.firstChild as HTMLElement).style.background = sign.color;
      el.toggleAttribute("data-chosen", sign.chosen);
      el.style.width = `${sign.width}px`;
      el.style.setProperty("--sbv-stem", `${Math.max(0, sign.y - sign.top - this.height)}px`);
      el.style.zIndex = sign.chosen ? "1" : "0";
      put(el, sign.left, sign.top);
    }
  }
  /** What is shown now. */
  names = () => [...this.shown.keys()];
}
