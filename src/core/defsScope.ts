/**
 * Each slate's own names for its <defs> (gradients, filters, artwork parts). An id is global to the page, so two
 * slates on one page that both wrote sb-g-<noteId> (two previews of the same template, a gallery of cards) shared one
 * def: url(#sb-g-<noteId>) found the first slate's gradient, and the later slates drew in its colors. Each Slate takes
 * a scope when it is made and writes it on its canvas (data-sb-ids); every def it writes and every url(#...) or
 * href="#..." pointing at one carries it.
 *
 * A canvas without the attribute (a bare svg.js canvas in a test, a host drawing notes on its own <svg>) keeps the
 * plain names it always had.
 */

export const DEFS_SCOPE_ATTR = "data-sb-ids";

/** A new scope: random letters, so slates never meet, even from two copies of the engine on one page. */
export const newDefsScope = () => "s" + Math.random().toString(36).slice(2, 8);

/** The scope of the slate an element is drawn in ("" when it has none). Takes a DOM element or an svg.js one. */
export const defsScopeOf = (el: any): string => (el?.node ?? el)?.closest?.(`[${DEFS_SCOPE_ATTR}]`)?.getAttribute(DEFS_SCOPE_ATTR) ?? "";
