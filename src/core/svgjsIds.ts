/**
 * The ids svg.js makes up on its own carry the slate's scope too (defsScope.ts).
 *
 * svg.js names an element the first time something asks for its id or url(#...) (a gradient handed to fill(), a
 * marker handed to marker()): Svgjs<Type><n>, from one counter per copy of svg.js. Two copies of the engine on one
 * page (slateboxjs/canvas next to the full library, a host's own svg.js) count from the same start, so two slates
 * could both write SvgjsLinearGradient1001 and the later one drew with the first one's colors.
 *
 * In a slate's canvas the made-up id becomes Svgjs<Type>-<scope>-<n>: it keeps the Svgjs prefix, and an element
 * outside any slate (or not yet in the page) keeps the plain svg.js name. An id set on purpose is never touched.
 *
 * The same place keeps svg.js from writing event attributes (attr, below): the engine listens with .on(). And it writes
 * a paint, a filter or any other value a browser may load something for only when that value loads nothing, whatever a
 * stored slate or a collaborator's package holds.
 *
 * And a text of many lines is written without measuring all its lines again for each one (newLine).
 */
import { Dom, eid, extend, Tspan } from "@svgdotjs/svg.js";
import { defsScopeOf } from "./defsScope";
import { loadsNothing } from "../operations/svg-value";

/** The attributes a browser may load something for. */
const LOADS_FOR = /^(fill|stroke|filter|mask|clip|marker|cursor|style)/i;

let installed = false;

/** Install once per copy of svg.js the engine loads (Slate calls it when it is made). */
export function scopeSvgjsIds(): void {
  if (installed) return;
  let proto: any;
  try {
    // A host (or a test) may hand the engine an svg.js without Dom: then there is nothing to scope.
    proto = (Dom as any)?.prototype;
  } catch {
    return;
  }
  if (typeof proto?.id !== "function" || typeof eid !== "function") return;
  installed = true;
  if (proto.__sbScopedIds) return;
  const { id: plainId, attr: plainAttr } = proto;
  extend(Dom as any, {
    // svg.js writes an object in a shape's last place (a picture's address, a height) as that shape's attributes, and a
    // stored note can hold an object where a word or a number belongs: an event attribute is never written that way.
    attr(this: any, name?: any, ...value: any[]) {
      // (svg.js draws a fill or a stroke that names a picture file as that picture.)
      return /^on/i.test(name) || (LOADS_FOR.test(name) && (!loadsNothing(value[0]) || /\.(jpe?g|png|gif|svg)/i.test(value[0]))) ? this : plainAttr.call(this, name, ...value);
    },
    id(this: any, id?: any) {
      if (id === undefined && this.node && !this.node.id) {
        const scope = defsScopeOf(this.node);
        if (scope) this.node.id = eid(this.type).replace(/(\d+)$/, `-${scope}-$1`);
      }
      return plainId.call(this, id);
    },
  });
  // svg.js asks for the left edge of the whole text as it adds each line, which lays every line out again, and then writes
  // the text's own x over the answer (Text.rebuild). A note of 9,000 characters took seconds that way.
  const plainLine = (Tspan as any)?.prototype?.newLine;
  if (plainLine) extend(Tspan as any, {
    newLine(this: any) {
      const text = this.parent();
      if (!text?._build || !text._rebuild) return plainLine.call(this);
      text.x = () => 0;
      plainLine.call(this);
      delete text.x;
      return this;
    },
  });
  proto.__sbScopedIds = true;
}
