/**
 * What each key is for, in words: what describeOperations, the REST description, the app's conversation and the JSON
 * Schema say of it. A page that only draws and changes a slate never reads them, so they are not in the key tables
 * (keys/*.ts), which every page loads. slateboxjs/operations as a server or a build tool gets it (index.ts) puts them
 * there; a page that wants them does it itself: describeKeys(await import("slateboxjs/operations")). The words of `page`
 * and `design` come with the design part (src/design). Those inside a value's own spec (a gradient's angle) stay there.
 */
/** Note keys (keys/node.ts, paint.ts, type.ts, artwork.ts, solid.ts), and `order`. */
export const NOTE_WORDS: Record<string, string> = {
  text: "The note's text.",
  shape: "A shape registered with the engine (custom shapes read back as custom:<name>).",
  x: "Left edge on the canvas.",
  y: "Top edge on the canvas.",
  width: "Width in canvas units.",
  height: "Height in canvas units.",
  rotationAngle: "Rotation in degrees.",
  backgroundColor: "Fill color.",
  foregroundColor: "Text color.",
  borderColor: "Border color.",
  borderWidth: "Border width.",
  borderOpacity: "Border opacity from 0 to 1.",
  borderStyle: "Border line style.",
  opacity: "Note opacity from 0 to 1.",
  fontFamily: "A font this instance offers.",
  fontSize: "Font size.",
  textXAlign: "Horizontal text alignment.",
  textYAlign: "Vertical text alignment.",
  textOffset:
    "Moves the words from where their alignment puts them, in canvas units: {x: 0, y: 24} lowers them 24 (room for an icon above centered words). {x: 0, y: 0} for none.",
  textLines:
    "A style per paragraph of the words (the text split at line breaks), in order: null keeps the note's own, or {fontSize, color, weight} (a title above smaller lines in one note). An empty list styles every paragraph alike.",
  animation: "An entrance or looping animation, or null for none.",
  textOpacity: "Text opacity from 0 to 1.",
  link: "A web address the note opens (http or https), or null to remove it.",
  effect: "A note effect such as dropShadow or postItNote, or null for none.",
  groupId: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
  templateCategory:
    "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labeling notes by theme (use groupId or text). null makes it an ordinary note.",
  hiddenControls:
    "Controls left off this note's style bar: color (fill and border), text (text color, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
  locked: "A locked note cannot be moved, changed or deleted until it is unlocked.",
  fillGradient:
    "A linear or radial gradient fill with 2 to 8 stops, or null to remove it. It wins over backgroundColor, which stays the plain fallback color (text contrast and flat exports use it).",
  elevation: "A soft two-layer shadow under the note's shape, e0 (flat) to e4 (highest), or null for none.",
  shadowColor: "The color of the elevation shadow (default #0b1220), or null for the default.",
  glow: "A soft colored glow around the note's shape {color, radius 1 to 60, opacity 0 to 1}, or null to remove it.",
  fontWeight: "Font weight, 100 to 900 in steps of 100 (400 regular, 600 semibold, 700 bold, 800 extra bold).",
  fontStyle: "normal or italic.",
  letterSpacing:
    "Space added between letters, in em: 0 is the font's own spacing, 0.08 to 0.14 suits tracked small capitals, -0.02 tight display titles.",
  lineHeight: "Distance between lines as a multiple of the font size (1.3 by default).",
  textTransform:
    "Draw the text in capitals (uppercase), small letters (lowercase) or with each word capitalized. The stored text is kept as written.",
  numeric: "tabular draws every figure the same width, so numbers in a column or a counting stat line up.",
  artwork:
    "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
  role:
    "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
  part:
    "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
  cite:
    "The facts the note shows and where each comes from: {facts: [{id, display, status (sourced, unsourced or changed), text?, value?, source? {kind url or doc, ref?, title?}}]}, 1 to 12 facts. Kept, copied and exported with the note; the engine never reads it. null for none.",
  solid:
    "The note in 3D: {kind: add (solid), cut (a hole in the note under it) or flat, thickness, depth (a hole's; none goes through), base (height of its underside), form (its body in a talk)}, lengths in canvas units. null is automatic.",
  order: "Bring the note to the front or send it to the back.",
};

/** Connector keys (keys/connector.ts). */
export const CONNECTOR_WORDS: Record<string, string> = {
  label: "Text shown on the connector.",
  lineColor: "Line color.",
  lineWidth: "Line width.",
  lineOpacity: "Line opacity from 0 to 1.",
  lineType: "Path style.",
  lineCurveType: "Curve type.",
  lineCurviness: "How much the line bends.",
  lineDash: "Solid, dashed or dotted line.",
  labelPosition: "Where the label sits along the line, 0.05 (its start) to 0.95 (its end); 0.5 when unset.",
  labelFontSize: "Label size in px; 13 when unset.",
  showParentArrow: "Arrowhead at the starting note.",
  showChildArrow: "Arrowhead at the far end.",
  ends:
    "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end).",
  fromEnd:
    "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side.",
  toEnd:
    "The far end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side. Not for a free end.",
  toNote: "Reconnect the far end to this note (its id). A free end is attached to it. The connector keeps its id.",
  fromNote: "Reconnect the starting end to this note (its id); the connector then belongs to that note and keeps its id.",
  toPoint:
    "Leave the far end free at this point on the canvas (a saved point that stays put), off its note or moved if already free.",
  fromPoint:
    "Leave the starting end free at this point. The connector then belongs to the note at its far end, its arrows kept as drawn. A connector keeps at least one end on a note.",
};

/** Slate keys (keys/slate.ts). */
export const SLATE_WORDS: Record<string, string> = {
  name: "The slate's name.",
  description: "The slate's description.",
  background:
    "Canvas background: {color, gradient?: {type, colors or stops, direction?, angle?}} or {color, picture: {url, fit?, dim?}}, either with grain? {opacity, frequency?, seed?} and glows? (up to 4 {x, y, radius, color, opacity} in canvas units). A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
  style:
    "The style the slate wears, as a record: {id, overrides?: {bg?, palette?, fonts?: {display?, body?}}, v?}, or null to take it off. The look itself lives in the slate's background, its notes and its style art (real notes the app writes with the style); sent alone, the app wears the whole style.",
  mindMapMode: "Mind map mode: the slate's style colors notes by their depth in the connected tree.",
  autoResizeNodesBasedOnText: "Notes grow to fit their text while it is typed.",
  showGrid: "Show the grid behind the canvas.",
  snapToObjects: "A dragged note snaps to the edges of its neighbors.",
  defaultLineColor: "The slate's line color: every connector and every note's line color takes it, as the Colors panel does.",
  infographic:
    "The infographic this slate is: the app's record of its sections, facts and theme, or null when it is an ordinary slate.",
  space3d:
    "The slate's real size and 3D: {mmPerUnit (mm one canvas unit is), unit (sizes are shown in), thickness (canvas units, for notes with none)}. null is none.",
};

type Table = Record<string, { description?: string }>;

/** Put the words in the key tables of an operations module. */
export function describeKeys({ NODE_KEYS, NODE_INTENT_KEYS, CONNECTOR_KEYS, SLATE_KEYS }: { NODE_KEYS: Table; NODE_INTENT_KEYS: Table; CONNECTOR_KEYS: Table; SLATE_KEYS: Table }): void {
  for (const [table, words] of [[NODE_KEYS, NOTE_WORDS], [NODE_INTENT_KEYS, NOTE_WORDS], [CONNECTOR_KEYS, CONNECTOR_WORDS], [SLATE_KEYS, SLATE_WORDS]] as const) {
    for (const key of Object.keys(table)) if (key in words) table[key].description = words[key];
  }
}
