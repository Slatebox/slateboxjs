/**
 * infographicBasics.ts: the infographic constants the canvas reads as it draws any note or export (fontWeight steps,
 * the type limits, the export modes and the design-tools size). infographic.ts re-exports them; they live here so the
 * canvas entry's first load holds these few values and not the whole infographic contract
 * (tests/unit/canvas-first-load.test.ts).
 */
/** fontWeight: 100 to 900 in steps of 100. Stored legacy "normal" reads as 400 and "bold" as 700. */
export declare const FONT_WEIGHTS: readonly [100, 200, 300, 400, 500, 600, 700, 800, 900];
export type FontWeight = (typeof FONT_WEIGHTS)[number];
export declare const TYPE_LIMITS: Readonly<{
    /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
    letterSpacingMin: -0.1;
    letterSpacingMax: 1;
    /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
    lineHeightMin: 0.8;
    lineHeightMax: 3;
}>;
/** The export modes (canvas, portable, designTools: infographic.ts says what each draws). */
export declare const EXPORT_MODES: readonly ["canvas", "portable", "designTools"];
export type ExportMode = (typeof EXPORT_MODES)[number];
export declare const DESIGN_TOOLS_MAX_BYTES: number;
