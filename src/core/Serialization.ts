/**
 * Serialization.ts - Full serialize/deserialize for SlateboxJS v3
 *
 * Produces and consumes JSON matching the v1 format:
 * {
 *   "options": { SlateOptions },
 *   "nodes": [
 *     {
 *       "options": { NodeOptions with xPos/yPos },
 *       "relationships": {
 *         "associations": [ Association ]
 *       }
 *     }
 *   ],
 *   "shareId": "string"
 * }
 */

import type { NodeOptions } from "./Node";
import type { SlateOptions } from "./Slate";
import { holdFocus } from "./keepFocus";
import {
  v1NodeToV2,
  v2NodeToV1,
  v1AssociationToV2,
  v2AssociationToV1,
  type V2Association,
} from "./compat";

// ─── JSON type definitions ───────────────────────────────────────────

export interface SlateJSON {
  options: Record<string, any>;
  nodes: NodeJSON[];
  shareId: string;
}

export interface NodeJSON {
  options: Record<string, any>;
  relationships: {
    associations: Record<string, any>[];
  };
}

// ─── Serialization ───────────────────────────────────────────────────

/**
 * Serialize an entire Slate instance to the v1-compatible JSON format.
 *
 * @param slate - The Slate instance to serialize
 * @param nodes - Optional subset of nodes to include (defaults to all)
 * @param asPresentation - If true, includes presentation ordering metadata
 */
export function serialize(
  slate: any,
  nodes?: any[],
  asPresentation?: boolean
): SlateJSON {
  // A governed note that draws host state is not part of the saved document
  // (nor of undo snapshots): its host redraws it from its own model.
  const candidates: any[] = nodes || slate.nodes.allNodes;
  const targetNodes =
    typeof slate.isDerivedNode === "function"
      ? candidates.filter((node: any) => !slate.isDerivedNode(node))
      : candidates;

  const serializedNodes: NodeJSON[] = targetNodes.map((node: any) =>
    serializeNode(node)
  );
  // A note the last load could not make is saved as it was read (deserializeInner).
  if (!nodes) serializedNodes.push(...(slate.unreadNotes ?? []));

  // If asPresentation, add ordering index to each node
  if (asPresentation) {
    serializedNodes.forEach((n, idx) => {
      n.options._presentationIndex = idx;
    });
  }

  return {
    options: serializeSlateOptions(slate.options),
    nodes: serializedNodes,
    shareId: slate.options.shareId || "",
  };
}

/**
 * Deserialize JSON into an existing Slate instance.
 * Clears existing nodes and replaces with deserialized content.
 *
 * @param json - The v1-compatible JSON to load
 * @param slate - The Slate instance to load into
 * @param preserve - If true, don't clear existing nodes (merge mode)
 * @param skipZoom - If true, don't adjust zoom/pan after load
 * @param load - How this piece of a load is taken (DeserializeLoad): a piece of a larger load leaves the paint order to
 *   the caller, and a piece that only draws lines leaves the notes already on the canvas as they are.
 */
export async function deserialize(
  json: SlateJSON | string,
  slate: any,
  preserve: boolean = false,
  skipZoom: boolean = false,
  load: DeserializeLoad = {}
): Promise<void> {
  const data: SlateJSON =
    typeof json === "string" ? JSON.parse(json) : json;

  // Loading is not a user action: suppress onSlateChanged emission for the
  // duration (v1's loadJSON never fired change packages per node)
  // The note being typed into is replaced with all the others: the edit is
  // taken now and opened again on its new copy once the load has finished.
  const keepFocus = preserve ? null : holdFocus(slate);
  const draft = preserve ? null : slate.takeInlineDraft?.() ?? null;
  slate.beginRemoteApply?.();
  let loaded = false;
  try {
    // Packages from the room wait for this load: one applied to a slate that is
    // half loaded is lost with the notes it was meant for.
    const inner = deserializeInner(data, slate, preserve, skipZoom, load);
    await (slate.holdUntilLoaded?.(inner) ?? inner);
    loaded = true;
  } finally {
    slate.endRemoteApply?.();
    // A load that failed after clear() took the notes away still drops them from the
    // selection (clear() leaves that to the replace): a selection holding notes that
    // are gone lets Delete act on them and breaks the next selection drawn.
    if (!loaded && !preserve) {
      try {
        slate.notifyNotesReplaced?.();
      } catch (error) {
        /* the load's own error is the one that matters */
      }
    }
  }
  // Replacing the notes also removed any that a host draws from its own state.
  if (!preserve) slate.notifyNotesReplaced?.();
  if (draft) slate.resumeInlineDraft?.(draft);
  keepFocus?.();
}

/**
 * A piece of a load taken in slices (a still drawn a slice at a time, boards/still.ts). Each whole-slate pass a load
 * ends with is put off to the caller, so loading a slate in k slices costs what one load does, not k passes over the
 * notes made so far.
 */
export interface DeserializeLoad {
  /**
   * False: the paint order (frames behind, lines under the notes) is not put right at the end of this piece; the
   * caller does it once, after the last piece (Slate.settleLoad). Default true.
   */
  settle?: boolean;
  /** Only the lines: a note already on the canvas is left where it is, as it is (not re-placed). */
  linesOnly?: boolean;
}

/**
 * This engine reads a slate with the load guard below: a note or line it can't draw is never left out of what a page
 * saves. The app sends it with each save; an engine without the guard has none. A later guard is 2.
 */
export const loadGuard = 1;

/** The notes this slate couldn't make (kept as they were read), but for the one named. */
export const unread = (slate: any, id: unknown): any[] => (slate.unreadNotes ?? []).filter((n: any) => n?.options?.id !== id);

/** Keeps a line as it was read on its note, once (a load in place reads it again). */
const sameLine = (a: any, b: any) => a.id === b.id && a.parentId === b.parentId && a.childId === b.childId;
function keepLine(node: any, line: any): void {
  const kept = (node.keptLines ??= []);
  if (!kept.some((l: any) => sameLine(l, line))) kept.push(line);
}

async function deserializeInner(
  data: SlateJSON,
  slate: any,
  preserve: boolean,
  skipZoom: boolean,
  { settle = true, linesOnly = false }: DeserializeLoad = {}
): Promise<void> {
  // Apply slate options (merge with existing)
  if (data.options) {
    const slateOpts = deserializeSlateOptions(data.options);
    Object.assign(slate.options, slateOpts);
    // These records belong to the whole document: a slate loaded (or undone to) without one has none, even when the
    // slate it replaces did. They are the style it wears, the original it keeps from before its first style, its
    // infographic record, and its real size and 3D.
    if (!preserve) {
      for (const key of ["style", "styleOriginal", "infographic", "space3d"]) if (!(key in data.options)) delete slate.options[key];
    }

    // Apply shareId
    if (data.shareId) {
      slate.options.shareId = data.shareId;
    }

    // Re-apply background now that containerStyle may have changed
    slate.applyContainerStyle?.();
  }

  // Clear existing nodes unless preserving
  if (!preserve) {
    slate.unreadNotes = [];
    slate.nodes.clear();
    // Connectors render in a GLOBAL container (slate.linesContainer), not the node
    // groups — so nodes.clear() alone can leave orphaned connector paths behind
    // (e.g. an undo that removes async-created copies leaves rogue lines). Wipe the
    // container so the rebuild below re-renders exactly the snapshot's connectors.
    try {
      (slate as any).linesContainer?.clear?.();
    } catch (e) {
      /* noop */
    }
  }

  // First pass: create all nodes (without relationships)
  const nodeMap = new Map<string, any>();
  // the notes kept as they were read, but for the one named

  if (Array.isArray(data.nodes)) {
    // One note or line that fails stops none of the others, and is never left out of the save: a note that can't be
    // drawn keeps its options and its lines (Node.createAsync), a line that can't be drawn stays on its note's record,
    // and a note that can't be made at all is kept as it was read, with the lines to it (serialize writes them back).
    for (const nodeJson of data.nodes) {
      try {
      const nodeOpts = deserializeNodeOptions(nodeJson.options);

      // Check if node already exists (in merge mode)
      const existing = slate.nodes.one(nodeOpts.id);
      if (existing && linesOnly) {
        // A piece that only draws lines: the note was made by an earlier piece.
        nodeMap.set(nodeOpts.id!, existing);
      } else if (existing) {
        // Update existing node options
        Object.assign(existing.options, nodeOpts);
        if (nodeOpts.x !== undefined && nodeOpts.y !== undefined) {
          existing.position(nodeOpts.x, nodeOpts.y);
        }
        nodeMap.set(nodeOpts.id!, existing);
      } else {
        const node = slate.addNode(nodeOpts);
        if (node) {
          // No news: the slate was opened, or drawn again by an undo (which says so once, to who pressed it).
          node.announcedByCreator = true;
          nodeMap.set(node.id, node);
        }
      }
      } catch (e) {
        // An entry without an id of its own isn't a note anyone can name: it is passed over (a save names notes by id,
        // so the stored entry stays as it is). One with an id is kept as it was read, and saved after the notes drawn;
        // a teammate's change to it isn't taken until a load makes it.
        const id = nodeJson?.options?.id;
        console.warn(id, e);
        if (typeof id === "string" && id) slate.unreadNotes = [...unread(slate, id), nodeJson];
        continue;
      }
      // made now: no longer kept as it was read
      slate.unreadNotes = unread(slate, nodeJson.options.id);
    }

    // Wait for all nodes to finish async creation (SVG elements, connectors, etc.)
    const readyPromises: Promise<void>[] = [];
    for (const node of nodeMap.values()) {
      if (node.ready) {
        readyPromises.push(node.ready);
      }
    }
    if (readyPromises.length > 0) {
      await Promise.allSettled(readyPromises);
    }

    // Second pass: create relationships (deferred binding — nodes are now fully initialized)
    for (const nodeJson of data.nodes) {
      if (!nodeJson?.options) continue;
      const nodeId = nodeJson.options.id || nodeJson.options.xPos !== undefined
        ? v1NodeToV2(nodeJson.options).id
        : nodeJson.options.id;

      if (!nodeId) continue;

      const parentNode = nodeMap.get(nodeId as string) || slate.nodes.one(nodeId as string);
      if (!parentNode) continue;

      const associations = nodeJson.relationships?.associations;
      if (!Array.isArray(associations) || associations.length === 0) continue;

      for (const assocData of associations) {
        try {
        const assoc = v1AssociationToV2(assocData);

        // Free-floating endpoint (L1b): no child node — render at the point.
        if ((assoc as any).targetPoint && parentNode?.relationships) {
          parentNode.relationships.addFloatingAssociation(
            (assoc as any).targetPoint,
            assoc
          );
          continue;
        }

        const childNode =
          nodeMap.get(assoc.childId) || slate.nodes.one(assoc.childId);
        // A line to a note that couldn't be made is kept as it was read, as that note is.
        if (!childNode && slate.unreadNotes?.some((n: any) => n?.options?.id === assoc.childId)) {
          keepLine(parentNode, v2AssociationToV1(assoc));
          continue;
        }

        if (childNode && parentNode) {
          // Store relationship data on the node for the Relationships system
          if (parentNode.relationships) {
            parentNode.relationships.addAssociation(childNode, assoc);
          } else {
            // Fallback: use basic connector
            try {
              if (!parentNode.connector.isEnabled()) {
                parentNode.connector.enable();
              }
              parentNode.connector.connectTo(childNode, {
                lineColor: assoc.lineColor,
                lineWidth: assoc.lineWidth,
              });
            } catch (e) {
              console.warn(
                "SERIALIZE: line not drawn",
                assoc.parentId,
                "->",
                assoc.childId,
                e
              );
            }
          }
        }
        } catch {
          // a line is on its note's record before it is drawn: one that can't be drawn stays there
        }
      }
    }
  }

  // A frame saved over the notes it holds is put behind them (core/frameLayer.ts); the next save
  // keeps the order, nothing is sent for it.
  // A piece of a sliced load leaves both to its caller, once, after the last piece (Slate.settleLoad).
  if (settle) {
    (slate as any).keepFramesBehind?.();
    // The lines drawn above paint under the notes and over the frames (core/lineLayer.ts).
    (slate as any).keepLinesUnderNotes?.();
  }

  // Adjust zoom/pan to fit content unless skipped.
  //
  // A single fixed-delay fit is unreliable: on a full page load the host may
  // call loadJSON before #slateCanvas has been laid out, so the container is
  // 0-sized and fit() computes a garbage viewBox that never self-corrects
  // (the "node loads but the view never frames it" bug). Instead, poll until
  // the container has real pixel dimensions AND nodes exist, then fit — and
  // fit once more on the next frame to settle after any final container
  // resize. This runs only during initial load, so it won't fight later user
  // panning.
  if (!skipZoom && slate.panZoom) {
    const contentCenterX = () => {
      const ns = slate.nodes?.allNodes ?? [];
      if (!ns.length) return null;
      let minX = Infinity,
        maxX = -Infinity;
      for (const n of ns) {
        const x = n.options.x ?? 0;
        const w = n.options.width ?? 100;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x + w);
      }
      return (minX + maxX) / 2;
    };
    const attemptFit = (tries: number) => {
      if ((slate as any)._destroyed) return;
      const rect = slate.element?.getBoundingClientRect?.();
      const sized = !!rect && rect.width > 1 && rect.height > 1;
      const ccx = contentCenterX();
      if (sized && ccx !== null) {
        try {
          slate.fitToContent();
        } catch (e) {
          /* noop */
        }
        // Verify the fit actually framed the content — fit() no-ops if pan/zoom
        // isn't enabled yet or ran on a transient state, so confirm the viewBox
        // now centers on the content before we stop retrying.
        const vb = slate.canvas?.viewbox?.();
        const framed =
          vb && Math.abs(vb.x + vb.width / 2 - ccx) < vb.width / 2;
        if (framed) {
          if (typeof requestAnimationFrame !== "undefined") {
            requestAnimationFrame(() => {
              try {
                slate.fitToContent();
              } catch (e) {
                /* noop */
              }
            });
          }
          return;
        }
      }
      if (tries < 60) setTimeout(() => attemptFit(tries + 1), 50);
    };
    attemptFit(0);
  }
}

// ─── Node serialization ──────────────────────────────────────────────

/** Serialize a single Node to the v1-compatible JSON format */
export function serializeNode(node: any): NodeJSON {
  // A note that glides or turns is kept where it is going: half way is only on the screen (Node.position, setRotation).
  const { _glide: glide, _turn: turn } = node;
  const options = { ...node.options, ...(glide && { x: glide.x, y: glide.y }), ...(turn && { rotate: { ...node.options.rotate, rotationAngle: turn.angle } }) };
  const opts = v2NodeToV1(options);

  // Ensure position is current
  if (node.svgGroup) {
    try {
      const bbox = node.svgGroup.bbox();
      opts.xPos = options.x ?? bbox.x;
      opts.yPos = options.y ?? bbox.y;
    } catch (e) {
      opts.xPos = options.x ?? 0;
      opts.yPos = options.y ?? 0;
    }
  }

  // Serialize rotation
  if (node.getRotation) {
    const rotation = turn ? turn.angle : node.getRotation();
    if (rotation !== 0) {
      opts.rotate = { rotationAngle: rotation };
    }
  }

  // Serialize relationships
  const associations: Record<string, any>[] = [];

  if (node.relationships && typeof node.relationships.serialize === "function") {
    const relData = node.relationships.serialize();
    if (relData?.associations) {
      // A line to a note its host draws from its own state (a workshop card) is that host's to
      // keep, as the note is: the drawing does not save it.
      const slate: any = node.slate;
      const derived = (id: unknown) =>
        typeof id === "string" && typeof slate?.isDerivedNode === "function" && slate.isDerivedNode(slate.nodes?.one?.(id));
      associations.push(
        ...relData.associations
          .filter((a: any) => !derived(a.childId))
          .map((a: any) => v2AssociationToV1(a))
      );
    }
  }
  if (node.keptLines?.length) associations.push(...node.keptLines.filter((k: any) => !associations.some((a) => sameLine(a, k))));
  if (!node.relationships && node.connector) {
    // Fallback: serialize from connector
    const connections = node.connector.getConnections();
    for (const conn of connections) {
      // Only serialize outgoing connections (source is this node)
      if (conn.source === node || conn.source?.id === node.id) {
        associations.push({
          childId: conn.target?.id || conn.target,
          parentId: node.id,
          isStraightLine: false,
          lineColor: conn.lineColor || "#666666",
          lineEffect: "",
          lineOpacity: 1,
          lineType: "bezier",
          lineCurviness: 0.1,
          lineCurveType: "cubic",
          lineWidth: conn.lineWidth || 3,
        });
      }
    }
  }

  return {
    options: opts,
    relationships: {
      associations,
    },
  };
}

/** Convert JSON node options to v2 NodeOptions */
export function deserializeNodeOptions(
  jsonOpts: Record<string, any>
): Partial<NodeOptions> {
  return v1NodeToV2(jsonOpts);
}

// ─── Slate options serialization ─────────────────────────────────────

/** Serialize SlateOptions for JSON output */
function serializeSlateOptions(options: SlateOptions): Record<string, any> {
  // Deep clone to avoid modifying the original
  const out: Record<string, any> = {};

  // Copy all serializable properties
  const keys = [
    "id", "name", "description", "container", "instance", "shareId",
    "enabled", "allowDrag", "followMe", "mindMapMode",
    "autoResizeNodesBasedOnText", "useLayoutQuadrants",
    "autoEnableDefaultFilters",
    "showbirdsEye", "sizeOfbirdsEye", "showMultiSelect",
    "showZoom", "showUndoRedo", "showStatus", "showLocks",
    "isPublic", "isUnlisted", "isPrivate", "isTemplate",
    "basedOnTemplate", "allowCollaboration",
    "defaultLineColor", "style",
    // The infographic record (operations slate key infographic): the app's, kept as sent.
    "infographic",
    // Real size and 3D (operations slate key space3d).
    "space3d",
    // The slate as it was before it first wore a style (the host's "Revert to original").
    "styleOriginal",
    "layoutType", "disableAutoLayoutOfManuallyPositionedNodes",
    "nodeOrder",
    "huddleType", "huddleEnabled",
    "tags", "templateMarkdown", "templatePrompt", "ai",
    // Which whole-slate replacement (undo/redo) this document already holds, so a
    // client that loads it does not rebuild the slate from the room's copy (Collab.ts).
    "collabBaseline",
  ];

  for (const key of keys) {
    if ((options as any)[key] !== undefined) {
      out[key] = (options as any)[key];
    }
  }

  // Serialize nested objects
  if (options.viewPort) {
    out.viewPort = { ...options.viewPort };
  }
  if (options.containerStyle) {
    out.containerStyle = { ...options.containerStyle };
  }

  return out;
}

/** Deserialize JSON slate options to SlateOptions */
function deserializeSlateOptions(
  jsonOpts: Record<string, any>
): Partial<SlateOptions> {
  // v1 → v2 mapping is mostly 1:1 for slate options
  return jsonOpts as Partial<SlateOptions>;
}

// ─── Snapshot helper ─────────────────────────────────────────────────

/**
 * Take a snapshot of the current slate state.
 * Used by undo/redo system.
 */
export function snapshot(slate: any): SlateJSON {
  return serialize(slate);
}
