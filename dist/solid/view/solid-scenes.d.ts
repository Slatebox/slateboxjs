/**
 * Scenes: a camera that is free, all the way round and from below, light and a space to set, and moving all of it by
 * hand. A file of its own, fetched by the stage (solid-stage.ts) when a shot asks for any of it; until then, and for every
 * talk without it, nothing here is there. What moves is numbers on the stage's own curve (stage/windows.ts), so one scene
 * glides into the next, also when Next is pressed on the way.
 */
import type { BufferGeometry } from "three";
import type { Margins, SolidScenes, SolidShot, ViewBox } from "../types";
import type { CameraState, V3 } from "./camera";
import type { Stage } from "./solid-stage";
import type { StageLook } from "./stage/looks";
import type { Moving } from "./stage/windows";
export declare class Scenes implements SolidScenes {
    private readonly stage;
    private readonly from;
    private readonly back;
    private readonly bodies;
    private readonly evens;
    constructor(stage: Stage);
    private put;
    /** Its programs are made out of sight; then what is on screen is drawn with them, the same picture. */
    begin(): Promise<this>;
    /** A shot's state, where the camera may go anywhere. Flat is flat: straight above, the right way up. */
    state(to: SolidShot, at: CameraState): CameraState;
    /** The whole picture's numbers with the scene's own after them. */
    whole(all: number[], at: CameraState, look: StageLook): void;
    window: (i: number) => Moving | undefined;
    private n;
    high: () => number;
    /** Whether what stands with nothing round it leans the other way there. */
    behind: ({ turn }: Omit<SolidShot, "frame">) => boolean;
    /** What a note shows on its back (surface in scenes/glsl.ts); below zero, a title that leans to whoever reads it, by its height. */
    turns(i: number): number;
    private evenOf;
    /** The middle each note's words turn over about: the note's, where its outline allows it, or their own; a title that leans the other way turns with all of its place, wherever its words are in it. What holds others keeps its title in the margin it has. */
    places(places: BufferGeometry, stickers: ReadonlyArray<{
        item: number;
        x: number;
        y: number;
    }>): void;
    /** Last of all, before a frame is drawn. */
    pose(s: CameraState): void;
    /** As the stage's (stage/frame.ts), for any angle: the target may be anywhere, not only on the slate. */
    frameFor(points: V3[], to: Omit<SolidShot, "frame">, margin: Margins): ViewBox & {
        z: number;
    };
    private frame;
    /** For a page with a clock of its own: a file of its own. */
    timed(): Promise<import("./solid-timed").Timed | null>;
    now(): SolidShot;
    hand(to: SolidShot): void;
}
