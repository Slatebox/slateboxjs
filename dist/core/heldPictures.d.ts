/** Settles once every picture asked for so far is drawn (Slate.loadJSON waits for it). */
export declare let picturesShown: Promise<void> | undefined;
/** The reader, or undefined until it is here: then `again` is called. */
export declare const pictureReader: (again: () => void) => typeof import("../operations/svg-pictures") | undefined;
/** The address to show; "" for one that is not shown, or not yet. One elsewhere, or of a plain raster picture, needs no look. */
export declare const shownPicture: (address: string | undefined, again: () => void) => string | undefined;
