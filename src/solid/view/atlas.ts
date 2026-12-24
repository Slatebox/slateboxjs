/**
 * Many small pictures (words, gradients, photos) on one sheet, so that a thousand notes are drawn in one go. Each is
 * drawn at about the size it has on screen: when someone comes nearer, only what is in view is drawn again, larger.
 */
export interface Picture {
  key: string;
  /** Changes when the picture does. */
  mark: string;
  /** Its size in slate units. */
  w: number;
  h: number;
  /** Pixels to a unit it would like. */
  scale: number;
  /** Draws it with 0, 0 at its top left, in slate units. */
  paint(pen: CanvasRenderingContext2D): void;
}

export interface Slot { x: number; y: number; w: number; h: number; scale: number; mark: string; /** Placed, and still to be drawn. */ bare?: boolean }

const GAP = 3;
/** The least height of a sheet. */
const LEAST = 256;

/** Places rectangles in rows of about their own height. */
export class Shelves {
  private rows: Array<{ y: number; h: number; x: number }> = [];
  private end = 0;
  constructor(readonly size: number) {}
  /** How far down the rows go. */
  get tall() { return this.end; }
  clear() { this.rows = []; this.end = 0; }
  place(w: number, h: number): { x: number; y: number } | null {
    const wide = w + GAP, tall = Math.ceil((h + GAP) / 4) * 4;
    if (wide > this.size) return null;
    let row = this.rows.filter((r) => r.h >= tall && r.h <= tall * 1.5 + 4 && r.x + wide <= this.size).sort((a, b) => a.h - b.h)[0];
    if (!row) {
      if (this.end + tall > this.size) {
        row = this.rows.filter((r) => r.h >= tall && r.x + wide <= this.size).sort((a, b) => a.h - b.h)[0];
        if (!row) return null;
      } else {
        this.rows.push((row = { y: this.end, h: tall, x: 0 }));
        this.end += tall;
      }
    }
    const at = { x: row.x, y: row.y };
    row.x += wide;
    return at;
  }
}

/** Steps of about 1.4 times: pictures are drawn again once a step, not at every turn of a wheel. */
export const step = (scale: number) => 2 ** (Math.ceil(Math.log2(Math.max(1e-4, scale)) * 2 - 1e-6) / 2);

export class Atlas {
  readonly canvas: HTMLCanvasElement;
  readonly slots = new Map<string, Slot>();
  private readonly shelves: Shelves;
  private readonly pen: CanvasRenderingContext2D | null;
  private late?: () => boolean;
  /** How much smaller than asked everything was drawn to fit. */
  share = 1;

  constructor(readonly size: number, private readonly largest: number) {
    this.canvas = document.createElement("canvas");
    this.canvas.width = size;
    this.canvas.height = Math.min(size, LEAST);
    this.shelves = new Shelves(size);
    this.pen = this.canvas.getContext("2d");
  }

  /** Whether update() ran out of time with pictures still to draw: the same call again goes on from there. */
  more = false;

  /** Draws what is new, changed, or shown much larger than it was drawn, until `late` says stop. → whether anything was drawn */
  update(pictures: Picture[], late?: () => boolean): boolean {
    this.late = late;
    this.more = false;
    const wanted = new Set(pictures.map((p) => p.key));
    for (const key of this.slots.keys()) if (!wanted.has(key)) this.slots.delete(key);
    const stale = pictures.filter((p) => {
      const slot = this.slots.get(p.key);
      return !slot || slot.bare || slot.mark !== p.mark || slot.scale < this.scaleOf(p, this.share) * 0.72;
    });
    if (!stale.length) return false;
    const placed: Array<[Picture, Slot]> = [];
    for (const p of stale) {
      const was = this.slots.get(p.key), slot = was?.bare && was.mark === p.mark ? was : this.reserve(p, 1);
      if (!slot) { this.again(pictures); return true; }
      placed.push([p, slot]);
    }
    this.grow();
    for (const [p, slot] of placed) this.paint(p, slot);
    return true;
  }

  private scaleOf(p: Picture, share: number): number {
    return Math.min(step(p.scale) * share, this.largest / Math.max(p.w, p.h, 1e-6));
  }

  /** Everything from the start, a little smaller each time until it fits. */
  private again(pictures: Picture[]) {
    for (let share = 1; share > 0.01; share *= 0.75) {
      this.shelves.clear();
      this.slots.clear();
      const tallest = [...pictures].sort((a, b) => b.h * this.scaleOf(b, share) - a.h * this.scaleOf(a, share));
      // Placed first and drawn after, so a sheet that does not fit costs no drawing.
      const placed = tallest.map((p) => [p, this.reserve(p, share)] as const);
      if (placed.some(([, slot]) => !slot)) continue;
      this.share = share;
      // Clears it, too.
      this.canvas.height = this.wants(LEAST);
      for (const [p, slot] of placed) this.paint(p, slot!);
      return;
    }
  }

  private reserve(p: Picture, share: number): Slot | null {
    const scale = this.scaleOf(p, share), w = Math.max(1, Math.ceil(p.w * scale)), h = Math.max(1, Math.ceil(p.h * scale)), at = this.shelves.place(w, h);
    return at && { ...at, w, h, scale, mark: p.mark };
  }

  /** Where a slot is, as shares of the sheet. */
  uv = ({ x, y, w, h }: Pick<Slot, "x" | "y" | "w" | "h">) => { const { width, height } = this.canvas; return [x / width, y / height, w / width, h / height]; };

  /** The height that holds all rows, twice as much at a time. */
  private wants(tall: number) { while (tall < this.shelves.tall) tall *= 2; return Math.min(this.size, tall); }
  /** The whole sheet goes to the graphics card when a word on it changes, so it is no taller than it has to be: a sheet of words for 200 notes is an eighth of one that is full. */
  private grow() {
    const { canvas, pen } = this, tall = this.wants(canvas.height);
    if (tall === canvas.height) return;
    const was = document.createElement("canvas");
    was.width = canvas.width;
    was.height = canvas.height;
    was.getContext("2d")?.drawImage(canvas, 0, 0);
    canvas.height = tall;
    pen?.drawImage(was, 0, 0);
  }

  private paint(p: Picture, slot: Slot) {
    this.slots.set(p.key, slot);
    if ((slot.bare = Boolean(this.late?.()))) { this.more = true; return; }
    const pen = this.pen;
    if (!pen) return;
    pen.save();
    pen.beginPath();
    pen.rect(slot.x, slot.y, slot.w, slot.h);
    pen.clip();
    pen.clearRect(slot.x, slot.y, slot.w, slot.h);
    pen.translate(slot.x, slot.y);
    pen.scale(slot.w / p.w, slot.h / p.h);
    // One picture that cannot be drawn never takes the rest with it, nor leaves them its own clip and place: every state it saved goes.
    try { p.paint(pen); } catch { for (let i = 0; i < 20; i++) pen.restore(); }
    pen.restore();
  }
}
