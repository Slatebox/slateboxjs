import type { SolidFormat } from "../types";

export interface SolidFormatInfo {
  /** The words people choose it by. */
  label: string;
  mimeType: string;
  extension: string;
  /** false: with no real size, 1 slate unit counts as 1 mm and the page says so. */
  needsScale: boolean;
}

/** The eight file types, in the order people are offered them. */
export const SOLID_FORMATS: Readonly<Record<SolidFormat, SolidFormatInfo>> = Object.freeze({
  step: { label: "CAD solid (STEP)", mimeType: "model/step", extension: "step", needsScale: true },
  dxf: { label: "Cut a flat part (DXF)", mimeType: "image/vnd.dxf", extension: "dxf", needsScale: true },
  svg: { label: "True-size drawing (SVG)", mimeType: "image/svg+xml", extension: "svg", needsScale: true },
  "3mf": { label: "Color 3D print (3MF)", mimeType: "model/3mf", extension: "3mf", needsScale: true },
  stl: { label: "3D print, one color (STL)", mimeType: "model/stl", extension: "stl", needsScale: true },
  glb: { label: "Web or game (GLB)", mimeType: "model/gltf-binary", extension: "glb", needsScale: false },
  obj: { label: "Older 3D tools (OBJ)", mimeType: "application/zip", extension: "zip", needsScale: false },
  usdz: { label: "iPhone and Mac (USDZ)", mimeType: "model/vnd.usdz+zip", extension: "usdz", needsScale: false },
});
