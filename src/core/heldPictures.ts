/**
 * A picture held in its own address is shown once it is known to be no more than a browser draws at once
 * (operations/svg-pictures.ts). The reader comes with the first picture that needs it, so a page without one never
 * fetches it; what asked is drawn again when it is here.
 */
let reader: typeof import("../operations/svg-pictures") | undefined;

/** Settles once every picture asked for so far is drawn (Slate.loadJSON waits for it). */
export let picturesShown: Promise<void> | undefined;

/** The reader, or undefined until it is here: then `again` is called. */
export const pictureReader = (again: () => void) => {
  if (!reader) {
    const before = picturesShown;
    picturesShown = import("../operations/svg-pictures").then((m) => ((reader = m), before)).then(again).catch(() => {});
  }
  return reader;
};

/** The address to show; "" for one that is not shown, or not yet. One elsewhere, or of a plain raster picture, needs no look. */
export const shownPicture = (address: string | undefined, again: () => void) =>
  !/^[^/h]*:/i.test(address!) || /^data:image\/(png|jpe?g|gif|webp)[;,]/i.test(address!) || pictureReader(again)?.pictureDrawsTooMuch(address) === false ? address : "";
