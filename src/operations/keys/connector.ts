/**
 * Connector keys: what an operation may set on a connector and how it is
 * stored on the parent note's association (Relationship.Association).
 */
import type { ValueSpec } from "./values";

export interface ConnectorKey {
  spec: ValueSpec;
  /** What the key is for (operations/words.ts). */
  description?: string;
  /** Stored association field; defaults to the key itself. */
  field?: string;
}

export const LINE_TYPES = ["bezier", "orthogonal", "straight", "linear", "curved"] as const;
export const LINE_CURVE_TYPES = ["cubic", "quadratic"] as const;
/** The dashes the canvas draws (Connector.lineDashArray); a line without one is solid. */
export const LINE_DASHES = ["solid", "dashed", "dotted"] as const;
/** How an end on a note behaves (see core/LineEnds.ts). */
export const END_MODES = ["follow", "pinned"] as const;
/** One end: follow, pinned where it is, or pinned to the middle of a side. */
export const END_CHOICES = ["follow", "pinned", "top", "right", "bottom", "left"] as const;

export const CONNECTOR_KEYS: Record<string, ConnectorKey> = {
  label: { spec: { type: "string", maxLength: 500 } },
  lineColor: { spec: { type: "color" } },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 } },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 } },
  lineType: { spec: { type: "enum", values: LINE_TYPES } },
  lineCurveType: { spec: { type: "enum", values: LINE_CURVE_TYPES } },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 } },
  lineDash: { spec: { type: "enum", values: LINE_DASHES } },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
  },
  labelFontSize: { spec: { type: "number", min: 8, max: 72 } },
  showParentArrow: { spec: { type: "boolean" } },
  showChildArrow: { spec: { type: "boolean" } },
  ends: {
    spec: { type: "enum", values: END_MODES },
  },
  fromEnd: {
    spec: { type: "enum", values: END_CHOICES },
  },
  toEnd: {
    spec: { type: "enum", values: END_CHOICES },
  },
  toNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
  },
  fromNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
  },
  toPoint: {
    spec: { type: "point" },
    field: "targetPoint",
  },
  fromPoint: {
    spec: { type: "point" },
  },
};

/** Keys that move or pin a connector's ends rather than restyle it (update_connections only). */
export const CONNECTOR_END_KEYS = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"] as const;

/**
 * Keys a line may be without: the canvas then draws its default (the label at the middle, 13 px). An undo of the edit
 * that first set one puts the line back without it: update_connections takes null for these keys from an undo
 * (ValidateOptions.unset) and from a replay of a plan the server carried out, never from a plan an agent sends (the
 * published contract keeps them numbers).
 */
export const CONNECTOR_UNSET_KEYS = ["labelPosition", "labelFontSize"] as const;

/** Keys connect_nodes accepts in style (a new connector's ends are set by `from` and `to`). */
export const CONNECTOR_STYLE_KEYS = Object.keys(CONNECTOR_KEYS).filter((key) => !(CONNECTOR_END_KEYS as readonly string[]).includes(key));

/** Defaults written on a new connector, matching what the app has always stored. */
export const NEW_CONNECTOR = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" } as const;

export const FREE_END_PREFIX = "__free_";
