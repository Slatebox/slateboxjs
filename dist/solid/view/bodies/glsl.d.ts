/** The surface. own: the view's shader for solid things, its head and the stage's answers with it. */
export declare const SKIN: {
    vertex: (own: string) => string;
    fragment: (own: string) => string;
};
/** Words and pictures: they swing with their note and bend round a drum, and the shadow counts for them as it does for the surface under them (SKIN, shaded). kind 3 is the whole flat note, gone as soon as its body is up; kind 4 the light round a lamp, which comes with it. */
export declare const STICKS: {
    vertex: (own: string) => string;
    fragment: (own: string) => string;
};
/** Edges are for a drawn look and for the exact parts; a body has its own. The border's strips are the border of a flat note: as high as its body's top, which has a little of its height even then and would hide their inner half. */
export declare const LINES: {
    edges: (own: string) => string;
    border: (own: string) => string;
};
