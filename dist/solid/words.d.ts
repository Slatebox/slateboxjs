/** The sentences people and agents read about a slate's solids, and how a note is named in them. Pure. */
/** Words on one line, at most 80 characters; "" for none. */
export declare const oneLine: (text: unknown) => string;
export declare const partName: (id: string, words: string) => string;
/** How a sentence names a note: its words in quotes, else what it is and its id. */
export declare const say: (what: string, id: string, words?: string) => string;
/** "“A”, “B” and 3 more" */
export declare function list(names: string[], most?: number): string;
export declare const count: (n: number, one: string, many?: string) => string;
/** The first letter of a sentence, a capital. */
export declare const sentence: (text: string) => string;
/** Why there is no part, or no file, where there is too much to work out (work.ts). */
export declare const TOO_MANY = "This slate has more shapes over each other than 3D can work out at once. Move them apart, or take fewer at a time.";
export declare const tooMuchIn: (name: string) => string;
