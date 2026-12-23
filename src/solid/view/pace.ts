/** Whether a machine keeps up, from the time each frame of a move took. Pure. */

/** Frames to go by; the fewest that will do when each takes `stuck` ms or more; past `away` the page was not there. */
const PACE = { frames: 30, few: 4, stuck: 100, away: 2000 };

export class Pace {
  private took: number[] = [];
  /** frames: how many to go by. */
  constructor(private readonly frames = PACE.frames) {}
  add(ms: number) { if (ms > 0 && ms < PACE.away) { this.took.push(ms); if (this.took.length > this.frames) this.took.shift(); } }
  /**
   * The time of a frame, or null when there are too few to tell. The longest is left out: one wait, for a build or a
   * page that did something else, does not make a machine slow. A frame of half a second does, when they all take that.
   */
  get frame(): number | null {
    const { took } = this, all = took.reduce((sum, ms) => sum + ms, 0), rest = (all - Math.max(...took)) / (took.length - 1);
    return took.length >= this.frames || (took.length >= PACE.few && rest >= PACE.stuck) ? rest : null;
  }
  clear() { this.took = []; }
}
