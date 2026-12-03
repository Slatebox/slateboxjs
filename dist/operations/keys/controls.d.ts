/**
 * The style-bar controls a note can leave off (keys/node.ts hiddenControls). In a module of their
 * own, with no imports, so the canvas's Invoker reads them without the whole note key table (and
 * the shapes, paint, type and artwork checks it carries) in the canvas's first load.
 */
export declare const NOTE_CONTROLS: Readonly<{
    readonly color: "showColorTab";
    readonly text: "showTextTab";
    readonly shape: "showShapeTab";
    readonly picture: "showImageTab";
    readonly effects: "showEffectTab";
    readonly ask: "showAITab";
}>;
export declare const NOTE_CONTROL_NAMES: Array<keyof typeof NOTE_CONTROLS>;
