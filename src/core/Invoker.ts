import { debugLog } from "./debugLog";
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import { v1NodeToV2 } from "./compat";
import { deserialize, unread } from "./Serialization";
import { NOTE_CONTROLS } from "../operations/keys/controls";
import { fits, mergeSpace3d, SOLID_OPTIONS } from "../operations/keys/solidRules";
import { markHole } from "./solidMark";
import { takeFields } from "../design/link";
import { applyPaintPackage } from "./Paint";
import { fontWait } from "./FontLoader";
import { applyArtworkPackage, applyNoteRoleOptions, applyTypePackage } from "./noteExtras";

/**
 * The note options onNodeOptionsChanged may set, each with the kind of value it takes: a
 * category (isCategory, categoryName as the operations key stores them), the bar controls a
 * note leaves off, and what the note is in 3D (solidRules.ts). A key with a value of another kind is skipped.
 */
const isFlag = (value: unknown) => typeof value === "boolean";
const NOTE_DATA_KEYS: Record<string, (value: unknown) => boolean> = {
  isCategory: isFlag,
  categoryName: (value) => typeof value === "string" && value.trim().length > 0 && value.length <= 200,
  ...Object.fromEntries(Object.values(NOTE_CONTROLS).map((flag) => [flag, isFlag])),
};
// The infographic role and part (sbRole, sbPart; keys/artwork.ts) are set by noteExtras.ts's applyNoteRoleOptions.

export class Invoker {
  private slate: Slate

  constructor(slate: Slate) {
    this.slate = slate
  }

  /** Destroy the invoker, clearing all callback references */
  public destroy(): void {
    (this as any).slate = null;
  }

  /** The note a package is about, when it is on this slate. */
  private note(pkg: SlatePackage) {
    return this.slate.nodes.one(pkg.data.id)
  }

  /** Set these options of a note to what the package has for them; one it leaves out stays as it is. */
  private give(node: { options: any }, pkg: SlatePackage, ...keys: string[]) {
    for (const key of keys) if (pkg.data[key] !== undefined) node.options[key] = pkg.data[key]
  }

  /** Slate options a package gives as they are stored, under the same names. */
  private take(pkg: SlatePackage, ...keys: string[]) {
    for (const key of keys) (this.slate.options as any)[key] = pkg.data?.[key]
  }

  onZoom(pkg: SlatePackage) {
    if (this.slate.options.followMe) {
      const level = pkg.data.zoomLevel
      if (typeof level === 'number' && level > 0) {
        // Apply directly through panZoom — Slate.zoom would re-broadcast
        this.slate.panZoom?.zoom(level)
      }
    }
  }

  onNodePositioned(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (node) {
      node.position(
        pkg.data.location.x,
        pkg.data.location.y,
        () => {},
        pkg.data.easing,
        pkg.data.duration || 500
      )
    }
  }

  onNodeLinkRemoved(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (node?.links) node.links.unset(false)
    else if (node?.options) node.options.link = undefined
  }

  onNodeLinkAdded(pkg: SlatePackage) {
    // The package carries the link under data.link (see Links.set); passing the
    // whole pkg here stored the entire collab envelope as options.link and
    // corrupted the link on reload / for remote peers.
    const link = (pkg.data as any)?.link
    const node = this.note(pkg)
    // (a note that could not be drawn still holds what it is given)
    if (link && node?.links) node.links.set(link, false)
    else if (link && node) node.options.link = { show: true, ...link }
  }

  onNodeUnlocked(pkg: SlatePackage) {
    this.note(pkg)?.unlock()
  }

  onNodeLocked(pkg: SlatePackage) {
    this.note(pkg)?.lock()
  }

  /**
   * A note's plain data, set by chat and exec (operations keys templateCategory,
   * hiddenControls, solid, page and design): only these keys ride on the package; null removes one.
   */
  onNodeOptionsChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (!node) return
    for (const [key, value] of Object.entries(pkg.data.options || {})) {
      const valid = NOTE_DATA_KEYS[key] ?? (SOLID_OPTIONS[key] && ((sent) => fits(SOLID_OPTIONS[key], sent)))
      if (!valid) continue
      if (value === null || value === undefined) delete (node.options as any)[key]
      else if (valid(value)) (node.options as any)[key] = value
    }
    applyNoteRoleOptions(node, pkg.data.options || {})
    markHole(node)
    takeFields(node, pkg.data.options || {})
  }

  onNodeToBack(pkg: SlatePackage) {
    this.reorder(pkg, "back")
  }

  onNodeToFront(pkg: SlatePackage) {
    this.reorder(pkg, "front")
  }

  /**
   * A package from the room carries the list order the change left
   * (Collab.send adds it); the order is applied as a whole, so a replay cannot
   * lift a note above notes added later. A host's own request to move one
   * note carries no order.
   */
  private reorder(pkg: SlatePackage, place: "front" | "back") {
    if (Array.isArray(pkg.data?.order)) {
      (this.slate.nodes as any).applyOrder?.(pkg.data.order)
      return
    }
    const node = this.note(pkg)
    if (!node) return
    if (place === "front") node.toFront()
    else node.toBack()
  }

  onNodeShapeChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (!node) return
    const data = { ...(pkg.data as any) }
    // A shape change never carries markup: artwork goes through its own path.
    delete data.svgContent
    delete data.svgString
    // A path must be plain path data (commands and numbers), or nothing changes.
    for (const key of ["shape", "vectorPath"]) {
      const value = data[key]
      if (value !== undefined && value !== null && !isSafeShapeValue(value)) {
        console.warn("SLATE: path not read")
        return
      }
    }
    if (data.fillRule !== undefined && data.fillRule !== "evenodd" && data.fillRule !== "nonzero") delete data.fillRule
    const shape = data.shape ?? data.vectorPath
    // Carry any co-sent props (border, etc.), then re-render the shape.
    Object.assign(node.options, data)
    if (shape) {
      node.setShape(shape, data.vectorPath)
    }
  }

  onNodeAdded(pkg: SlatePackage) {
    if (pkg.data?.multiSelectCopy) {
      // Handle multi-selection copy
      debugLog('Multi-select copy:', pkg.data)
    } else if (pkg.data.id && pkg.data.options && !pkg.data.nodeOptions) {
      // Add node connected to a specific parent (data.id = PARENT id)
      const parentNode = this.slate.nodes.one(pkg.data.id)
      if (parentNode) {
        // Create connected node
        this.slate.nodes.add({
          ...pkg.data.options,
          x: pkg.data.targetXPos || 100,
          y: pkg.data.targetYPos || 100
        })
      }
    } else {
      // Straight up node addition — packages carry v1-shaped options
      // (xPos/yPos/foregroundColor/…); convert before creating
      [pkg.data.nodeOptions].flat().filter(Boolean).forEach((nOpts: any) => {
        if (!this.slate.nodes.one(nOpts.id)) this.slate.nodes.add(v1NodeToV2(nOpts) as any)
      })
    }
  }

  onNodeImageChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    // App sends { img: <url>, w, h } (or clears with a falsy img), and alt when the picture is a photo with its own
    // words. The words and the shown part (imageCrop) of the picture before never stay with another one.
    const { img, image, w, h, alt } = pkg.data as any
    const url = img ?? image
    if (!node || (url && typeof url !== "string")) return
    const o = node.options as any
    if (o.image !== url) o.photo = o.imageCrop = undefined
    if (url && alt != null) {
      o.photo = { url, width: w, height: h, alt: `${alt}`.slice(0, 300) }
      o.imageFit ??= "cover"
    }
    // (a note that could not be drawn has no images, and holds what it is given)
    if (!node.images) Object.assign(o, url ? { image: url, imageOrigWidth: w || o.width || 100, imageOrigHeight: h || o.height || 60 } : { image: undefined })
    else if (url) node.images.set(url, w, h)
    else node.images.clear()
    node.label?.()
  }

  onNodeDeleted(pkg: SlatePackage) {
    this.slate.nodes.remove(pkg.data.id)
    // a note this page couldn't make (Serialization) goes too
    ;(this.slate as any).unreadNotes = unread(this.slate, pkg.data.id)
  }

  onNodeResized(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (node) {
      Object.assign(node.options, pkg.data)
      node.setSize(pkg.data.width, pkg.data.height)
      if (Number.isFinite(pkg.data.x) && Number.isFinite(pkg.data.y)) {
        node.position(pkg.data.x, pkg.data.y)
      }
    }
  }

  onNodeRotated(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (node) {
      this.give(node, pkg, "textOffset")
      const angle =
        pkg.data.rotate?.rotationAngle ?? pkg.data.rotationAngle
      if (typeof angle === 'number') {
        // Animate remotely-applied rotation (collab bug #5) so it glides in
        // this window like drag does, instead of snapping.
        // (the short way round: from 170 to -170 degrees is 20, not 340)
        const { rotate } = node.options
        if (rotate) rotate.rotationAngle! += Math.round((angle - (rotate.rotationAngle || 0)) / 360) * 360
        node.setRotation(angle, 400)
      }
      if (pkg.data.width && pkg.data.height) {
        node.setSize(pkg.data.width, pkg.data.height)
      }
    }
  }

  onNodeColorChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (node) {
      // v1 packages carry the background as `color`; accept both
      node.setColors(
        pkg.data.color ?? pkg.data.backgroundColor,
        pkg.data.borderColor
      )
      if (pkg.data.opacity !== undefined) {
        this.give(node, pkg, "opacity")
        node.applyOpacity()
      }
    }
  }

  onNodeTextChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (!node) return
    const { data } = pkg
    const options: any = node.options
    // Update font/alignment options FIRST — only when present (a text-only
    // package must not wipe font settings with undefined).
    this.give(node, pkg, "fontSize", "fontFamily", "fontWeight", "fontColor", "textOpacity", "textXAlign", "textYAlign")
    if (data.textOffset !== undefined) {
      const o = data.textOffset
      if (o?.x || o?.y) options.textOffset = { x: Number(o.x) || 0, y: Number(o.y) || 0 }
      else delete options.textOffset
    }
    if (data.textLines !== undefined) {
      if (Array.isArray(data.textLines) && data.textLines.length) options.textLines = data.textLines
      else delete options.textLines
    }
    // Apply the text string (if any), then re-render font + alignment.
    if (data.text !== undefined) node.setText(data.text)
    // A change of the font alone, to one that is not here yet: the note keeps its words as they are until it comes
    // (3 seconds at most), then changes once, wrapped to it. A font lost with the connection is asked for again.
    const font = data.fontFamily && !data.text && !data.fontSize && fontWait(data.fontFamily, true)
    if (font) Promise.race([font, new Promise((done) => setTimeout(done, 3000))]).then(() => node.applyTextStyle())
    else node.applyTextStyle()
  }

  onNodeAITextChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (node) {
      // Merge with NEW winning (existing fields not in the package are kept).
      // The order was reversed, so a re-set of the same field was ignored and a
      // remote peer never picked up another client's AI change. Matches the
      // update semantics of onSlateAISet.
      node.options.ai = { ...node.options.ai, ...pkg.data.ai }
    }
  }

  addRelationship(pkg: SlatePackage) {
    this.slate.nodes.addRelationship(pkg.data)
  }

  removeRelationship(pkg: SlatePackage) {
    this.slate.nodes.removeRelationship(pkg.data)
  }

  onNodesMove(pkg: SlatePackage) {
    // Remote moves glide by default (v1 semantics); moveNodes honors an
    // explicit dur:0 for instant placement
    this.slate.nodes.moveNodes(pkg)
  }

  onNodeEffectChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (!node) return
    // App sends { filter: { apply: 'vect'|'text'|'image', id: <filterName|null> } }.
    const filter = (pkg.data as any).filter
    if (!filter) return
    const target = filter.apply === 'text' ? 'text' : 'vect'
    if (!node.filters) {
      if (!filter.isAnimation) (node.options as any).filters = { ...(node.options.filters || {}), [target]: filter.id || undefined }
      return
    }
    if (filter.isAnimation) {
      node.filters.removeAnimation(target)
      if (filter.id && !/^none$/i.test(filter.id)) {
        node.filters.applyAnimation(filter.id, target)
      }
      return
    }
    const prev = node.options.filters?.[target]
    // Exclusive toggle: remove the previously-applied effect for this target.
    if (prev) node.filters.remove(prev)
    if (filter.id) {
      node.filters.apply(filter.id, target)
    } else if (node.options.filters) {
      // Deselected → clear the stored id.
      node.options.filters[target] = undefined
    }
  }

  onNodeBorderPropertiesChanged(pkg: SlatePackage) {
    const node = this.note(pkg)
    if (!node) return
    const { prop, val } = pkg.data as any
    if (prop !== undefined) {
      // Pane shape: one { prop, val } at a time (borderColor / borderWidth /
      // borderStyle / borderOpacity).
      ;(node.options as any)[prop] = val
    } else {
      // Legacy bulk shape.
      this.give(node, pkg, "borderColor", "borderWidth")
    }
    node.applyBorder()
  }

  onLinePropertiesChanged(pkg: SlatePackage) {
    const data = Array.isArray(pkg.data) ? pkg.data : [pkg.data]
    data.forEach((p: any) => {
      const node = this.slate.nodes.one(p.id)
      if (!node) return
      // Pane packages: { prop, val, associationId } — update the specific
      // association's line property AND re-render its connector. Applied for
      // both local edits and remote (collab) so line changes sync + persist.
      if (p.associationId && p.prop !== undefined && node.relationships) {
        node.relationships.applyLineProperty(p.associationId, p.prop, p.val)
      } else if (p.options) {
        // Fallback: bulk options merge (legacy shape)
        Object.assign(node.options, p.options)
      }
    })
  }

  onFollowMeChanged(pkg: SlatePackage) {
    this.take(pkg, "followMe")
  }

  onCanvasMove(pkg: SlatePackage) {
    if (this.slate.options.followMe) {
      const { left, top } = pkg.data || {}
      if (typeof left === 'number' && typeof top === 'number') {
        this.slate.pan({ x: left, y: top })
      }
    }
  }

  onSlateLayoutTypeChanged(pkg: SlatePackage) {
    this.take(pkg, ...["layoutType", "disableAutoLayoutOfManuallyPositionedNodes"].filter((key) => pkg.data[key] != null))
  }

  onSlateBackgroundEffectChanged(pkg: SlatePackage) {
    this.slate.options.containerStyle!.backgroundEffect = pkg.data.effect
    // Apply background effect
    debugLog('Background effect changed:', pkg.data.effect)
  }

  onSlateBackgroundImageChanged(pkg: SlatePackage) {
    const cs = this.slate.options.containerStyle!
    if (pkg.data.bg) {
      cs.backgroundImage = pkg.data.bg.url
      cs.backgroundSize = pkg.data.bg.size
      // An image supersedes any gradient (which otherwise wins in applyContainerStyle).
      cs.backgroundColorAsGradient = false
    } else {
      cs.backgroundColor = cs.prevBackgroundColor || '#fff'
      cs.backgroundImage = undefined
      cs.backgroundEffect = undefined
    }
    // Push the option change onto the container element (was a no-op before).
    this.slate.applyContainerStyle()
  }

  onSlateBackgroundColorChanged(pkg: SlatePackage) {
    const { data } = pkg
    const cs = this.slate.options.containerStyle!
    cs.backgroundColor = data.color
    cs.backgroundColorAsGradient = data.asGradient
    cs.backgroundGradientType = data.gradientType
    cs.backgroundGradientColors = data.gradientColors
    cs.backgroundGradientStrategy = data.gradientStrategy
    cs.backgroundGradientAngle = typeof data.gradientAngle === 'number' ? data.gradientAngle : undefined
    // A background picture comes with its color (the one laid over it and shown around it); a
    // package without one clears any picture, as it always did.
    cs.backgroundImage = typeof data.image === 'string' && data.image ? data.image : undefined
    cs.backgroundSize = cs.backgroundImage ? data.size : cs.backgroundSize
    cs.backgroundDim = cs.backgroundImage && typeof data.dim === 'number' ? data.dim : undefined
    cs.backgroundEffect = undefined
    // Infographic paint: a package without them (an older sender) clears them, as a color does.
    const copy = (value: any) => (value && typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : undefined)
    cs.backgroundGradientStops = Array.isArray(data.gradientStops) ? copy(data.gradientStops) : undefined
    cs.backgroundGrain = copy(data.grain)
    cs.backgroundGlows = Array.isArray(data.glows) && data.glows.length ? copy(data.glows) : undefined
    // The worn style's record, which keeps the background (a package from update_slate on a slate
    // that wears a style carries it).
    if (typeof data.style?.id === 'string') this.slate.options.style = copy(data.style)
    // Actually paint the container (previously only options were updated).
    this.slate.applyContainerStyle()
  }

  onLineColorChanged(pkg: SlatePackage) {
    this.slate.options.defaultLineColor = pkg.data.color
    // Connectors a host drew between its governed notes keep their own colour.
    ;(this.slate.freeNodes?.() ?? this.slate.nodes.allNodes).forEach((node: any) => {
      node.options.lineColor = pkg.data.color
      // associations is a list of copies; recolour the stored connectors and their lines.
      node.relationships?.updateAssociationsWith?.({ lineColor: pkg.data.color })
    })
  }

  onSlateAISet(pkg: SlatePackage) {
    this.slate.options.ai = {
      ...(this.slate.options.ai || {}),
      ...pkg.data,
    }
  }

  onSlateNameChanged(pkg: SlatePackage) {
    this.take(pkg, "name")
  }

  onSlateDescriptionChanged(pkg: SlatePackage) {
    this.take(pkg, "description")
  }

  /** Apply an authoritative full-document baseline (undo/redo collaboration). */
  async onSlateReplaced(pkg: SlatePackage) {
    const snapshot = pkg.data?.snapshot
    if (!snapshot) return
    // A copy may name slate fields it does not carry (leftOut): this page keeps its own value of each, so its next save
    // stores what it had.
    const options: any = this.slate.options, own: any = {}
    for (const key of ([] as string[]).concat(pkg.data.leftOut || [])) own[key] = options[key]
    // (the options are merged before the load first waits: put back at once, they are there for a save during it, or after one that fails)
    const load = deserialize(snapshot, this.slate, false, true)
    Object.assign(options, own)
    await load
  }

  onSlateShowGridChanged(pkg: SlatePackage) {
    this.slate.options.viewPort!.showGrid = pkg.data.showGrid
    // Actually show/hide the grid overlay — previously this only logged, so the
    // "Show Grid" toggle set the option but never rendered the grid.
    this.slate.grid?.[pkg.data.showGrid ? "show" : "hide"]()
  }

  onSlateMindMapModeChanged(pkg: SlatePackage) {
    this.take(pkg, "mindMapMode")
  }

  onSlateAutoResizeNodesBasedOnTextChanged(pkg: SlatePackage) {
    this.take(pkg, "autoResizeNodesBasedOnText")
  }

  onSlateTagsAndTemplateMarkdownChanged(pkg: SlatePackage) {
    this.take(pkg, "tags", "templateMarkdown", "templatePrompt")
  }

  onSlateTemplateChanged(pkg: SlatePackage) {
    this.take(pkg, "isTemplate")
  }

  onSlateSnapToObjectsChanged(pkg: SlatePackage) {
    this.slate.options.viewPort!.snapToObjects = pkg.data.snapToObjects
  }

  onSlateSnapToGridChanged(pkg: SlatePackage) {
    this.slate.options.viewPort!.snapToGrid = pkg.data.snapToGrid
    // Wire the toggle into the live Grid so node drags snap (or stop snapping).
    this.slate.grid?.updateOptions({ snapToGrid: !!pkg.data.snapToGrid })
  }

  onSlateFollowMeChanged(pkg: SlatePackage) {
    this.take(pkg, "followMe")
  }

  // Infographic packages (docs/infographics-engine-contract.md). Each builder fills in its own
  // module; these handlers stay as they are.
  /** Builder X: {id, fillGradient, elevation, shadowColor, glow}. */
  onNodePaintChanged(pkg: SlatePackage) {
    applyPaintPackage(this.slate, pkg)
  }

  /** Builder Y: {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}. */
  onNodeTypeChanged(pkg: SlatePackage) {
    applyTypePackage(this.slate, pkg)
  }

  /** Builder Y: {id, svgContent, artwork}. */
  onNodeArtworkChanged(pkg: SlatePackage) {
    applyArtworkPackage(this.slate, pkg)
  }

  /** The slate's infographic record (slate key infographic): stored as sent, never read by the engine. */
  onSlateInfographicChanged(pkg: SlatePackage) {
    const value = (pkg.data as any)?.infographic
    if (value && typeof value === "object" && !Array.isArray(value)) (this.slate.options as any).infographic = value
    else delete (this.slate.options as any).infographic
  }

  /** The slate's real size and 3D (slate key space3d): the changed fields, null for one taken off, or null for all of them. */
  onSlateSpace3dChanged(pkg: SlatePackage) {
    mergeSpace3d(this.slate.options, (pkg.data as any)?.space3d)
  }

  onSlateHuddleChanged(pkg: SlatePackage) {
    this.take(pkg, ...["huddleType", "huddleEnabled"].filter((key) => pkg.data[key] != null))
  }
}

/** Path data from a package: a shape name, or plain SVG path commands and numbers (no markup). */
const SAFE_PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/
function isSafeShapeValue(value: unknown): boolean {
  if (typeof value !== "string" || value.length > 200000) return false
  const v = value.trim()
  if (/^[Mm]/.test(v)) return SAFE_PATH.test(v)
  return /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(v)
}
