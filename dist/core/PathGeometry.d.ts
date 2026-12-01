type XY = {
    x: number;
    y: number;
};
export declare function pathBBox(path: string): {
    x: number;
    y: number;
    x2: number;
    y2: number;
    width: number;
    height: number;
    cx: number;
    cy: number;
};
export declare function transformPath(path: string, transform: string): string;
/**
 * Points along a path's outline (`perSegment` + 1 per drawn segment, ends included), with how many
 * subpaths it has. For recognising an outline's form, not for drawing.
 */
export declare function outlineSamples(path: string, perSegment?: number): {
    subpaths: number;
    points: XY[];
};
export {};
