/**
 * The kinds of art a design asks for at one tap, and what each one is told on top of DRAW_GUIDE. Lowercase prose, no
 * placeholders: hosts may show or edit it. What a kind must be that can be made sure of (a tile that repeats, six icons,
 * a cut edge) is made sure of in finish.ts, whatever the answer.
 */
export const ART_KINDS = ["scene", "object", "sticker", "pattern", "border", "icons", "logo"] as const;
export type ArtKind = (typeof ART_KINDS)[number];
export const isArtKind = (value: unknown): value is ArtKind => (ART_KINDS as readonly unknown[]).includes(value);

/** What each kind is called where a person picks one, and a line of what they get. */
export const ART_KIND_NAMES: Readonly<Record<ArtKind, { title: string; says: string; try: string }>> = Object.freeze({
  scene: { title: "Scene", says: "A whole place, painted to the edges", try: "a market street at dusk" },
  object: { title: "One thing", says: "One thing on a clear background", try: "a stack of pancakes" },
  sticker: { title: "Sticker", says: "One thing with a white cut edge", try: "a smiling avocado" },
  pattern: { title: "Pattern", says: "Repeats with no seams", try: "lemons and leaves" },
  border: { title: "Border", says: "Runs round the edge, open in the middle", try: "a vine with small berries" },
  icons: { title: "Six icons", says: "A set of six that match", try: "a bakery: bread, cake, coffee, oven, delivery, hours" },
  logo: { title: "Logo mark", says: "A simple mark, no words", try: "a fox curled into a circle" },
});

/** Every kind's first words, and what holds for all of them. */
const EVERY = [
  "This drawing is art for a finished design (a post, a poster, a card), so these rules come before the ones above where they differ.",
  "- Never draw words, letters, numbers or a stand-in for them (no wavy lines on a sign, no blocks that look like text). The words of the design are real text placed beside or over the art. A sign, a label or a page in the picture stays blank.",
  "- Paint with the colors you are given, exactly as written, and with lighter or darker shades of them. What must keep its natural color whatever the design's colors become (skin, hair) goes in a group whose id starts with keep-, such as keep-face.",
].join("\n");

export const ART_GUIDES: Readonly<Record<ArtKind, string>> = Object.freeze({
  scene: [
    EVERY,
    "- It is a whole scene that fills a picture frame. Paint every part of the frame, edge to edge and into all four corners, starting with a rect that covers the viewBox. No rounded frame, no margin, no border.",
    "- Three depths: a quiet, pale background, a middle that sets the place, and a foreground with the subject. The subject is large (about half the frame's height) and sits a third of the way in, not in the center. Things may run off the edges.",
    "- Leave one calm area of a single color, about a third of the frame, where the design's words may go: a sky, a wall, a field.",
    "- One light, one time of day. Far things are paler and closer in color to the background than near ones.",
  ].join("\n"),
  object: [
    EVERY,
    "- It is one single thing on a transparent background, cut out: no scene, no ground, no background shape, and no shadow under it.",
    "- Show the view that says what it is at once (three quarters for a box, side on for a bicycle, from above for a plate). It fills the frame to a margin of 5 percent on its longer side.",
    "- Give it two or three details someone would smile at, and nothing that floats apart from it.",
  ].join("\n"),
  sticker: [
    EVERY,
    "- It is a sticker: one bold thing on a transparent background, all of it in one piece with nothing apart from it. The white cut edge and its shadow are added afterward: do not draw them, or any other outline round the whole.",
    "- Bolder and simpler than an ordinary drawing: a chunky silhouette with rounded corners, no thin parts sticking out, few and large shapes, strong contrast inside. It must read at the size of a thumbnail. If it is a creature, or could have a face, a simple happy face is welcome.",
    "- No ground and no shadow under it. It fills the frame to a margin of 5 percent.",
  ].join("\n"),
  pattern: [
    EVERY,
    "- It is one tile of a repeating pattern. The viewBox is 0 0 400 400, whatever shape is asked for. The first shape is a rect that covers the tile, in the palest or the deepest of the colors.",
    "- Draw six to nine motifs of two or three kinds: a large one, a middle one and a few small fillers. Turn each a different way. Space them evenly, as if scattered by hand, with gaps between them about a third of a motif wide, so that no row, column or empty band shows when the tile repeats.",
    "- Let two or three motifs run over the tile's edges. Draw each of those once and whole, past the viewBox. Its other half is added on the opposite side for you: never draw that half yourself, and keep the place where it will appear clear of other motifs.",
    "- Each motif is a group of its own, directly inside the svg. Nothing else runs across the tile: no large shapes, no lines from side to side, no shadows, no gradients on the background.",
  ].join("\n"),
  border: [
    EVERY,
    "- It is a border round a page, made from two pieces that are repeated for you. The viewBox is 0 0 200 100. Draw exactly two groups, directly inside the svg: <g id=\"corner\"> in the left square, x 0 to 100 and y 0 to 100, and <g id=\"edge\"> in the right square, x 100 to 200 and y 0 to 100. No background and nothing outside them.",
    "- The corner is the top left corner of the page. Whatever runs along the border leaves it on its right side (at x 100) and on its bottom side (at y 100), at the same distance from the outside on both. Put the largest motif here.",
    "- The edge is the stretch of the top side that follows, and is repeated side by side: whatever reaches x 100 also reaches x 200 at the same height, going the same way and as thick. It starts where the corner ends, so the line between them never breaks.",
    "- The outside of the page is at y 0. The heavy part stays within y 10 to 60, so the middle of the page is open. Small parts may hang down to y 85.",
    "- The same pieces are turned to make the other sides, so nothing in them may have a right way up: leaves, ribbons, beads, waves and shapes, not houses or people.",
  ].join("\n"),
  icons: [
    EVERY,
    "- It is a set of six icons in one hand. The viewBox is 0 0 300 200: three across and two down, each in a square of 100. Draw exactly six groups, directly inside the svg, with the ids icon-1 to icon-6 from left to right and top to bottom. The first child of each group is a <title> with its name in one or two words. No background, no frames round them.",
    "- If the words list things, draw those in that order. If they name a subject, choose the six things that belong to it most, each a different thing with a different outline.",
    "- Each icon fills 72 units of its square on its longer side and is centered in it, so all six look the same size. One line weight, one corner radius, one point of view (straight on) and the same two or three colors, used the same way in each.",
    "- Three to eight shapes an icon. Each must read at 32 pixels: no detail thinner than 4 units.",
  ].join("\n"),
  logo: [
    EVERY,
    "- It is a simple logo mark, not a picture: one idea, drawn in 3 to 10 shapes and at most three colors, flat. No gradients, no blurs, no shadows, no highlights, no thin lines.",
    "- Build it from circles, straight lines and arcs that share centers and widths, so it looks measured. Use the space between shapes as part of the drawing. It must read at 24 pixels and in a single color.",
    "- Transparent background, viewBox 0 0 400 400, the mark centered and filling it to a margin of 8 percent. No ring or badge round it unless it is asked for.",
  ].join("\n"),
});

/** How a kind fills the note it lands in: a scene covers it, a thing shows whole. */
export const ART_FIT: Readonly<Record<ArtKind, "meet" | "slice">> = Object.freeze({ scene: "slice", object: "meet", sticker: "meet", pattern: "slice", border: "meet", icons: "meet", logo: "meet" });
/** The kinds drawn in a frame of their own, whatever shape they are for. */
export const OWN_FRAME: ReadonlySet<ArtKind> = new Set(["pattern", "border", "icons", "logo"]);
