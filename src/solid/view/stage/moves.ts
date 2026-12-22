/**
 * The moves: an angle, and one thing that happens. Given what a step shows and what the slate says of those notes (its
 * links, frames and holes), who is lit, who stays low, who rises, and the way the light runs. Pure.
 */
import type { SolidCast, SolidShot, SolidStep } from "../../types";
import { HOPS } from "./windows";

export interface Box { x: number; y: number; x2: number; y2: number; solid: boolean; /** Other notes stand on it. */ holds: boolean; /** The notes it stands on, down to the floor. */ on: string[]; layer: string; holed: boolean }
export interface StepFacts {
  boxes: Map<string, Box>;
  links: Array<{ id: string; from: string; to: string }>;
  /** How many layers the slate has. */
  layers: number;
  /** A phone held upright. */
  upright: boolean;
}
export type Move = "rise" | "follow" | "layers" | "hold";
export interface Planned { move: Move; angle: Omit<SolidShot, "frame">; cast: SolidCast; look?: string; /** The notes the frame is fitted to, when they are not the lit ones. */ framed?: string[] }

const ANGLES: Record<Move, { tilt: number; turn: number; lens: number; spread: number }> = {
  rise: { tilt: 34, turn: 13, lens: 0.5, spread: 0 }, follow: { tilt: 32, turn: 13, lens: 0.62, spread: 0 }, layers: { tilt: 43, turn: -10, lens: 0.4, spread: 1 }, hold: { tilt: 41, turn: 12, lens: 0.62, spread: 0 },
};
/** A row of notes, or anything wider than this, is looked at straight on. */
const ROW = { shape: 2.2, tilt: 36, turn: 0, lens: 0.5 };
/** How much higher a lit note stands; how high a part is held, against its longer side; and what is linked to it, against that. */
const LIFT = 16, HOLD = 0.23, BESIDE = 0.94;
/** With so many of the framed notes lit, the rest stay low. */
const MOSTLY = 0.6;

const boxOf = (boxes: Box[]) => boxes.reduce((all, box) => ({ x: Math.min(all.x, box.x), y: Math.min(all.y, box.y), x2: Math.max(all.x2, box.x2), y2: Math.max(all.y2, box.y2) }), { x: Infinity, y: Infinity, x2: -Infinity, y2: -Infinity });

/** The links between notes, hop by hop from the first lit one. A "<" says that the light runs against the link's own way. */
export function hopsOf(lit: string[], links: StepFacts["links"], most = HOPS): string[][] {
  const inside = new Set(lit), left = links.filter(({ from, to }) => from !== to && inside.has(from) && inside.has(to)), hops: string[][] = [];
  // From the first lit note that a link leaves and none enters, or the first that has one.
  const start = lit.find((id) => left.some((l) => l.from === id) && !left.some((l) => l.to === id)) ?? lit.find((id) => left.some((l) => l.from === id || l.to === id));
  if (start === undefined) return [];
  let edge = new Set([start]);
  const been = new Set(edge);
  while (left.length) {
    const hop = left.filter(({ from, to }) => edge.has(from) || edge.has(to));
    if (!hop.length) {
      // Lit notes no link joins to the first ones: from the next of them.
      const next = lit.find((id) => !been.has(id) && left.some((l) => l.from === id || l.to === id));
      if (next === undefined) break;
      edge = new Set([next]);
      been.add(next);
      continue;
    }
    hops.push(hop.map(({ id, from }) => (edge.has(from) ? id : `<${id}`)));
    const next = hop.flatMap(({ from, to }) => [from, to]).filter((id) => !been.has(id));
    for (const each of hop) left.splice(left.indexOf(each), 1);
    edge = new Set(next);
    next.forEach((id) => been.add(id));
  }
  return hops.length > most ? [...hops.slice(0, most - 1), hops.slice(most - 1).flat()] : hops;
}

export function planMove(step: SolidStep, { boxes, links, layers, upright }: StepFacts): Planned {
  const known = (ids: string[] = []) => ids.filter((id) => boxes.has(id)), hidden = new Set(step.hidden), lit = known(step.lit).filter((id) => !hidden.has(id)), framed = [...new Set([...known(step.framed), ...lit])].filter((id) => !hidden.has(id));
  const at = (id: string) => boxes.get(id)!, holed = lit.filter((id) => at(id).holed), joined = hopsOf(lit, links);
  const asked = step.move as Move, move: Move = asked === "hold" && lit.some((id) => at(id).solid) ? "hold" : asked === "layers" && layers > 1 ? "layers" : asked === "follow" && joined.length ? "follow" : "rise";
  const angle: Planned["angle"] = { ...ANGLES[move] }, seen = boxOf((lit.length ? lit : framed.length ? framed : [...boxes.keys()]).map(at));
  if ((move === "rise" || move === "follow") && (seen.x2 - seen.x) / Math.max(1, seen.y2 - seen.y) > ROW.shape && !upright) Object.assign(angle, { tilt: ROW.tilt, turn: ROW.turn, lens: ROW.lens });
  // The other side at each next step, but for the layers, which are always seen from the same one.
  if (move !== "layers" && (step.nth ?? 0) % 2) angle.turn = -angle.turn!;
  if (upright) Object.assign(angle, { turn: angle.turn! * 0.45, tilt: Math.min(angle.tilt!, move === "layers" ? 40 : 28), lens: Math.min(angle.lens!, 0.5) });
  for (const name of ["turn", "tilt", "lens", "spread"] as const) if (Number.isFinite(step[name])) angle[name] = step[name];

  const cast: SolidCast = { ...(lit.length && { lit }), ...(step.hidden?.length && { hidden: step.hidden }), ...(step.flat?.length && { flat: step.flat }) };
  const inLight = new Set(lit), under = new Set(lit.flatMap((id) => at(id).on)), up: Record<string, number> = {};
  if (move === "hold") {
    // The part with holes, or the largest: what stands on it goes with it.
    const size = (id: string) => Math.max(at(id).x2 - at(id).x, at(id).y2 - at(id).y), solid = lit.filter((id) => at(id).solid), held = (holed.length ? holed : solid).sort((a, b) => size(b) - size(a))[0], high = size(held) * HOLD;
    up[held] = high;
    for (const { from, to } of links) for (const [a, b] of [[from, to], [to, from]]) if (a === held && b !== held && boxes.has(b) && inLight.has(b) && at(b).solid && !at(b).holds) up[b] = high * BESIDE;
  } else if (move !== "layers") for (const id of lit) if (at(id).solid && !at(id).on.some((below) => inLight.has(below))) up[id] = LIFT;
  if (Object.keys(up).length) cast.up = up;
  const rest = framed.filter((id) => !inLight.has(id) && !under.has(id));
  if (lit.length && rest.length && move !== "layers" && lit.length >= MOSTLY * (lit.length + rest.length)) cast.low = rest.filter((id) => !at(id).holds);
  if (move === "follow" || (move !== "rise" && joined.length)) cast.hops = joined;
  return { move, angle, cast, ...((step.look ?? (move === "hold" ? "night" : undefined)) && { look: step.look ?? "night" }), ...(move === "layers" && !(upright && lit.length) && { framed: known(step.framed).length ? [...new Set(framed.flatMap((id) => [id, ...at(id).on]))] : [...boxes.keys()].filter((id) => !hidden.has(id)) }) };
}
