/** A hole's mark on its note's group. slateboxjs.css draws the note's edge dashed by it, on screen only: an export leaves it out. */
export const SOLID_ATTR = "data-sb-solid";
export function markHole(node: any): void {
  node.svgGroup?.node?.[node.options.solidKind === "cut" ? "setAttribute" : "removeAttribute"]?.(SOLID_ATTR, "cut");
}
