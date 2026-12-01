/**
 * Whether a note is a freehand stroke: the one check the canvas makes on every
 * note (no typing into a stroke), kept apart from the ink module (operations/ink.ts)
 * so a page that only draws slates does not load the pen's geometry with it.
 */
export const INK_TOOLS = ["pen", "highlighter"] as const;
export type InkTool = (typeof INK_TOOLS)[number];

/** True for a note drawn with the pen or highlighter. */
export function isInkNote(options: Record<string, any> | undefined): boolean {
  const ink = options?.ink;
  return !!ink && typeof ink === "object" && Array.isArray(ink.points) && INK_TOOLS.includes(ink.tool);
}
