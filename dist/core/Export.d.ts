/**
 * Export.ts - SVG and PNG export functionality
 *
 * Provides methods to export the slate canvas as SVG or PNG.
 */
import { type EmbeddedFont, type ExportA11y, type ExportMode, type ExportReport, type UsedFont } from "../operations/infographic";
import { loadExportModes } from "./slateParts";
/**
 * The portable and designTools modes (and a11y) live in exportModes.ts. The main entry has them
 * from the start; the canvas entry fetches them with this (exportSVGFile and exportPNG do it first).
 */
export { loadExportModes };
export interface ExportOptions {
    /** Exclude the background from export */
    noBackground?: boolean;
    /** Export only the background (no nodes) */
    backgroundOnly?: boolean;
    /** Specific nodes to include (if undefined, all nodes) */
    nodes?: any[];
    /** For PNG: return as base64 string */
    base64?: boolean;
    /** For PNG: return as binary Blob */
    asBinary?: boolean;
    /** For PNG: include alpha transparency */
    alpha?: boolean;
    /** Use data image URLs for embedded images */
    useDataImageUrls?: boolean;
    /** Scale factor for PNG export */
    scale?: number;
    /**
     * The exact box to export, in canvas units (a grid sheet's page): the picture's viewBox is this box, with no
     * padding, instead of the box around the content.
     */
    frame?: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    /** The SVG's printed size, such as `{ width: '8.5in', height: '11in' }`: its width and height attributes. Left out, the frame's size in px. */
    size?: {
        width: string;
        height: string;
    };
    /**
     * canvas (the default): the picture as drawn today. portable: fonts embedded, real filters,
     * a11y, editor cruft gone. designTools: no CSS, filters flattened, markers as paths (Canva,
     * Illustrator). See docs/infographics-engine-contract.md section 5.
     */
    mode?: ExportMode;
    /** woff2 faces the host subset (from fontsUsed), written as @font-face (portable only). */
    embedFonts?: EmbeddedFont[];
    /** role="img", aria-labelledby, <title>, <desc> and lang on the picture. */
    a11y?: ExportA11y;
    /** Keep data-sb-role, -section, -slot and -accent (portable and designTools; default true). */
    keepRoles?: boolean;
}
/**
 * Export the slate canvas as SVG string.
 */
export declare function exportSVG(slate: any, opts?: ExportOptions, callback?: (svg: string) => void): string;
/**
 * The font faces an export draws (after text transforms), each with every character it needs: what
 * the host subsets into the woff2 faces it passes back as embedFonts.
 */
export declare function fontsUsed(slate: any, opts?: ExportOptions): UsedFont[];
/** exportSVG in a mode, with the file's size and the mode's warnings (synchronous; pictures stay linked). */
export declare function exportSVGReport(slate: any, opts?: ExportOptions): ExportReport;
/**
 * exportSVGReport, with every picture written into the file when inlineImages is set (a picture
 * that cannot be read stays linked, and the warning says so).
 */
export declare function exportSVGFile(slate: any, opts?: ExportOptions & {
    inlineImages?: boolean;
}): Promise<ExportReport>;
/**
 * A picture drawn from an SVG held in an <img> loads nothing from outside it, so
 * every note's picture (a photo, a video note's poster) is written into the SVG
 * as a data address first. A picture that cannot be read (another site that does
 * not allow it, too large, too slow) is left as it was: the note is still drawn,
 * without that picture.
 */
/** True when the SVG draws a picture from an address (not already a data address). */
export declare function hasOutsidePictures(svgString: string): boolean;
export declare function inlinePictures(svgString: string, fetcher?: typeof fetch | undefined): Promise<string>;
/**
 * Export the slate canvas as PNG.
 *
 * @returns Promise that resolves with base64 string or Blob
 */
export declare function exportPNG(slate: any, opts?: ExportOptions, callback?: (result: string | Blob) => void): Promise<string | Blob>;
