/**
 * Names that stand up. Words lie on their notes; when the view is too low to read them there, each note's name stands
 * above it, facing the reader (a hole's name, and one that holes leave no room for, does so at every angle). Names never
 * lie over one another: a chosen note's name keeps its place first, the rest by how near they are, and one with no room
 * at any of its places waits.
 *
 * They follow the hand, up to ninety of them changed in every frame, so they stand in a shadow tree: no rule of the page
 * reaches in there. In the page itself, a browser went through all of its rules for each of them again, and on a slate of
 * a thousand notes one frame could take a second.
 */
import { make, put, SIGNS } from "./css";

export interface Sign { id: string; name: string; color: string; x: number; y: number; depth: number; chosen: boolean;
  /** It is there at every angle. */
  stays?: boolean;
  /** Its places, the best first (none: it is out of sight); left out, only x and y. Asked for only when it is its turn; `free` says whether the names before it leave one of them. */
  spots?: (free: (spot: Spot) => boolean) => Spot[];
}
/** under: the name hangs below the place. */
export interface Spot { x: number; y: number; under?: boolean }
export interface Placed extends Sign, Spot { left: number; top: number; width: number }

export const SIGN = { most: 90, gap: 4, lift: 10 };

type Box = Pick<Placed, "left" | "top" | "width">;
const overlaps = (a: Box, b: Box, height: number) => a.left < b.left + b.width + SIGN.gap && b.left < a.left + a.width + SIGN.gap && a.top < b.top + height + SIGN.gap && b.top < a.top + height + SIGN.gap;

/** Which names are shown and where, their middle over x and their foot at y. Pure. */
export function placeSigns(signs: Sign[], widthOf: (name: string) => number, screen: { width: number; height: number }, height = 24): Placed[] {
  const placed: Placed[] = [];
  const order = signs.filter((s) => s.chosen || (s.x > 0 && s.x < screen.width && s.y > 0 && s.y < screen.height + height))
    .sort((a, b) => Number(b.chosen) - Number(a.chosen) || b.depth - a.depth || (a.id < b.id ? -1 : 1));
  for (const sign of order) {
    if (placed.length >= SIGN.most) break;
    const width = widthOf(sign.name), box = ({ x, y, under }: Spot) => ({ left: x - width / 2, top: under ? y + SIGN.lift : y - SIGN.lift - height, width });
    const stops = (one: Box) => placed.find((other) => overlaps(one, other, height)), spots: Spot[] = sign.spots?.((spot) => sign.chosen || !stops(box(spot))) ?? [sign];
    if (!spots.length && !sign.chosen) continue;
    const all = (spots.length ? spots : [sign as Spot]).map((spot): Placed => ({ ...sign, x: spot.x, y: spot.y, under: spot.under, ...box(spot) })), one = all.find((each) => !stops(each)) ?? all[0];
    let blocked = stops(one);
    // A chosen note always has its name: it moves up until it is free.
    for (let i = 0; blocked && sign.chosen && i < 200; i++) { one.top = blocked.top - height - SIGN.gap - 0.01; blocked = stops(one); }
    if (!blocked) placed.push(one);
  }
  return placed;
}

export class Signs {
  private readonly shown = new Map<string, HTMLElement>();
  private readonly spare: HTMLElement[] = [];
  private readonly widths = new Map<string, number>();
  private readonly pen: CanvasRenderingContext2D | null;
  private readonly host: ShadowRoot;
  constructor(host: HTMLElement, private readonly height: number) {
    this.pen = document.createElement("canvas").getContext("2d");
    host.toggleAttribute("data-phone", height < 20);
    this.host = host.attachShadow({ mode: "open" });
    this.host.append(Object.assign(document.createElement("style"), { textContent: SIGNS }));
  }

  width = (name: string) => {
    let width = this.widths.get(name);
    if (width === undefined) {
      if (this.pen) this.pen.font = '560 ' + (this.height > 20 ? 12 : 10.5) + 'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      this.widths.set(name, (width = Math.min(190, Math.ceil((this.pen?.measureText(name).width ?? name.length * 7) + (this.height > 20 ? 33 : 27)))));
    }
    return width;
  };

  /** opacity: of the names that come and go with the angle; stay: of the others. */
  draw(signs: Sign[], opacity: number, stay: number, screen: { width: number; height: number }) {
    const seen = (sign: Sign) => (sign.stays ? stay : opacity), placed = placeSigns(signs.filter((sign) => seen(sign) > 0.02), this.width, screen, this.height), now = new Set(placed.map((p) => p.id));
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
      el.toggleAttribute("data-under", Boolean(sign.under));
      el.style.opacity = String(seen(sign));
      el.style.width = `${sign.width}px`;
      el.style.setProperty("--sbv-stem", `${Math.max(0, sign.under ? sign.top - sign.y : sign.y - sign.top - this.height)}px`);
      el.style.zIndex = sign.chosen ? "1" : "0";
      put(el, sign.left, sign.top);
    }
  }
  /** What is shown now. */
  names = () => [...this.shown.keys()];
}
