/**
 * Make a nested <svg> (an svg.js element) wear its filter inside: its attr("filter") reads and writes the group, made with
 * the first filter, so whatever puts a filter on a note's shape does as it does on any element. `path` is its outline.
 */
export declare function wearFilterInside(nested: any, path: any): void;
/**
 * In a copy of the canvas: each such shape with its filter on its own <svg>. A design tools file keeps no filter, and
 * draws a shape's shadow beside the shape.
 */
export declare function unwrapFiltered(root: Element): void;
