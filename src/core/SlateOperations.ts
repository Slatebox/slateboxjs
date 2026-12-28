/**
 * The live applier. A plan is decided by the same function the server uses
 * (operations/applyPlanToJSON) on a stored copy of the live slate, so every
 * rule (ids made earlier in a plan, exact text, locked notes, connectors by
 * their two notes, the stored shape of rotation and background) holds here
 * exactly as it does for a saved slate. The carried-out plan is then sent to
 * the canvas and the room as collaboration packages.
 */
import {
  applyPlanToJSON,
  toStoredSlate,
  type ContractOptions,
  type SlateOperation,
  type SlateOperationPlan,
  type SlateOperationReport,
  type StoredNode,
  type StoredSlate,
} from "../operations/light";
import { backgroundToContainerStyle } from "../operations/keys/slate";
import { NOTE_CONTROLS, NODE_KEYS } from "../operations/keys/node";
import { paintPackages } from "../operations/keys/paint";
import { typePackages } from "../operations/keys/type";
import { artworkPackages } from "../operations/keys/artwork";
import { solidPackages } from "../operations/keys/solid";
import { designNow, movedAlong, settlePlan } from "../design/link";
// A plan may name a page or a design: await designReady(plan) before applySlateOperations(slate, plan).
export { designReady } from "../design/planKeys";
// Keeps describe.ts in the chunk this file shares with slateboxjs/operations, which an app loads beside the slate.
export { describeOperations } from "../operations/light";

function byId(slate: StoredSlate): Map<string, StoredNode> {
  return new Map(slate.nodes.map((node) => [node.options.id, node]));
}

function connectorsById(slate: StoredSlate): Map<string, Record<string, any>> {
  const result = new Map<string, Record<string, any>>();
  slate.nodes.forEach((node) => node.relationships.associations.forEach((association) => result.set(association.id, association)));
  return result;
}

function nodePackages(id: string, changes: Record<string, any>, options: Record<string, any>, dur: number): any[] {
  const value = (key: string) => NODE_KEYS[key].read(options);
  const has = (...keys: string[]) => keys.some((key) => changes[key] !== undefined);
  const packages: any[] = [];
  if (has("shape")) {
    const custom = options.shape === "custom";
    packages.push({
      type: "onNodeShapeChanged",
      data: custom
        ? { id, shape: "custom", vectorPath: options.vectorPath, fillRule: options.fillRule, textBox: options.textBox ?? null, shapeRef: options.shapeRef }
        : { id, shape: value("shape"), vectorPath: options.vectorPath },
    });
  }
  if (has("backgroundColor", "opacity")) {
    packages.push({ type: "onNodeColorChanged", data: { id, color: options.backgroundColor, opacity: options.opacity, borderColor: options.borderColor } });
  }
  // After the fill: setColors re-picks a readable text colour, and an explicit
  // foregroundColor must win over it.
  const words = ["text", "fontFamily", "fontSize", "foregroundColor", "textOpacity", "textXAlign", "textYAlign"];
  if (has(...words, "textOffset", "textLines")) {
    const data: Record<string, any> = { id };
    for (const key of words) if (has(key)) data[key === "foregroundColor" ? "fontColor" : key] = value(key);
    // Stored as left out when there is none: the package says so with an explicit empty value.
    if (has("textOffset")) data.textOffset = options.textOffset ?? { x: 0, y: 0 };
    if (has("textLines")) data.textLines = options.textLines ?? [];
    packages.push({ type: "onNodeTextChanged", data });
  }
  for (const prop of ["borderColor", "borderWidth", "borderOpacity", "borderStyle"]) {
    if (has(prop)) packages.push({ type: "onNodeBorderPropertiesChanged", data: { id, prop, val: options[prop] } });
  }
  // A custom shape sets the note's proportions too (apply-json keepCustomProportions).
  const customShape = has("shape") && changes.shape && typeof changes.shape === "object";
  if (has("width", "height") || customShape) packages.push({ type: "onNodeResized", data: { id, width: options.width, height: options.height } });
  // NodesManager.moveNodes reads data.nodes (not data.moves).
  if (has("x", "y")) packages.push({ type: "onNodesMove", data: { dur, nodes: [{ id, x: value("x"), y: value("y") }] } });
  if (has("rotationAngle")) packages.push({ type: "onNodeRotated", data: { id, rotationAngle: value("rotationAngle") } });
  if (has("locked")) packages.push({ type: value("locked") ? "onNodeLocked" : "onNodeUnlocked", data: { id } });
  // A note's plain data (Invoker.onNodeOptionsChanged takes only these keys).
  if (has("templateCategory", "hiddenControls")) {
    const data: Record<string, any> = {};
    if (has("templateCategory")) Object.assign(data, { isCategory: options.isCategory === true, categoryName: options.categoryName ?? null });
    if (has("hiddenControls")) for (const flag of Object.values(NOTE_CONTROLS)) data[flag] = options[flag] !== false;
    packages.push({ type: "onNodeOptionsChanged", data: { id, options: data } });
  }
  if (has("animation")) {
    packages.push({ type: "onNodeEffectChanged", data: { id, filter: { apply: "vect", id: value("animation"), isAnimation: true } } });
  }
  // The packages the note drawer, the group toolbar and Ctrl+[ / Ctrl+] send.
  if (has("effect")) packages.push({ type: "onNodeEffectChanged", data: { id, filter: { apply: "vect", id: value("effect") } } });
  if (has("link")) {
    packages.push(options.link ? { type: "onNodeLinkAdded", data: { id, link: { ...options.link } } } : { type: "onNodeLinkRemoved", data: { id } });
  }
  if (has("groupId")) packages.push({ type: "onNodesMove", data: { dur: 0, nodes: [{ id, groupId: value("groupId") }] } });
  // alt says the picture is a photo with its own words ("" for none yet).
  if (has("photo")) {
    packages.push({ type: "onNodeImageChanged", data: options.image ? { id, img: options.image, w: options.imageOrigWidth, h: options.imageOrigHeight, alt: options.photo?.alt ?? "" } : { id, img: null } });
  }
  // Infographic keys (docs/infographics-engine-contract.md): each builder's own packages.
  packages.push(...paintPackages(id, changes, options), ...typePackages(id, changes, options), ...artworkPackages(id, changes, options), ...solidPackages(id, changes), ...(designNow()?.designPackages(id, changes, options) ?? []));
  return packages;
}

/** Collaboration packages that carry a materialized operation from `before` to `after`. */
export function packagesForOperation(operation: SlateOperation, before: StoredSlate, after: StoredSlate): any[] {
  const notesBefore = byId(before);
  const notesAfter = byId(after);
  const connectorsBefore = connectorsById(before);
  const connectorsAfter = connectorsById(after);
  switch (operation.kind) {
    case "add_nodes":
    case "duplicate_nodes": {
      const made = (operation.ids || []).filter((id) => !notesBefore.has(id) && notesAfter.has(id));
      const madeSet = new Set(made);
      // A connected note's connector, or the connectors copied between duplicates.
      const joined = [...connectorsAfter.values()].filter((association) => !connectorsBefore.has(association.id) && madeSet.has(association.childId));
      return [
        ...made.map((id) => ({ type: "onNodeAdded", data: { nodeOptions: { ...notesAfter.get(id)!.options } } })),
        ...joined.map((association) => ({ type: "addRelationship", data: { ...association } })),
      ];
    }
    case "update_nodes": {
      const ids = (operation.target?.ids || []).filter((id) => notesAfter.has(id));
      // A move glides. A note that gets another size too stands in its place at once: its size is drawn at once, and a
      // place that came after it would show the note, on every page, where it is stored nowhere.
      const glide = (id: string) => (["width", "height"].every((side) => notesBefore.get(id)?.options[side] === notesAfter.get(id)!.options[side]) ? 350 : 0);
      const packages = ids.flatMap((id) => nodePackages(id, operation.changes || {}, notesAfter.get(id)!.options, glide(id)));
      // The notes that came along with their pages (operations/apply-json.ts).
      const nodes = movedAlong(before, after, ids);
      if (nodes[0]) packages.push({ type: "onNodesMove", data: { dur: Math.min(...ids.map(glide)), nodes } });
      // The z-order goes as the whole list order the operation left, so the
      // canvas and the room keep the stored order however many notes moved.
      const order = operation.changes?.order;
      if (order && ids.length) {
        packages.push({ type: order === "front" ? "onNodeToFront" : "onNodeToBack", data: { id: ids[0], order: after.nodes.map((node) => node.options.id) } });
      }
      return packages;
    }
    case "delete_nodes":
      return (operation.target?.ids || []).map((id) => ({ type: "onNodeDeleted", data: { id } }));
    case "connect_nodes":
      return (operation.ids || [])
        .filter((id) => !connectorsBefore.has(id) && connectorsAfter.has(id))
        .map((id) => ({ type: "addRelationship", data: { ...connectorsAfter.get(id)! } }));
    case "disconnect_nodes":
      return (operation.connectionIds || []).flatMap((id) => {
        const association = connectorsBefore.get(id);
        return association ? [{ type: "removeRelationship", data: { id, parentId: association.parentId, childId: association.childId } }] : [];
      });
    case "update_connections":
      return (operation.connectionIds || []).flatMap((id): any[] => {
        const association = connectorsAfter.get(id);
        const was = connectorsBefore.get(id);
        if (!association) return [];
        const changes = operation.changes || {};
        const moved = ["toNote", "fromNote", "toPoint", "fromPoint"].some((key) => changes[key] !== undefined);
        if (moved && was) {
          // An end moved to another note or a point: the line is drawn again where it now is,
          // under the same id (with its pins and look).
          return [
            { type: "removeRelationship", data: { id, parentId: was.parentId, childId: was.childId } },
            { type: "addRelationship", data: { ...association } },
          ];
        }
        const props = Object.keys(changes).flatMap((prop) =>
          prop === "ends" ? ["sourceAnchor", "targetAnchor"] : prop === "fromEnd" ? ["sourceAnchor"] : prop === "toEnd" ? ["targetAnchor"] : [prop],
        );
        return [...new Set(props)].map((prop) => ({
          type: "onLinePropertiesChanged",
          data: { id: association.parentId, associationId: id, prop, val: association[prop] ?? null },
        }));
      });
    case "arrange_nodes": {
      const moves = (operation.target?.ids || []).flatMap((id) => {
        const node = notesAfter.get(id);
        return node ? [{ id, x: NODE_KEYS.x.read(node.options), y: NODE_KEYS.y.read(node.options) }] : [];
      }).concat(movedAlong(before, after, operation.target?.ids || []));
      return moves.length ? [{ type: "onNodesMove", data: { dur: 450, nodes: moves } }] : [];
    }
    case "update_slate": {
      const changes = operation.changes || {};
      const packages: any[] = [];
      const settings = after.options;
      const changed = (key: string, type: string, data: any) => {
        if (changes[key] !== undefined) packages.push({ type, data });
      };
      changed("name", "onSlateNameChanged", { name: settings.name });
      changed("description", "onSlateDescriptionChanged", { description: settings.description });
      if (changes.background !== undefined) {
        const style = backgroundToContainerStyle(changes.background);
        packages.push({
          type: "onSlateBackgroundColorChanged",
          data: {
            color: style.backgroundColor,
            asGradient: style.backgroundColorAsGradient,
            gradientType: style.backgroundGradientType,
            gradientColors: style.backgroundGradientColors,
            gradientStrategy: style.backgroundGradientStrategy,
            gradientAngle: style.backgroundGradientAngle,
            image: style.backgroundImage,
            size: style.backgroundSize,
            dim: style.backgroundDim,
            // Infographic paint (keys/slate.ts): stops with offsets, paper grain, radial glows. Left
            // out when unset: the applier clears what a package does not carry.
            ...(style.backgroundGradientStops ? { gradientStops: style.backgroundGradientStops } : {}),
            ...(style.backgroundGrain ? { grain: style.backgroundGrain } : {}),
            ...(style.backgroundGlows ? { glows: style.backgroundGlows } : {}),
            // The style record the background is kept in (overrides.bg, overrides.background),
            // so every open copy holds the same record and Revert or the style worn again agree.
            ...(settings.style && typeof settings.style === "object" ? { style: settings.style } : {}),
          },
        });
      }
      // The Settings and Colours panels' packages.
      changed("mindMapMode", "onSlateMindMapModeChanged", { mindMapMode: settings.mindMapMode });
      changed("autoResizeNodesBasedOnText", "onSlateAutoResizeNodesBasedOnTextChanged", { autoResizeNodesBasedOnText: settings.autoResizeNodesBasedOnText });
      changed("showGrid", "onSlateShowGridChanged", { showGrid: settings.viewPort?.showGrid });
      changed("snapToObjects", "onSlateSnapToObjectsChanged", { snapToObjects: settings.viewPort?.snapToObjects });
      changed("defaultLineColor", "onLineColorChanged", { color: settings.defaultLineColor });
      changed("infographic", "onSlateInfographicChanged", { infographic: settings.infographic ?? null });
      changed("space3d", "onSlateSpace3dChanged", { space3d: changes.space3d });
      return packages;
    }
  }
  return [];
}

export function applySlateOperations(
  slate: any,
  plan: SlateOperationPlan,
  {
    userMessage = "",
    replay = false,
    send = true,
    as,
    ...contract
  }: {
    userMessage?: string;
    replay?: boolean;
    /**
     * Whose step the plan is in the undo history of the person at this canvas. "others": a run
     * someone else saved, taken into their history so that no undo of theirs takes it away (the
     * default when `send` is false). "own": a change of this person's own that the server already
     * holds (a Keep, an import), one undo step. Unset with `send`: this person's own edit, one step too.
     */
    as?: "own" | "others";
    /**
     * false: draw the plan on this canvas only. Nothing goes to the room or to the host's save
     * path (emitSlateChange): for a screen that watches a run someone saved, such as a visitor
     * with no account, whose canvas must not save or rebroadcast what the server already holds.
     */
    send?: boolean;
  } & ContractOptions = {},
): { message: string; report: SlateOperationReport; materializedPlan: SlateOperationPlan; applied: Promise<void> } {
  let current = toStoredSlate(slate);
  const result = applyPlanToJSON(current, plan, { userMessage, replay, ...contract });
  // Replay one operation at a time so each one's packages are read from the
  // state it left.
  const batches: Array<{ packages: any[]; created: string[] }> = [];
  for (const operation of result.materializedPlan.operations) {
    const next = applyPlanToJSON(current, { message: plan.message, operations: [operation] }, { userMessage, replay: true, ...contract }).slate;
    const packages = packagesForOperation(operation, current, next);
    const before = new Set(current.nodes.map((node) => node.options.id));
    batches.push({ packages, created: next.nodes.map((node) => node.options.id).filter((id) => !before.has(id)) });
    current = next;
  }
  // A note the canvas has just been asked to make is drawn asynchronously. The
  // packages of later operations (a connector from it, a new line colour) wait
  // until it is ready, so they act on it in plan order, as the stored JSON does.
  const engine = slate.v2 ?? slate;
  const drawing = (ids: string[]) =>
    ids.map((id) => engine.nodes?.one?.(id)).filter((node: any) => node?.ready && !node.relationships);
  const step = (batch: (typeof batches)[number]): Promise<unknown> | null => {
    // One change this canvas can't draw stops none of the others: the note has taken the value by then.
    for (const pkg of batch.packages) {
      try {
        slate.collab.invoke([pkg]);
      } catch {
        // the note shows what it can; the package's value is on it, and saved
      }
    }
    // Larger letters in the box of the smaller ones were drawn shrunk to fit it, until a reload grew the note: it grows now.
    for (const pkg of batch.packages) if (/Text|size/.test(pkg.type)) engine.nodes?.one?.(pkg.data.id)?.fitHeightToText?.();
    const waiting = drawing(batch.created);
    return waiting.length ? Promise.allSettled(waiting.map((node: any) => node.ready)) : null;
  };
  const draw = (): Promise<void> => {
    let chain: Promise<unknown> | null = null;
    for (const batch of batches) {
      chain = chain ? chain.then(() => step(batch)) : step(batch);
    }
    return (chain ?? Promise.resolve()).then(() => undefined);
  };
  const packages = batches.flatMap((batch) => batch.packages);
  // Drawn as one step whichever way it came: a delete drawn on its own is recorded at once, the rest of the plan missing.
  const whose = as ?? (send ? "own" : "others");
  let applied: Promise<void>;
  if (whose === "others" && typeof engine.othersChange === "function") applied = engine.othersChange(draw);
  else if (whose === "own" && packages.length && typeof engine.ownStep === "function") applied = engine.ownStep(draw);
  else applied = draw();
  if (send && packages.length) {
    slate.collab.send(packages);
    // Words the plan changed on a page are laid out once it is drawn, for everyone (design/content.ts).
    applied = applied.then(() => settlePlan(engine, packages));
  }
  return {
    message: result.materializedPlan.message,
    report: result.report,
    materializedPlan: result.materializedPlan,
    applied,
  };
}
