/** The styles of one layer of the background. */
export type Layer = Record<string, string>;
/** A picture as an address that holds it. */
export declare function dataUrl(image: HTMLImageElement): string;
/** `drawn` over its background. `view`: the size the background's styles were made for. */
export declare function still(drawn: HTMLCanvasElement, color: string, layers: Layer[], view: {
    width: number;
    height: number;
}): Promise<Blob>;
