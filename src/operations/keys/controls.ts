/**
 * The style-bar controls a note can leave off (keys/node.ts hiddenControls). In a module of their
 * own, with no imports, so the canvas's Invoker reads them without the whole note key table (and
 * the shapes, paint, type and artwork checks it carries) in the canvas's first load.
 */
export const NOTE_CONTROLS = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab",
} as const);
export const NOTE_CONTROL_NAMES = Object.keys(NOTE_CONTROLS) as Array<keyof typeof NOTE_CONTROLS>;
