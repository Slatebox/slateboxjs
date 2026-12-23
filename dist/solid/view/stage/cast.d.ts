/** Who is in the light while presenting (SolidCast in ../../types.ts), as numbers for each note. Pure. */
import type { SolidCast } from "../../types";
/** dim: 0 in the light, 1 out of it. tall: a share of its own height. up: units above where it stands. seen: 0 not drawn. */
export interface Role {
    dim: number;
    tall: number;
    up: number;
    seen: number;
}
export declare class Cast {
    readonly to: SolidCast;
    private readonly lit;
    private readonly hidden;
    private readonly flat;
    private readonly low;
    constructor(to?: SolidCast);
    /** `chain`: the notes of a thing, then of what it stands on, down to the floor. It goes up with what holds it, unless it has a height of its own. */
    role(chain: string[][]): Role;
}
