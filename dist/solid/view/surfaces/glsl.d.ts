/**
 * What a note is made of, drawn in the working view: a glaze, glass, metal or a lamp, lit by a painted room (no picture, no
 * file). Put into the view's own shaders (../scene.ts) by ../solid-surfaces.ts. A note that has no surface leaves by the
 * first line, with the numbers it had: it is the same to the last bit.
 */
/** One line of the view's shaders with something else in its place. A line that is not there says so at once: the view's shaders have changed. */
export declare function swap(text: string, from: string, to: string): string;
/** Of the shaders for glass: they draw what has a number here for how solid it is, and nothing else. */
export declare const glassOnly: (vertex: string) => string;
export declare const skinned: {
    vertex: (own: string) => string;
    fragment: (own: string) => string;
};
/** A lamp casts no shadow, and has no dark round its foot; glass neither. */
export declare const lampless: (own: string) => string;
/** The light round a lamp's foot, on what it stands on: a short line of it at a time, and of what lies over each other only the brightest. out4: how far it reaches, and its item. */
export declare const HALO: {
    vertex: (border: string) => string;
    fragment: string;
};
