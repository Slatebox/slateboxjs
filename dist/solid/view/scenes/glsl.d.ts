/** Every vertex shader of the stage. From level on down there is no floor, nor the dark that lies on it. */
export declare const everyVertex: (own: string) => string;
/** The surface: its back has the light and the colors of its front. vTurns: .25 where the back is the front turned over, .15 where only left for right, else the front seen through, as cut from paper; 1 more for a drawing in relief, whose front stays as it lies. Its walls go with the side that is looked at. */
export declare const surface: {
    vertex: (own: string) => string;
    fragment: (own: string) => string;
};
/** Words and lying pictures: one of each, on the side that is looked at, the right way round and the right way up. */
export declare const words: (own: string) => string;
/** The floor: with a space round it, the slate's own ground where the light falls, and nothing past that but the lines of a drafting board. Its noise is in how much of the page is seen too, or a pool of colored light shows its steps. */
export declare const floor: (own: string) => string;
/** The space: from one color under the horizon to another overhead, turning a little with the camera. uKind: how much there is of its stars, of a paper's grain and of the lines on the floor. The stars go round once in a whole turn. */
export declare const SPACE: {
    vertex: string;
    fragment: string;
};
/** What is see-through hides what is behind it (its nearest faces only are drawn), but from below what holds others does not. */
export declare const depth: (own: string) => string;
