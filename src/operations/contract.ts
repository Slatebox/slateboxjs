/**
 * The canvas operation contract: the operation kinds, the fields each accepts,
 * the limits, and the lists (shapes, fonts, animations) values are checked
 * against. The key tables live in ./keys, one file per key group.
 */
import { getShapeNames } from "../core/ShapeRegistry";
import { getAvailableAnimations } from "../core/Animations";
import { EFFECTS } from "./keys/node";
import type { Lists } from "./keys/values";
import type { NodeSelector } from "./keys/selector";
import type { Background } from "./keys/slate";

export const SLATE_OPERATION_KINDS = [
  "add_nodes",
  "update_nodes",
  "delete_nodes",
  "duplicate_nodes",
  "connect_nodes",
  "disconnect_nodes",
  "update_connections",
  "arrange_nodes",
  "update_slate",
  "tidy_ink",
] as const;

export type SlateOperationKind = (typeof SLATE_OPERATION_KINDS)[number];

/** Fields each kind accepts. Anything else in an operation is refused. */
export const OPERATION_FIELDS: Record<SlateOperationKind, readonly string[]> = {
  add_nodes: ["kind", "count", "shape", "preset", "text", "ids", "x", "y", "width", "height", "placement", "style", "media", "photo", "ink"],
  update_nodes: ["kind", "target", "changes"],
  delete_nodes: ["kind", "target"],
  duplicate_nodes: ["kind", "target", "offset", "ids"],
  connect_nodes: ["kind", "from", "to", "ids", "style"],
  disconnect_nodes: ["kind", "from", "to", "connectionIds"],
  update_connections: ["kind", "from", "to", "connectionIds", "changes"],
  arrange_nodes: ["kind", "target", "layout", "gap"],
  update_slate: ["kind", "changes"],
  tidy_ink: ["kind", "target", "ids"],
};

export const PLACEMENT_DIRECTIONS = ["left", "right", "above", "below", "center"] as const;
export const ARRANGEMENTS = ["row", "column", "grid"] as const;
export const ALIGN_LAYOUTS = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"] as const;
export const DISTRIBUTE_LAYOUTS = ["distribute-horizontal", "distribute-vertical"] as const;
/**
 * arrange_nodes layouts. align-* and distribute-* are the canvas's Align and
 * Distribute (by each note's rotated outline); tidy moves notes apart until
 * none overlaps another (the canvas's Optimize Layout); tree lays connected
 * notes out in layers under their root.
 */
export const LAYOUTS = ["row", "column", "grid", "circle", ...ALIGN_LAYOUTS, ...DISTRIBUTE_LAYOUTS, "tidy", "tree"] as const;
export const PRESETS = ["text", "sticky"] as const;
/** The canvas's connected-note gap (Node.createConnectedNode) and Ctrl+D offset (Keyboard). */
export const CONNECTED_NOTE_GAP = 75;
export const DUPLICATE_OFFSET = Object.freeze({ x: 20, y: 20 });

export interface Limits {
  operationsPerPlan: number;
  notesPerAdd: number;
  notesPerSlate: number;
  /** Pairs of notes one connect_nodes may join (20 notes to 20 notes). */
  connectorsPerOperation: number;
  connectorsPerSlate: number;
}

export const LIMITS: Readonly<Limits> = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1000,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5000,
});

/** A new note id: letters, digits, _ and -, up to 64 characters, not the free-end prefix. */
export const NOTE_ID_PATTERN = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/;
export const CONNECTOR_ID_MAX_LENGTH = 200;

/** The fonts the Slatebox app offers (its picker list plus the default, Manrope). */
export const DEFAULT_FONTS: readonly string[] = Object.freeze([
  "Manrope", "Arial", "Times New Roman", "Georgia", "Courier Prime", "Indie Flower", "Abril Fatface",
  "Bangers", "Caveat", "EB Garamond", "Fredoka One", "Graduate", "Gravitas One", "IBM Plex Mono",
  "IBM Plex Sans", "IBM Plex Serif", "Lemon", "Lora", "Nixie One", "Noto Sans", "Open Sans", "Poppins",
  "PT Sans", "PT Sans Narrow", "PT Serif", "Permanent Marker", "Rammetto One", "Roboto",
  "Roboto Condensed", "Roboto Mono", "Roboto Slab", "Rubik", "Titan One", "Urbanist",
  // The presentation styles' faces (a slate that wears a style draws its notes in them).
  "Anton", "Space Grotesk", "Fraunces", "Inter",
]);

/** What an instance may change about the contract: its own fonts, shapes and limits, and the smallest note a plan may make. */
export interface ContractOptions {
  fonts?: readonly string[];
  shapes?: readonly string[];
  limits?: Partial<Limits>;
  /**
   * The least width and height a plan may give a note, 2 unless said (a peg or a hole of a part). A saved plan applied
   * again (replay) is taken with the sizes it has.
   */
  noteMin?: number;
}

export function contractLists(options: ContractOptions = {}): Lists {
  return {
    shapes: [...(options.shapes ?? getShapeNames())],
    fonts: [...(options.fonts ?? DEFAULT_FONTS)],
    animations: Object.keys(getAvailableAnimations()),
    effects: [...EFFECTS],
    noteMin: options.noteMin ?? 2,
  };
}

export function contractLimits(options: ContractOptions = {}): Limits {
  return { ...LIMITS, ...(options.limits || {}) };
}

/** A custom shape value: one path (compound sub-paths allowed), checked by slateboxjs/shapes. */
export interface CustomShapeValue {
  name: string;
  d: string;
  fillRule?: "nonzero" | "evenodd";
  ref?: { id: string; name?: string };
}

export interface SlateOperation {
  kind: SlateOperationKind;
  count?: number;
  shape?: string | CustomShapeValue;
  preset?: (typeof PRESETS)[number];
  text?: string;
  ids?: string[];
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  gap?: number;
  placement?: {
    relativeTo?: string;
    direction?: (typeof PLACEMENT_DIRECTIONS)[number];
    arrangement?: (typeof ARRANGEMENTS)[number];
    gap?: number;
    /** Copy relativeTo's look and join it to each new note, as the canvas's connection handles do. */
    connect?: boolean;
  };
  offset?: { x: number; y: number };
  style?: Record<string, any>;
  /** add_nodes: a media note, a video from an approved host (operations/media.ts readMediaValue). */
  media?: { url: string; title?: string; author?: string; start?: number; poster?: string; posterWidth?: number; posterHeight?: number };
  /** add_nodes: a photo note, a picture the host stored (operations/photo.ts readPhotoValue). */
  photo?: { url: string; width: number; height: number; alt?: string };
  /** add_nodes: a pen or highlighter stroke (operations/ink.ts readInkValue). */
  ink?: { points: number[][]; tool?: "pen" | "highlighter"; color?: string; size?: number };
  target?: NodeSelector;
  from?: NodeSelector;
  to?: NodeSelector & { point?: { x: number; y: number } };
  connectionIds?: string[];
  layout?: (typeof LAYOUTS)[number];
  changes?: Record<string, any> & { background?: Background };
}

export interface SlateOperationPlan {
  message: string;
  operations: SlateOperation[];
}

export interface SlateOperationValidation {
  valid: boolean;
  errors: string[];
}

export interface OperationReport {
  operation: number;
  kind: SlateOperationKind;
  /** Ids of the notes (or connectors) the operation's selectors matched. */
  matched: string[];
  /** Ids it actually changed, created or removed. */
  changed: string[];
}

export interface SlateOperationReport {
  created: string[];
  updated: string[];
  deleted: string[];
  connected: string[];
  disconnected: string[];
  connectionsUpdated: string[];
  operations: OperationReport[];
  /** Notes left alone because they are locked (a connect skips a locked starting note). */
  skipped: Array<{ operation: number; id: string; reason: "locked" }>;
  warnings: string[];
  /** True when the plan changes nothing on the slate. */
  unchanged: boolean;
}

/** A refusal with the HTTP status and code a server answers with. */
export class OperationPlanError extends Error {
  status: number;
  code: string;
  details?: Record<string, any>;
  constructor(code: string, status: number, message: string, details?: Record<string, any>) {
    super(message);
    this.name = "OperationPlanError";
    this.code = code;
    this.status = status;
    if (details) this.details = details;
  }
}
