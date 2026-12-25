/**
 * The rules of a page (along.ts) for what draws one (view.ts and the files it is made of), handed over by link.ts from the
 * design part. Imported, they and what they share with the slate would split both files' chunks, and every first load.
 */
export type Rules = typeof import("./along");
export declare let rules: Rules;
export declare const useRules: (part: Rules) => typeof import("./along");
