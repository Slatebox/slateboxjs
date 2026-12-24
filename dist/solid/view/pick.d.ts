/** What is under a point of the screen: the line of sight against every part, in plain numbers. Pure. */
import type { V3 } from "./camera";
import type { Shape } from "./shape";
export interface Target {
    id: string;
    shape: Shape;
    at: V3;
    tall: number;
    /** Of tops in one plane the one with the most is seen, and picked. */
    front?: number;
    /** A part that cannot be seen cannot be picked. */
    hidden?: boolean;
}
export interface Hit {
    id: string;
    point: V3;
    distance: number; /** Which way the face looks. */
    up: boolean;
}
type Sight = {
    from: V3;
    way: V3;
};
/** The nearest part along a line of sight. `rise` scales every height, as the picture has it. */
export declare function pick(targets: Iterable<Target>, sight: Sight, rise?: number): Hit | null;
/** Whether a point (in the part's own frame) is inside a loop of segments' flat picture: for flat notes and holes. */
export declare function insidePolygon(points: ArrayLike<ArrayLike<number>>, x: number, y: number): boolean;
export {};
