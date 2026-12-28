import type { SolidLamp, SolidTimed } from "../types";
import type { Stage } from "./solid-stage";
/** A soft move's own clock (pace in stage/windows.ts; a test holds the two together). */
export declare const paced: (ms: number, soft: boolean, at: number) => number;
export declare class Timed implements SolidTimed {
    private readonly stage;
    private how;
    private asked;
    private called;
    private readonly own;
    private readonly made;
    private sheet;
    /** What is out of its place now, to be put back. */
    private away;
    constructor(stage: Stage);
    /** The programs are made before the first light is seen. */
    begin(): Promise<this | null>;
    /** The clock goes on while a shot stands, and a picture made out of sight is one at rest. */
    private during;
    private who;
    private come;
    /** A thing that is moved by hand goes there with its words; its lines are drawn when it is put down. */
    private move;
    private moved;
    lights(now: () => readonly SolidLamp[]): void;
    onFrame(call: () => void): void;
    at(x: number, y: number, z?: number): {
        x: number;
        y: number;
    };
    top(noteId: string): number;
    private next;
    /** Over the picture there is, with its camera and its depth. */
    private shine;
}
