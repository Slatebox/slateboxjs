/**
 * The kinds of art a design asks for at one tap, and what each one is told on top of DRAW_GUIDE. Lowercase prose, no
 * placeholders: hosts may show or edit it. What a kind must be that can be made sure of (a tile that repeats, six icons,
 * a cut edge) is made sure of in finish.ts, whatever the answer.
 */
export declare const ART_KINDS: readonly ["scene", "object", "sticker", "pattern", "border", "icons", "logo"];
export type ArtKind = (typeof ART_KINDS)[number];
export declare const isArtKind: (value: unknown) => value is ArtKind;
/** What each kind is called where a person picks one, and a line of what they get. */
export declare const ART_KIND_NAMES: Readonly<Record<ArtKind, {
    title: string;
    says: string;
    try: string;
}>>;
export declare const ART_GUIDES: Readonly<Record<ArtKind, string>>;
/** How a kind fills the note it lands in: a scene covers it, a thing shows whole. */
export declare const ART_FIT: Readonly<Record<ArtKind, "meet" | "slice">>;
/** The kinds drawn in a frame of their own, whatever shape they are for. */
export declare const OWN_FRAME: ReadonlySet<ArtKind>;
