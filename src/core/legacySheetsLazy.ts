/**
 * legacySheetsLazy.ts: the canvas entry's stand-in for legacySheets.ts (vite.canvas.config.ts swaps it in for legacySvg's
 * import). The code arrives with the first icon that has a <style> sheet, and the icon is drawn then.
 */
let part: typeof import("./legacySheets") | undefined;

export const sheetWriter = (again: () => void) => {
  if (!part) import("./legacySheets").then((m) => ((part = m), again()), () => {});
  return part?.sheetWriter();
};
