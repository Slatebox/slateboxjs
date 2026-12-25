/**
 * The body a note stands as, in the working view and in files: the one its drawing shows (pictured.ts), or the one somebody
 * chose. A flat figure stays a slab. Pure.
 *
 * A body stands inside its note's box: a cylinder is round, as wide as the short side, middle on middle. So from the top
 * it lies where the note lies in 2D, and nothing it stands beside is touched.
 */
import type { BodyKind } from "./body";
import type { Picture } from "./pictured";
import type { Region } from "./types";
/** The foot and the height of a note's body, or null where its outline stays. */
export declare function standingOf(options: Record<string, any>, kind: BodyKind, picture: Picture | undefined, outline: Region[]): {
    foot: Region[];
    high: number;
    share?: number;
} | null;
