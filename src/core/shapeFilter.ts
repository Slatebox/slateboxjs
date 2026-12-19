/**
 * shapeFilter.ts: where a path shape wears its filter (a shadow, a glow, any effect).
 *
 * A path shape is a nested <svg> whose viewBox stretches its outline to the note. A filter on that <svg> is drawn three
 * ways: Firefox measures the filter's region in viewBox units and draws it in canvas units, so it cut the shape off at
 * its viewBox's size (a shape with a small viewBox was not drawn at all); Safari cut the shadow off at the note's box;
 * Chromium draws the whole shape, with its filter in viewBox units. On a <g> inside the <svg> every browser draws what
 * Chromium does:
 *
 *   <svg viewBox overflow="visible"><g data-sb-filtered filter><path/></g></svg>
 *
 * Without a filter a stretched shape's border is cut at its viewBox, as before. Chromium also cuts it there under the
 * filter of a see-through shape (its path has an opacity under 1), so a shape that is cut has its path in one more <svg>,
 * the same viewBox again, that cuts it then.
 */
const FILTERED = "data-sb-filtered";

/**
 * Make a nested <svg> (an svg.js element) wear its filter inside: its attr("filter") reads and writes the group, made with
 * the first filter, so whatever puts a filter on a note's shape does as it does on any element. `path` is its outline.
 */
export function wearFilterInside(nested: any, path: any): void {
  const own = nested.attr;
  let group: any;
  let cut: any;
  nested.attr = function (name: unknown, value?: unknown) {
    if (name !== "filter") return own.apply(nested, arguments);
    if (value === undefined) return group?.attr("filter");
    if (!group) {
      if (!value) return nested;
      group = nested.group().attr(FILTERED, "");
      if (own.call(nested, "overflow") !== "visible") {
        const viewBox = String(own.call(nested, "viewBox"));
        const [x, y, width, height] = viewBox.split(/[\s,]+/);
        cut = group.nested().attr({ x, y, width, height, viewBox });
      }
      (cut ?? group).add(path);
    }
    group.attr("filter", value);
    if (cut) {
      own.call(nested, "overflow", value ? "visible" : null);
      cut.attr("overflow", value && !(path.opacity() < 1) ? "visible" : null);
    }
    return nested;
  };
}

/**
 * In a copy of the canvas: each such shape with its filter on its own <svg>. A design tools file keeps no filter, and
 * draws a shape's shadow beside the shape.
 */
export function unwrapFiltered(root: Element): void {
  for (const group of Array.from(root.querySelectorAll(`[${FILTERED}]`))) {
    const svg = group.parentElement!;
    const filter = group.getAttribute("filter");
    const path = group.querySelector("path");
    if (path?.parentElement !== group) svg.removeAttribute("overflow");
    if (filter) svg.setAttribute("filter", filter);
    if (path) group.replaceWith(path);
  }
}
