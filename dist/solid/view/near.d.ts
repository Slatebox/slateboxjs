/** Things by where their boxes are: what is near a place is found without a look at every one of them. Pure. */
import type { Shape } from "./shape";
export type Box4 = [x0: number, y0: number, x1: number, y1: number];
/** Whether a shape's top is over a place, in the shape's own frame: known for small squares of it, so that asking often costs little. */
export declare function coverOf(shape: Shape): (x: number, y: number) => boolean;
export declare class Near<T> {
    private readonly size;
    private readonly squares;
    private readonly wide;
    constructor(size: number);
    private over;
    add(one: T, box: Box4): void;
    at: (x: number, y: number) => T[];
    /** All that may share a place with a box, each once. */
    round(box: Box4): Set<T>;
}
