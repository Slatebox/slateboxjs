export interface ContainerBackground {
    image: string;
    size: string;
    repeat: string;
    position: string;
}
/** A CSS url() for any stored address: quoted, with the characters that could end it escaped. */
export declare function cssUrl(url: string): string;
export { GRAIN_TILE, grainLayer } from "./backgroundGrain";
export declare function containerBackground(cs: Record<string, any> | undefined | null): ContainerBackground;
/** containerBackground without the paper grain (Slate lays the grain on through Paint.ts's withBackgroundGrain). */
export declare function plainContainerBackground(cs: Record<string, any> | undefined | null): ContainerBackground;
