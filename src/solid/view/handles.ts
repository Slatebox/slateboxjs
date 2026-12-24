/**
 * The handles beside a chosen note: a dimension line as a drawing has it, with a knob over it for thickness, one under
 * it to raise the note (for a hole: to deepen it), and the number between, which can be typed. They stand clear of the
 * note, so its words stay in sight.
 */
import { make, put } from "./css";

export type HandleKind = "thickness" | "depth" | "base";
export interface HandlePlace {
  /** The screen x of the note's side, and the heights of its underside and top there. */
  x: number;
  low: number;
  high: number;
  /** Which side of the note they stand on. */
  left: boolean;
  /** The screen y of the floor under there. */
  floor?: number;
}
export interface HandleState { kind: "thickness" | "depth"; canRaise: boolean; label: string; /** For a screen reader. */ value: number; name: string; baseLabel: string; baseValue: number; /** Only its height is told, while the note itself is in the hand. */ bare?: boolean }

export interface HandleEvents {
  /** → false: the press was not meant for the arrow. */
  grab(kind: HandleKind, event: PointerEvent): boolean;
  /** Up or down one step, or (null) back to automatic. */
  nudge(kind: HandleKind, steps: number | null, large: boolean): void;
  /** What was typed; false when it is no length. */
  typed(kind: HandleKind, text: string): boolean;
}

const ARROW = { up: "M7 11V3M3.5 6.5 7 3l3.5 3.5", down: "M7 3v8M3.5 7.5 7 11l3.5-3.5" };

export class Handles {
  private readonly box: HTMLElement;
  private readonly spine: HTMLElement; private readonly plumb: HTMLElement; private readonly ticks: HTMLElement[];
  private readonly top: HTMLButtonElement; private readonly low: HTMLButtonElement; private readonly number: HTMLButtonElement;
  private input: HTMLInputElement | null = null;
  private state: HandleState | null = null;
  private showing: HandleKind = "thickness";

  constructor(host: HTMLElement, private readonly events: HandleEvents) {
    this.box = make("div", "sbv-handles sbv-hide", host);
    this.spine = make("div", "sbv-at sbv-spine", this.box);
    this.plumb = make("div", "sbv-at sbv-plumb sbv-hide", this.box);
    this.ticks = [0, 1].map(() => make("div", "sbv-at sbv-tick", this.box));
    this.top = this.knob("up", () => this.state!.kind);
    this.low = this.knob("down", () => (this.state!.kind === "depth" ? "depth" : "base"));
    this.number = make("button", "sbv-number", this.box);
    this.number.type = "button";
    this.number.addEventListener("click", () => this.type());
  }

  private knob(arrow: keyof typeof ARROW, kind: () => HandleKind): HTMLButtonElement {
    const el = make("button", "sbv-knob", this.box);
    let meant = true;
    el.type = "button";
    el.setAttribute("role", "slider");
    el.setAttribute("aria-orientation", "vertical");
    el.innerHTML = `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ARROW[arrow]}"/></svg>`;
    el.addEventListener("pointerdown", (event) => { if (event.button) return; event.preventDefault(); event.stopPropagation(); el.focus({ preventScroll: true }); meant = this.events.grab(kind(), event); });
    el.addEventListener("dblclick", (event) => { event.stopPropagation(); if (meant) this.events.nudge(kind(), null, false); });
    el.addEventListener("keydown", (event) => {
      const steps = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 1, PageDown: -1 }[event.key];
      if (!steps) return;
      event.preventDefault();
      event.stopPropagation();
      this.events.nudge(kind(), steps, event.shiftKey || event.key.startsWith("Page"));
    });
    return el;
  }

  set(state: HandleState | null, held: HandleKind | null) {
    this.state = state;
    this.box.classList.toggle("sbv-hide", !state);
    if (!state) { this.stopTyping(); return; }
    this.showing = held ?? state.kind;
    this.box.toggleAttribute("data-bare", Boolean(state.bare));
    const base = this.showing === "base", hole = state.kind === "depth", words = hole ? "Depth" : "Thickness";
    this.top.classList.toggle("sbv-hide", hole);
    this.low.classList.toggle("sbv-hide", !hole && !state.canRaise);
    this.top.toggleAttribute("data-held", held === "thickness");
    this.low.toggleAttribute("data-held", held === "base" || held === "depth");
    const say = (el: HTMLElement, label: string, value: number, text: string) => { el.setAttribute("aria-label", label); el.setAttribute("aria-valuenow", String(value)); el.setAttribute("aria-valuetext", text); };
    say(this.top, `Thickness of ${state.name}`, state.value, state.label);
    if (hole) say(this.low, `Depth of ${state.name}`, state.value, state.label);
    else say(this.low, `Height of ${state.name} above the floor`, state.baseValue, state.baseLabel);
    this.number.textContent = base ? state.baseLabel : state.label;
    this.number.setAttribute("aria-label", `${words}: ${state.label}. Type a number`);
  }

  place(at: HandlePlace | null, screen: { width: number; height: number }) {
    if (!this.state) return;
    this.box.classList.toggle("sbv-hide", !at);
    if (!at) return;
    const away = this.state.bare ? 0 : 24, x = at.x + (at.left ? -away : away), { low, high } = at;
    put(this.spine, x - 0.75, high);
    this.spine.style.height = `${Math.max(0, low - high)}px`;
    this.ticks.forEach((tick, i) => { put(tick, at.left ? x : at.x + 3, (i ? low : high) - 0.75); tick.style.width = `${away - 3}px`; });
    // From the note down to the floor while its height is in the hand.
    const deep = this.showing === "base" ? (at.floor ?? low) - low : 0;
    this.plumb.classList.toggle("sbv-hide", !(deep > 1));
    if (deep > 1) { put(this.plumb, at.x - 0.75, low); this.plumb.style.height = `${deep}px`; }
    const inside = (y: number) => Math.min(screen.height - 34, Math.max(6, y));
    put(this.top, x - 14, inside(high - 33));
    put(this.low, x - 14, inside(low + 5));
    const middle = (this.showing === "base" ? low + 19 : (low + high) / 2) - 13, side = this.input ?? this.number;
    const across = this.showing === "base" ? 20 : low - high < 30 ? 20 : 10;
    if (at.left) { side.style.transform = `translate(${Math.round(x - across)}px, ${Math.round(inside(middle))}px) translateX(-100%)`; } else put(side, x + across, inside(middle));
  }

  type() {
    if (this.input || !this.state) return;
    const input = make("input", "sbv-number", this.box), kind = this.state.kind;
    this.input = input;
    input.value = this.state.label.replace(/^[^\d]*$/, "");
    input.setAttribute("aria-label", this.number.getAttribute("aria-label") ?? "");
    input.inputMode = "decimal";
    input.style.transform = this.number.style.transform;
    this.number.classList.add("sbv-hide");
    input.focus({ preventScroll: true });
    input.select();
    // The slate's own keys must not hear what is typed here.
    input.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") this.stopTyping(true);
      if (event.key === "Enter") { if (this.events.typed(kind, input.value)) this.stopTyping(true); else input.setAttribute("data-bad", ""); }
    });
    input.addEventListener("input", () => input.removeAttribute("data-bad"));
    input.addEventListener("blur", () => { if (this.input === input) { if (input.value && !input.hasAttribute("data-bad")) this.events.typed(kind, input.value); this.stopTyping(); } });
    input.addEventListener("pointerdown", (event) => event.stopPropagation());
  }

  private stopTyping(focus = false) {
    const { input } = this;
    this.input = null;
    input?.remove();
    this.number.classList.remove("sbv-hide");
    if (input && focus) this.number.focus({ preventScroll: true });
  }
}
