/**
 * What body a drawing shows: the usual cylinder of a database, the box of a deployment node. It is known by the drawing's
 * own lines, never by a name, so saved slates, imports and described shapes have it too. Pure.
 */
import { type BodyKind } from "./body";
import type { Loop, P } from "./types";
/** share: half the height of a cylinder's lid, or where the front of a box begins, as a share of the drawing's height. */
export interface Picture {
    kind: BodyKind;
    share: number;
}
/** The loops of a path, and the box of all that it draws. */
export declare function pictureOf(all: Loop[], { min, max }: {
    min: P;
    max: P;
}): Picture | undefined;
