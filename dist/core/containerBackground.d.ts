/**
 * The CSS a slate's containerStyle paints on its container: a color, a gradient (two or more
 * stops, linear at an angle or radial) or a picture (cover, contain or tiled, with the color laid
 * over it by `backgroundDim` so notes on it stay readable). One answer for the canvas
 * (Slate.applyContainerStyle) and any host that paints the same background around it.
 */
export interface ContainerBackground {
    image: string;
    size: string;
    repeat: string;
    position: string;
}
/** A CSS url() for any stored address: quoted, with the characters that could end it escaped. */
export declare function cssUrl(url: string): string;
/** The side of one grain tile, in CSS px. */
export declare const GRAIN_TILE = 240;
/**
 * Paper grain as a CSS layer: one tile of feTurbulence fractal noise (grey, stitched so tiles
 * meet without a seam) at the grain's opacity, repeated. No blend mode. Only numbers go into it.
 */
export declare function grainLayer(grain: unknown): string;
export declare function containerBackground(cs: Record<string, any> | undefined | null): ContainerBackground;
