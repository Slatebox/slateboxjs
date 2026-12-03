export { applyRoleAttributes, applyArtworkPackage, drawArtwork, previewMarkup } from "./Artwork";
export { applyTypePackage } from "./typePackage";
/** A note's infographic role and part from onNodeOptionsChanged (null removes one), drawn as data-sb-role, -section and -slot. */
export declare function applyNoteRoleOptions(node: any, data: Record<string, unknown>): void;
