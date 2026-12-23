/** Where the camera stands for a shot. Pure: the view's own camera is handed over (KIT in ../view.ts). */
import type { Margins, SolidShot, ViewBox } from "../../types";
import type { Screen, V3 } from "../camera";
import type { Kit } from "../solid-stage";
/**
 * The frame to give a shot so that every point (at its full height) is inside the margins and as large as fits, whatever
 * the angle and the lens. It has the screen's own shape.
 */
export declare function frameFor({ angleOf, axes, FLAT, frameOf, project, unitsPerPixel, ZOOM }: Pick<Kit, "angleOf" | "axes" | "FLAT" | "frameOf" | "project" | "unitsPerPixel" | "ZOOM">, points: V3[], to: Omit<SolidShot, "frame">, screen: Screen, margin: Margins): ViewBox;
