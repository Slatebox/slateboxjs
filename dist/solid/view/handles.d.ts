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
export interface HandleState {
    kind: "thickness" | "depth";
    canRaise: boolean;
    label: string; /** For a screen reader. */
    value: number;
    name: string;
    baseLabel: string;
    baseValue: number; /** Only its height is told, while the note itself is in the hand. */
    bare?: boolean;
}
export interface HandleEvents {
    /** → false: the press was not meant for the arrow. */
    grab(kind: HandleKind, event: PointerEvent): boolean;
    /** Up or down one step, or (null) back to automatic. */
    nudge(kind: HandleKind, steps: number | null, large: boolean): void;
    /** What was typed; false when it is no length. */
    typed(kind: HandleKind, text: string): boolean;
}
export declare class Handles {
    private readonly events;
    private readonly box;
    private readonly spine;
    private readonly plumb;
    private readonly ticks;
    private readonly top;
    private readonly low;
    private readonly number;
    private input;
    private state;
    private showing;
    constructor(host: HTMLElement, events: HandleEvents);
    private knob;
    set(state: HandleState | null, held: HandleKind | null): void;
    place(at: HandlePlace | null, screen: {
        width: number;
        height: number;
    }): void;
    type(): void;
    private stopTyping;
}
