/**
 * summarizeSlate: the compact read a model works from, for a stored slate or
 * a live one. It is readSlate's note and connector reader cut to the keys a
 * prompt needs: ids and geometry for every note (first 150), every connector
 * (first 250). A locked or rotated note says so; a connector whose far end is
 * not on a note reads as a point; a freehand stroke says it is ink. Comment markers are left out, as in readSlate.
 */
import { isCommentMarker, readConnector, readNote } from "./read";
import { allConnectors, toStoredSlate } from "./stored";
import { isInkNote } from "./ink";
import { CONNECTOR_STYLE_KEYS } from "./keys/connector";
import { readSpace3d } from "./keys/solid";

export interface SlateSummary {
  name: string;
  description: string;
  nodeCount: number;
  nodes: Array<{
    id: string;
    text: string;
    shape: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotationAngle?: number;
    locked?: true;
    /** The template category the note names. */
    templateCategory?: string;
    /** The style-bar controls the note leaves off, when any. */
    hiddenControls?: string[];
    /** What it is in 3D, the fields that are set. */
    solid?: Record<string, any>;
    /** A freehand stroke: drawn with the pen or the highlighter (readSlate gives its points). */
    ink?: "pen" | "highlighter";
  }>;
  connections: Array<Record<string, any>>;
  /** The slate's real size and 3D, when it has them. */
  space3d?: Record<string, any>;
}

// Keys most notes leave at their default: a note says only the ones it has set.
const WHEN_SET = ["rotationAngle", "locked", "templateCategory", "hiddenControls", "solid", "page", "design"];
const SUMMARY_KEYS = ["text", "shape", "x", "y", "width", "height", ...WHEN_SET];
// A line's style keys but its label, dash and label place and size: lineColor to lineCurviness, showParentArrow, showChildArrow.
// Pure, so this module stays out of the chunks it does not belong in.
const CONNECTOR_SUMMARY_KEYS = /* @__PURE__ */ CONNECTOR_STYLE_KEYS.filter((key) => !/^label|Dash/.test(key));

export function summarizeSlate(input: any): SlateSummary {
  const slate = toStoredSlate(input);
  const space3d = readSpace3d(slate.options);
  const drawn = slate.nodes.filter((node) => !isCommentMarker(node));
  const markers = new Set(slate.nodes.filter(isCommentMarker).map((node) => node.options.id));
  const nodes = drawn.slice(0, 150).map((node) => {
    const read = readNote(node, SUMMARY_KEYS);
    return {
      id: read.id,
      text: `${read.text ?? ""}`.replace(/\s+/g, " ").trim().slice(0, 240),
      shape: read.shape,
      x: read.x,
      y: read.y,
      width: Number(read.width ?? 120),
      height: Number(read.height ?? 80),
      ...Object.fromEntries(WHEN_SET.filter((key) => read[key] && read[key].length !== 0).map((key) => [key, read[key]])),
      ...(isInkNote(node.options) && { ink: node.options.ink.tool as "pen" | "highlighter" }),
    };
  });
  const connections = allConnectors(slate)
    .map(({ association }) => association)
    .filter((line) => !markers.has(line.parentId) && !markers.has(line.childId))
    .slice(0, 250)
    .map((line) => {
      const read = readConnector(line);
      return {
        id: read.id,
        from: read.from,
        to: read.to,
        // The point of a far end on no note, and whether each end follows its note, is pinned to a spot on its edge, or is free.
        ...Object.fromEntries(["toPoint", "fromEnd", "toEnd"].filter((key) => key in read).map((key) => [key, read[key]])),
        label: read.label || "",
        // A key the connector does not store reads as undefined, as it always has in the summary.
        ...Object.fromEntries(CONNECTOR_SUMMARY_KEYS.map((key) => [key, read[key] ?? undefined])),
      };
    });
  return {
    name: slate.options.name || "",
    description: slate.options.description || "",
    nodeCount: drawn.length,
    nodes,
    connections,
    ...(space3d && { space3d }),
  };
}
