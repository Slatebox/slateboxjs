/** The sentences people and agents read about a slate's solids, and how a note is named in them. Pure. */

const NAME_MAX = 80, SHORT = 40;
/** Control characters, what turns text round, and halves of a character. */
const UNSEEN = /[\u0000-\u001f\u007f-\u009f\u2028\u2029\u202a-\u202e\u2066-\u2069]|[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]/g;

const cut = (text: string, most: number) => { const letters = Array.from(text); return letters.length > most ? letters.slice(0, most - 1).join("").trimEnd() + "…" : text; };

/** Words on one line, at most 80 characters; "" for none. */
export const oneLine = (text: unknown): string => (typeof text === "string" || typeof text === "number" ? cut(String(text).slice(0, 2000).replace(UNSEEN, " ").replace(/\s+/g, " ").trim(), NAME_MAX) : "");

export const partName = (id: string, words: string): string => words || `Part ${id}`;
/** How a sentence names a note: its words in quotes, else what it is and its id. */
export const say = (what: string, id: string, words?: string): string => (words ? `“${cut(words, SHORT)}”` : `${what} ${id}`);
/** "“A”, “B” and 3 more" */
export function list(names: string[], most = 3): string {
  const shown = names.length > most + 1 ? names.slice(0, most) : names, more = names.length - shown.length;
  const all = more ? [...shown, `${more} more`] : shown;
  return all.length < 2 ? all.join("") : `${all.slice(0, -1).join(", ")} and ${all[all.length - 1]}`;
}
export const count = (n: number, one: string, many = one + "s"): string => `${n} ${n === 1 ? one : many}`;
/** The first letter of a sentence, a capital. */
export const sentence = (text: string): string => text[0].toUpperCase() + text.slice(1);

/** Why there is no part, or no file, where there is too much to work out (work.ts). */
export const TOO_MANY = "This slate has more shapes over each other than 3D can work out at once. Move them apart, or take fewer at a time.";
export const tooMuchIn = (name: string): string => `${sentence(name)} has more notes and holes over each other than 3D can work out at once. Take some of them away, or split it into two parts.`;
