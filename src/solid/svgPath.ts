/**
 * Stands in for @svgdotjs/svg.js in the builds of slateboxjs/solid (vite.solid.config.ts). core/PathGeometry.ts reads a
 * path with svg.js's PathArray, and importing that one class brings the whole library: 31 KB gzip, more than everything
 * else here may weigh. This reads a path into the same absolute commands in one pass over the text
 * (tests/unit/solid-svg-path.test.ts holds the two together). On a broken path it gives what came before the fault, where
 * svg.js at times throws: a caller takes both as an outline that is not there (four real notes hold "MNaN,NaN"). The
 * transforms PathGeometry also has are not offered.
 */
type Command = [string, ...number[]];

const ARITY: Readonly<Record<string, number>> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
const NUMBER = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/y;
const FLAG = /[01]/y;
const GAP = /[\s,]*/y;

export class PathArray extends Array<Command> {
  // Array methods on it give plain arrays.
  static get [Symbol.species]() { return Array; }

  constructor(d: string) {
    super();
    let at = 0, x = 0, y = 0, startX = 0, startY = 0, letter = "";
    const skip = () => { GAP.lastIndex = at; GAP.exec(d); at = GAP.lastIndex; };
    const read = (pattern: RegExp): number | null => {
      skip();
      pattern.lastIndex = at;
      const found = pattern.exec(d);
      if (!found) return null;
      at = pattern.lastIndex;
      return Number(found[0]);
    };
    for (skip(); at < d.length; skip()) {
      if (/[a-z]/i.test(d[at])) letter = d[at++];
      const kind = letter.toUpperCase(), arity = ARITY[kind];
      // What is no path (or follows a Z with no command) ends it.
      if (arity === undefined || (!this.length && kind !== "M")) return;
      if (kind === "Z") {
        this.push(["Z"]);
        x = startX; y = startY; letter = "";
        continue;
      }
      const values: number[] = [];
      for (let i = 0; i < arity; i++) {
        const value = read(kind === "A" && (i === 3 || i === 4) ? FLAG : NUMBER);
        if (value === null || !Number.isFinite(value)) return;
        values.push(value);
      }
      if (letter !== kind) {
        if (kind === "H") values[0] += x;
        else if (kind === "V") values[0] += y;
        else if (kind === "A") { values[5] += x; values[6] += y; }
        else for (let i = 0; i < arity; i += 2) { values[i] += x; values[i + 1] += y; }
      }
      this.push([kind, ...values]);
      if (kind === "H") x = values[0];
      else if (kind === "V") y = values[0];
      else { x = values[arity - 2]; y = values[arity - 1]; }
      if (kind === "M") { startX = x; startY = y; letter = letter === "M" ? "L" : "l"; }
    }
  }
}

const absent = (name: string) => class { constructor() { throw new Error(`slateboxjs/solid has no ${name}`); } };
export const Matrix = absent("Matrix");
export const Point = absent("Point");
