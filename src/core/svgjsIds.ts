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
 * The same place keeps svg.js from writing event attributes (attr, below): the engine listens with .on().
 */
import { Dom, eid, extend } from "@svgdotjs/svg.js";
import { defsScopeOf } from "./defsScope";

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
      return /^on/i.test(name) ? this : plainAttr.call(this, name, ...value);
    },
    id(this: any, id?: any) {
      if (id === undefined && this.node && !this.node.id) {
        const scope = defsScopeOf(this.node);
        if (scope) this.node.id = eid(this.type).replace(/(\d+)$/, `-${scope}-$1`);
      }
      return plainId.call(this, id);
    },
  });
  proto.__sbScopedIds = true;
}
