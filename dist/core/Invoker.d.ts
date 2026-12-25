import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
export declare class Invoker {
    private slate;
    constructor(slate: Slate);
    /** Destroy the invoker, clearing all callback references */
    destroy(): void;
    /** The note a package is about, when it is on this slate. */
    private note;
    /** Set these options of a note to what the package has for them; one it leaves out stays as it is. */
    private give;
    /** Slate options a package gives as they are stored, under the same names. */
    private take;
    onZoom(pkg: SlatePackage): void;
    onNodePositioned(pkg: SlatePackage): void;
    onNodeLinkRemoved(pkg: SlatePackage): void;
    onNodeLinkAdded(pkg: SlatePackage): void;
    onNodeUnlocked(pkg: SlatePackage): void;
    onNodeLocked(pkg: SlatePackage): void;
    /**
     * A note's plain data, set by chat and exec (operations keys templateCategory,
     * hiddenControls, solid, page and design): only these keys ride on the package; null removes one.
     */
    onNodeOptionsChanged(pkg: SlatePackage): void;
    onNodeToBack(pkg: SlatePackage): void;
    onNodeToFront(pkg: SlatePackage): void;
    /**
     * A package from the room carries the list order the change left
     * (Collab.send adds it); the order is applied as a whole, so a replay cannot
     * lift a note above notes added later. A host's own request to move one
     * note carries no order.
     */
    private reorder;
    onNodeShapeChanged(pkg: SlatePackage): void;
    onNodeAdded(pkg: SlatePackage): void;
    onNodeImageChanged(pkg: SlatePackage): void;
    onNodeDeleted(pkg: SlatePackage): void;
    onNodeResized(pkg: SlatePackage): void;
    onNodeRotated(pkg: SlatePackage): void;
    onNodeColorChanged(pkg: SlatePackage): void;
    onNodeTextChanged(pkg: SlatePackage): void;
    onNodeAITextChanged(pkg: SlatePackage): void;
    addRelationship(pkg: SlatePackage): void;
    removeRelationship(pkg: SlatePackage): void;
    onNodesMove(pkg: SlatePackage): void;
    onNodeEffectChanged(pkg: SlatePackage): void;
    onNodeBorderPropertiesChanged(pkg: SlatePackage): void;
    onLinePropertiesChanged(pkg: SlatePackage): void;
    onFollowMeChanged(pkg: SlatePackage): void;
    onCanvasMove(pkg: SlatePackage): void;
    onSlateLayoutTypeChanged(pkg: SlatePackage): void;
    onSlateBackgroundEffectChanged(pkg: SlatePackage): void;
    onSlateBackgroundImageChanged(pkg: SlatePackage): void;
    onSlateBackgroundColorChanged(pkg: SlatePackage): void;
    onLineColorChanged(pkg: SlatePackage): void;
    onSlateAISet(pkg: SlatePackage): void;
    onSlateNameChanged(pkg: SlatePackage): void;
    onSlateDescriptionChanged(pkg: SlatePackage): void;
    /** Apply an authoritative full-document baseline (undo/redo collaboration). */
    onSlateReplaced(pkg: SlatePackage): Promise<void>;
    onSlateShowGridChanged(pkg: SlatePackage): void;
    onSlateMindMapModeChanged(pkg: SlatePackage): void;
    onSlateAutoResizeNodesBasedOnTextChanged(pkg: SlatePackage): void;
    onSlateTagsAndTemplateMarkdownChanged(pkg: SlatePackage): void;
    onSlateTemplateChanged(pkg: SlatePackage): void;
    onSlateSnapToObjectsChanged(pkg: SlatePackage): void;
    onSlateSnapToGridChanged(pkg: SlatePackage): void;
    onSlateFollowMeChanged(pkg: SlatePackage): void;
    /** Builder X: {id, fillGradient, elevation, shadowColor, glow}. */
    onNodePaintChanged(pkg: SlatePackage): void;
    /** Builder Y: {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}. */
    onNodeTypeChanged(pkg: SlatePackage): void;
    /** Builder Y: {id, svgContent, artwork}. */
    onNodeArtworkChanged(pkg: SlatePackage): void;
    /** The slate's infographic record (slate key infographic): stored as sent, never read by the engine. */
    onSlateInfographicChanged(pkg: SlatePackage): void;
    /** The slate's real size and 3D (slate key space3d): the changed fields, null for one taken off, or null for all of them. */
    onSlateSpace3dChanged(pkg: SlatePackage): void;
    onSlateHuddleChanged(pkg: SlatePackage): void;
}
