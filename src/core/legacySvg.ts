/**
 * legacySvg.ts: whether a legacy shape's svgContent (icons and shapes from before artwork notes) may be drawn as it
 * is. Every note with svgContent asks, so this stays in the canvas's first load; the artwork code (Artwork.ts) does not.
 */

// Markup that could run (a script, an event attribute, foreignObject, animation, an entity or a javascript: address) is not drawn.
// An attribute's name may follow a slash or the last value's quote as well as white space, and an entity may be named
// (&colon;): the canvas reads this markup with the HTML reader, which takes them all.
const LEGACY_UNSAFE = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|object|embed|handler|set|animate\w*|feImage)\b|[\s/"'\0]on[a-z]+\s*=|javascript\s*:|&(?!(?:amp|lt|gt|quot|apos|nbsp);)|<!ENTITY|<!DOCTYPE/i;
// Every tag is one a shape is drawn with: <title> and <desc> may hold HTML, so a <base> or <link> in one would act on the page.
// A name with a prefix (an editor's own notes: sodipodi:namedview, rdf:RDF) is no element of the page's.
const LEGACY_TAGS = new Set(
  ("svg g defs title desc metadata symbol use switch a style path rect circle ellipse line polyline polygon text tspan textpath image "
    + "lineargradient radialgradient stop pattern clippath mask marker filter feblend fecolormatrix fecomponenttransfer fecomposite "
    + "feconvolvematrix fediffuselighting fedisplacementmap fedistantlight fedropshadow feflood fefunca fefuncb fefuncg fefuncr "
    + "fegaussianblur femerge femergenode femorphology feoffset fepointlight fespecularlighting fespotlight fetile feturbulence").split(" "));
const TAG = /<\/?([a-z][^\s/>]*)/gi;

/** Whether a legacy shape's markup holds nothing that could run (it is drawn as it is; an unsafe one is not drawn). */
export function legacySvgDrawable(svg: string): boolean {
  if (typeof svg !== "string" || LEGACY_UNSAFE.test(svg)) return false;
  for (const [, name] of svg.matchAll(TAG)) if (!name.includes(":") && !LEGACY_TAGS.has(name.toLowerCase())) return false;
  return true;
}
