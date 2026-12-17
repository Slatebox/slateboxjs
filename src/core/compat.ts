/**
 * compat.ts - Property name adapter layer for v1 ↔ v2 compatibility
 *
 * Maps v1 property names to v2 and vice versa so that existing v1 JSON
 * data can be loaded into v2 and v2 can export in v1-compatible format.
 */

import type { NodeOptions } from "./Node";
import type { SlateOptions } from "./Slate";

// Where a note sits (x/y before xPos/yPos), for every reader that is not the canvas.
export { notePos } from "./notePos";

// ─── Node property mappings ──────────────────────────────────────────

/** Convert v1 node JSON properties to v2 NodeOptions */
export function v1NodeToV2(v1: Record<string, any>): Partial<NodeOptions> {
  const v2: Record<string, any> = { ...v1 };

  // Aliases (position, color, shape, SVG string): each v1 name moves to its v2 name unless that is already set;
  // a v1 shapeHint is mapped to the v2 shape it names.
  for (const [old, now] of Object.entries({ xPos: "x", yPos: "y", foregroundColor: "fontColor", shapeHint: "shape", svgString: "svgContent" })) {
    if (v1[old] !== undefined && v2[now] === undefined) {
      v2[now] = now === "shape" ? mapShapeHintToShape(v1[old]) : v1[old];
      delete v2[old];
    }
  }

  // Boolean flag: v1 uses blnStraight in associations
  if (v1.blnStraight !== undefined) {
    v2.isStraightLine = v1.blnStraight;
    delete v2.blnStraight;
  }

  normalizeLegacyTextOffset(v2);

  return v2 as Partial<NodeOptions>;
}

/**
 * True for a textOffset written by Slatebox v1. v1 stored the measured centre
 * of the shape's bounding box relative to the node's top-left corner, together
 * with that box's size: `{x: 0, y: height / 2, width, height}`. v3 never writes
 * `width` or `height` into textOffset, so their presence marks the v1 shape.
 */
export function isLegacyTextOffset(textOffset: unknown): boolean {
  if (!textOffset || typeof textOffset !== "object") return false;
  const t = textOffset as Record<string, unknown>;
  return t.width !== undefined || t.height !== undefined;
}

/**
 * Replace a v1 textOffset with the centred v3 offset `{x: 0, y: 0}`.
 *
 * v3 reads textOffset as a nudge away from the shape's centre. Reading the v1
 * measurement that way added half the shape's height again and put every
 * legacy label on (or below) the bottom edge. v1 recomputed the value on every
 * text edit, resize, rotate and shape change and had no control for moving
 * text by hand, so it never carries intent: a v1 label is always centred.
 */
export function normalizeLegacyTextOffset<T extends { textOffset?: unknown }>(opts: T): T {
  if (opts && isLegacyTextOffset(opts.textOffset)) {
    (opts as any).textOffset = { x: 0, y: 0 };
  }
  return opts;
}

/** Convert v2 NodeOptions to v1 node JSON format */
export function v2NodeToV1(v2: Partial<NodeOptions>): Record<string, any> {
  const v1: Record<string, any> = { ...v2 };

  // Position aliases
  v1.xPos = v2.x;
  v1.yPos = v2.y;

  // Color aliases
  v1.foregroundColor = v2.fontColor;

  // Shape mapping: v2 shape → v1 shapeHint
  if (v2.shape) {
    v1.shapeHint = v2.shape;
  }

  // SVG string alias
  if (v2.svgContent) {
    v1.svgString = v2.svgContent;
  }

  return v1;
}

// ─── Slate property mappings ─────────────────────────────────────────

/** Convert v1 slate JSON options to v2 SlateOptions */
export function v1SlateToV2(v1: Record<string, any>): Partial<SlateOptions> {
  const v2: Record<string, any> = { ...v1 };

  // v1 uses "container" as string selector, v2 uses element parameter
  // Just preserve it as-is for downstream handling

  // v1's flat `showbirdsEye` / `sizeOfbirdsEye` flags drive v2's structured
  // birdsEye options (explicit v2 birdsEye settings win)
  if (v1.showbirdsEye !== undefined) {
    v2.birdsEye = {
      enabled: !!v1.showbirdsEye,
      // Top-right by default so it doesn't collide with the host's bottom
      // chat/huddle panel (slatebox docks those bottom-right).
      position: "top-right",
      ...(v1.sizeOfbirdsEye
        ? { width: v1.sizeOfbirdsEye, height: v1.sizeOfbirdsEye }
        : {}),
      ...(v1.birdsEye || {}),
    };
  }

  return v2 as Partial<SlateOptions>;
}

/** Convert v2 SlateOptions to v1 slate JSON format */
export function v2SlateToV1(v2: Partial<SlateOptions>): Record<string, any> {
  const v1: Record<string, any> = { ...v2 };
  return v1;
}

// ─── Association property mappings ───────────────────────────────────

export interface V1Association {
  childId: string;
  parentId: string;
  isStraightLine?: boolean;
  blnStraight?: boolean;
  lineColor?: string;
  lineEffect?: string;
  lineDash?: "solid" | "dashed" | "dotted";
  labelPosition?: number;
  labelFontSize?: number;
  lineOpacity?: number;
  lineType?: string;
  lineCurviness?: number;
  lineCurveType?: string;
  lineWidth?: number;
  showParentArrow?: boolean;
  showChildArrow?: boolean;
}

export interface V2Association {
  id?: string;
  childId: string;
  parentId: string;
  isStraightLine: boolean;
  lineColor: string;
  lineEffect: string;
  lineDash: "solid" | "dashed" | "dotted";
  lineOpacity: number;
  lineType: string;
  lineCurveType: "cubic" | "quadratic";
  lineCurviness: number;
  lineWidth: number;
  showParentArrow: boolean;
  showChildArrow: boolean;
  // Free-floating endpoints (L1b)
  sourcePoint?: { x: number; y: number } | null;
  targetPoint?: { x: number; y: number } | null;
  sourceAnchor?: { x: number; y: number } | null;
  targetAnchor?: { x: number; y: number } | null;
  label?: string;
  /** Where the label sits along the line (0.05-0.95); the middle when unset. */
  labelPosition?: number;
  /** The label's size in px (8-72); 13 when unset. */
  labelFontSize?: number;
}

/** Convert v1 association to v2 format */
export function v1AssociationToV2(v1: Record<string, any>): V2Association {
  return {
    id: v1.id || `${v1.parentId}->${v1.childId}`,
    childId: v1.childId,
    parentId: v1.parentId,
    isStraightLine: v1.isStraightLine ?? v1.blnStraight ?? false,
    lineColor: v1.lineColor || "#666666",
    lineEffect: v1.lineEffect || "",
    lineDash: v1.lineDash === "dashed" || v1.lineDash === "dotted" ? v1.lineDash : "solid",
    lineOpacity: v1.lineOpacity ?? 1,
    lineType: v1.lineType || "bezier",
    lineCurveType: v1.lineCurveType || "cubic",
    lineCurviness: v1.lineCurviness ?? 0.1,
    lineWidth: v1.lineWidth ?? 3,
    showParentArrow: v1.showParentArrow ?? false,
    showChildArrow: v1.showChildArrow ?? true,
    sourcePoint: v1.sourcePoint ?? null,
    targetPoint: v1.targetPoint ?? null,
    sourceAnchor: v1.sourceAnchor ?? null,
    targetAnchor: v1.targetAnchor ?? null,
    label: v1.label ?? "",
    ...(typeof v1.labelPosition === "number" && { labelPosition: v1.labelPosition }),
    ...(typeof v1.labelFontSize === "number" && { labelFontSize: v1.labelFontSize }),
  };
}

/** Convert v2 association to v1 format */
export function v2AssociationToV1(v2: V2Association): Record<string, any> {
  return {
    // Persist the association id so parallel edges (`A->B~2`) survive a save/reload
    // round-trip instead of collapsing back onto the canonical `A->B` and deduping.
    id: v2.id,
    childId: v2.childId,
    parentId: v2.parentId,
    isStraightLine: v2.isStraightLine,
    lineColor: v2.lineColor,
    lineEffect: v2.lineEffect,
    lineDash: v2.lineDash ?? "solid",
    lineOpacity: v2.lineOpacity,
    lineType: v2.lineType,
    lineCurveType: v2.lineCurveType,
    lineCurviness: v2.lineCurviness,
    lineWidth: v2.lineWidth,
    showParentArrow: v2.showParentArrow,
    showChildArrow: v2.showChildArrow,
    sourcePoint: v2.sourcePoint ?? null,
    targetPoint: v2.targetPoint ?? null,
    sourceAnchor: v2.sourceAnchor ?? null,
    targetAnchor: v2.targetAnchor ?? null,
    label: v2.label ?? "",
    ...(typeof v2.labelPosition === "number" && { labelPosition: v2.labelPosition }),
    ...(typeof v2.labelFontSize === "number" && { labelFontSize: v2.labelFontSize }),
  };
}

// ─── Shape hint mapping ──────────────────────────────────────────────

/** Map v1 shapeHint string to v2 shape name */
function mapShapeHintToShape(shapeHint: string): string {
  const map: Record<string, string> = {
    rect: "rectangle",
    rectangle: "rectangle",
    roundedrectangle: "roundedrectangle",
    ellipse: "ellipse",
    circle: "circle",
    star: "star",
    trapezium: "trapezium",
    triangle: "triangle",
    pentagon: "pentagon",
    parallelogram: "parallelogram",
    octagon: "octagon",
    hexagon: "hexagon",
    rarrow: "rarrow",
    larrow: "larrow",
  };

  return map[shapeHint.toLowerCase()] || shapeHint;
}

// ─── Bulk conversion helpers ─────────────────────────────────────────

/** Convert an entire v1 slate JSON to v2-compatible format */
export function convertV1JsonToV2(v1Json: any): any {
  const v2: any = {
    options: v1SlateToV2(v1Json.options || {}),
    nodes: [],
    shareId: v1Json.shareId || "",
  };

  if (Array.isArray(v1Json.nodes)) {
    v2.nodes = v1Json.nodes.map((v1Node: any) => {
      const nodeOptions = v1NodeToV2(v1Node.options || {});
      const relationships: any = { associations: [] };

      if (v1Node.relationships?.associations) {
        relationships.associations = v1Node.relationships.associations.map(
          (a: any) => v1AssociationToV2(a)
        );
      }

      return {
        options: nodeOptions,
        relationships,
      };
    });
  }

  return v2;
}

/** Convert v2 slate data to v1 JSON format */
export function convertV2JsonToV1(v2Json: any): any {
  const v1: any = {
    options: v2SlateToV1(v2Json.options || {}),
    nodes: [],
    shareId: v2Json.shareId || "",
  };

  if (Array.isArray(v2Json.nodes)) {
    v1.nodes = v2Json.nodes.map((v2Node: any) => {
      const nodeOptions = v2NodeToV1(v2Node.options || {});
      const relationships: any = { associations: [] };

      if (v2Node.relationships?.associations) {
        relationships.associations = v2Node.relationships.associations.map(
          (a: any) => v2AssociationToV1(a)
        );
      }

      return {
        options: nodeOptions,
        relationships,
      };
    });
  }

  return v1;
}
