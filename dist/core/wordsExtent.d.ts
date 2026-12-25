export type Box = {
    x: number;
    y: number;
    width?: number;
    height?: number;
};
/** Whether this is a box, every side of it a number. */
export declare const isBox: (box?: Box | null) => box is Required<Box>;
/**
 * The box round some boxes or points (of none: x is Infinity), grown so that `words` (lineWords) reach no further than
 * `room` past it: the room a frame leaves round the notes.
 */
export declare function extent(boxes: Box[], words?: Box[], room?: number): Required<Box>;
/** A note's box as it is seen: turned by `angle` degrees about its middle. What is no number counts as 0. */
export declare function turnedBox(note: Partial<Box>, angle?: number): Required<Box>;
/** What each board draws round itself (its name and legend: workshops/boardChrome.ts), as `read` finds its box. */
export declare function chromeBoxes(slate: any, read: (chrome: any) => Box | null | undefined): Box[];
/**
 * The boxes of the words on the lines between these notes, as last drawn (nothing is measured). A line that curves round
 * beside its notes carries its words outside their box, where a fit or an export cut them off.
 */
export declare function lineWords(nodes: any[]): Required<Box>[];
