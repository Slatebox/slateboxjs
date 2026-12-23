/**
 * A solid as what its outline bounds at each height. Seen from above, a part with holes and pockets is a terrace: every
 * place has one height, 0 where a hole goes through. Where the height changes there is a wall.
 */
import { type Directed } from "./arrange";
import type { Region, Solid, SolidModel } from "./types";
/** Up from the solid's own base, in slate units. The higher side is on the wall's left. */
export interface Wall extends Directed {
    low: number;
    high: number;
}
/** A side of a wall in use: turned round, its u is the wall's v. */
export interface Side extends Directed {
    wall: Wall;
}
/**
 * The walls of a solid, or null when its outlines cannot be worked out exactly. blind: false leaves out what does not
 * go through.
 */
export declare function terrace(solid: Solid, blind?: boolean): Wall[] | null;
/** The edges round everything that is exactly `z` high, or, with `over`, higher than that; on their left. */
export declare const sidesAt: (walls: Wall[], z: number, over?: boolean) => Side[];
export declare const regionsAt: (walls: Wall[], z: number, over?: boolean) => Region[] | null;
/** The region with its ovals and Bezier curves as short lines within `tolerance` (slate units). Arcs stay arcs. */
export declare function straightened(region: Region, tolerance: number): Region;
export declare const isStraight: (region: Region) => boolean;
export declare const straightSolid: (solid: Solid, tolerance: number) => Solid;
/** Whether a flat file can hold what goes through a solid (blind: and its pockets): as it is, or in short lines within `tolerance`. */
export declare const cutsFlat: (solid: Solid, tolerance: number, blind?: boolean) => boolean;
/**
 * Pairs of solids that take the same place. plan: also those that lie over each other at different heights, which a
 * flat drawing cannot hold. Solids that only touch are no pair. It stops looking after 20 pairs.
 * null: too many lie within each other's boxes to look at them all.
 */
export declare function overlaps(model: SolidModel, plan?: boolean): Array<[Solid, Solid]> | null;
