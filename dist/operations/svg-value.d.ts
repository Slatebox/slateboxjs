/**
 * Whether a value, a style or a sheet has more brackets than any drawing's, or more than eight color-mix() calls or escapes.
 * A browser reads each bracket in the one before and has room for only so many, and a color-mix() in a color-mix() takes
 * it far longer than its length. So it is seen from the text, before a browser has it, and every one counts: one in a
 * quote or a comment may only look closed.
 */
export declare const deep: (css: string) => boolean;
/** The value with the calls above taken out (url(#id) leaves its #id): what is left holds no "(" when it calls nothing else and is not deep. */
export declare const withoutCalls: (value: string) => string;
/** Whether a value loads nothing: it calls nothing but the above, and spells nothing with an escape. */
export declare const loadsNothing: (value: unknown) => boolean;
