/**
 * A presentation's own answers in the view's shaders (Answers in ../scene.ts), and what only a presentation draws. Every
 * number that differs from note to note while something moves is worked out here from where it was at the press, where it
 * goes, and the time since: nothing is sent to the graphics card during a move but a few uniforms.
 */
import type { Answers } from "../scene";
/** To a note: base, height, light (each: from, to, speed, start), their lengths and when a link's light wakes it, that length and how much of it is seen, its layer's move and whether it is a floor to others, what it stands on and how light its own color is, its fill, how it gets up (radians, about which line, how far up its place) and the drum its words bend round, its turn, that drum's middle, what it is made of and whether its border is as wide on the screen at any zoom. */
export declare const NOTE_TEXELS = 10;
/** To a line: its two notes and its heights over them, how far along the light is, how strong it glows, the rest, its dashes (length, gap, from, to), how far its ends follow a note that gets up, and how high it is on a slate that lies flat. */
export declare const LINE_TEXELS = 7;
export declare const stageAnswers: (row: number) => Answers;
/** Part of a shader put in another's place. The two are written together, and a test makes sure that they still fit. */
export declare function swap(text: string, from: string, to: string): string;
/** The dark at a foot goes on under a note that floats, as dark as at its outline: the note's own underside, laid on what is below it. With the hem's own fragment shader. */
export declare const stageUnder: (hem: string) => string;
/** Words know the shadow that falls on them: the view's own shaders with the floor's way to look it up (SHADOW in ../scene.ts), which `LIT_WORDS` asks. vGraze: how dark it is there without one, and how much one counts (../bodies/glsl.ts, STICKS). It comes before their own text, which the bodies put theirs in the place of. */
export declare const STAGE_WORDS: {
    vertex: (own: string, shadow: string) => string;
    fragment: (own: string, shadow: string) => string;
};
export declare const STAGE_FLOOR: {
    /** After the floor's own vertex shader has its place `p`. */
    vertex: (own: string) => string;
    /**
     * The floor is the page behind the canvas: what is drawn here is only how much darker or lighter it is. Darker is black
     * laid over it; a color it keeps more of, and all light above its own, is added.
     */
    fragment: (own: string) => string;
};
/** The light round a link: the line's own strip, seven times as wide, soft at both sides and both ends. It lies on what the line runs over and turns to the reader where the line is steep. */
export declare const GLOW: {
    vertex: (line: string) => string;
    fragment: string;
};
