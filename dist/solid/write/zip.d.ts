export interface ZipOptions {
    /** Kept as they are, each file's bytes starting at a multiple of 64: what USDZ asks. */
    aligned?: boolean;
    /** ISO time. Absent: a fixed one. */
    savedAt?: string;
}
/** The files as a zip, in this order; the same files give the same bytes on any day, in any time zone. */
export declare function zip(files: Array<[name: string, bytes: Uint8Array]>, { aligned, savedAt }?: ZipOptions): Uint8Array;
