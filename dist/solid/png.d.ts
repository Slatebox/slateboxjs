export declare const crc: (bytes: Uint8Array) => number;
/** rgb: three bytes a pixel, row by row from the top. */
export declare function pngOf(rgb: Uint8Array, width: number, height: number): Uint8Array;
