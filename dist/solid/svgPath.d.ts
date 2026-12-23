/**
 * Stands in for @svgdotjs/svg.js in the builds of slateboxjs/solid (vite.solid.config.ts). core/PathGeometry.ts reads a
 * path with svg.js's PathArray, and importing that one class brings the whole library: 31 KB gzip, more than everything
 * else here may weigh. This reads a path into the same absolute commands in one pass over the text
 * (tests/unit/solid-svg-path.test.ts holds the two together). On a broken path it gives what came before the fault, where
 * svg.js at times throws: a caller takes both as an outline that is not there (four real notes hold "MNaN,NaN"). The
 * transforms PathGeometry also has are not offered.
 */
type Command = [string, ...number[]];
export declare class PathArray extends Array<Command> {
    static get [Symbol.species](): ArrayConstructor;
    constructor(d: string);
}
export declare const Matrix: {
    new (): {};
};
export declare const Point: {
    new (): {};
};
export {};
