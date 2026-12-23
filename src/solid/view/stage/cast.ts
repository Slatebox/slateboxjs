/** Who is in the light while presenting (SolidCast in ../../types.ts), as numbers for each note. Pure. */
import type { SolidCast } from "../../types";

/** dim: 0 in the light, 1 out of it. tall: a share of its own height. up: units above where it stands. seen: 0 not drawn. */
export interface Role { dim: number; tall: number; up: number; seen: number }
/** How high a `low` note stands, as a share of its height. */
const LOW = 0.12;

export class Cast {
  private readonly lit: Set<string> | null;
  private readonly hidden: Set<string>; private readonly flat: Set<string>; private readonly low: Set<string>;

  constructor(readonly to: SolidCast = {}) {
    this.lit = to.lit ? new Set(to.lit) : null;
    this.hidden = new Set(to.hidden); this.flat = new Set(to.flat); this.low = new Set(to.low);
  }

  /** `chain`: the notes of a thing, then of what it stands on, down to the floor. It goes up with what holds it, unless it has a height of its own. */
  role(chain: string[][]): Role {
    const [ids] = chain, any = (set: Set<string>) => ids.some((id) => set.has(id)), { exact } = this.to, { up = {} } = exact ? {} : this.to;
    const raised = chain.map((each) => each.filter((id) => Number.isFinite(up[id])).map((id) => up[id])).find((each) => each.length);
    return { dim: !this.lit || any(this.lit) ? 0 : 1, tall: any(this.flat) ? 0 : any(this.low) && !exact ? LOW : 1, up: raised ? Math.max(...raised) : 0, seen: any(this.hidden) ? 0 : 1 };
  }
}
