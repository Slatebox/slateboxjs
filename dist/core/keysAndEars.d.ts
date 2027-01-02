/** The note the focus was on when it went, and the notes after and before it in the tab order then (ids). */
export interface FocusLeft {
    id: string;
    beside: (string | undefined)[];
}
/** From here on `slate` keeps the keyboard's place, says an undo once, and marks the selected notes as such. */
export declare function keysAndEars(slate: any): void;
