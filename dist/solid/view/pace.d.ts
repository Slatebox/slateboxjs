/** Whether a machine keeps up, from the time each frame of a move took. Pure. */
export declare class Pace {
    private readonly frames;
    private took;
    /** frames: how many to go by. */
    constructor(frames?: number);
    add(ms: number): void;
    /**
     * The time of a frame, or null when there are too few to tell. The longest is left out: one wait, for a build or a
     * page that did something else, does not make a machine slow. A frame of half a second does, when they all take that.
     */
    get frame(): number | null;
    clear(): void;
}
