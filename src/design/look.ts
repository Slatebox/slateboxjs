/** Looks: the changes that put one on. Pure: they return ordinary plan changes, and a page draws nothing until those are applied. */
import type { SlateOperation } from "../operations/contract";
import { field } from "./fields";
import { WORN_IN } from "./settle";
import type { Look, StyleRefs } from "./types";

type Note = { options: Record<string, any> };
type Slate = { nodes: ReadonlyArray<Note> };
type Part = keyof StyleRefs;

/** What a note has where a token is worn. The canvas's own name for a text color comes first, as it draws it. */
const worn = (options: Record<string, any>, part: Part) => (part === "text" ? (options.fontColor ?? options.foregroundColor) : options[WORN_IN[part]]);
/** The tokens a note names, by the part each is worn in. A part a later version wrote is kept on the note, and left alone here. */
const tokensOf = (refs: StyleRefs) => Object.entries(refs).filter(([part]) => Object.keys(WORN_IN).includes(part)) as Array<[Part, keyof Look["tokens"]]>;
const same = (a: unknown, b: unknown) => `${a ?? ""}`.trim().toLowerCase() === `${b ?? ""}`.trim().toLowerCase();

/** The changes that make a note wear a look: these tokens, or those it already names. A token the look does not have changes nothing. */
export function wear(note: Note, look: Pick<Look, "tokens">, tokens?: StyleRefs): Record<string, any> {
  const refs = tokens ?? field(note.options, "styleRefs") ?? {};
  const changes: Record<string, any> = tokens ? { design: { wears: { ...tokens } } } : {};
  for (const [part, token] of tokensOf(refs)) {
    const value = look.tokens[token];
    if (value !== undefined) changes[WORN_IN[part]] = value;
  }
  return changes;
}

export interface Restyle {
  /** The look on the set, then one change per color and font: at most 18, however many notes there are. Empty when nothing changes. */
  operations: SlateOperation[];
  /** What stays as it is: someone gave the note another value by hand, or it is locked. */
  kept: Array<{ noteId: string; part: Part; why: "changed" | "locked" }>;
}

/**
 * Put a look on a set. Every note on its pages (and each page and the set itself) that wears a token takes the new value,
 * unless what it has is not what the old look gave it: then a person chose it, and it stays.
 */
export function restyle(slate: Slate, setId: string, look: Omit<Look, "v">): Restyle {
  const set = slate.nodes.find((note) => note.options.id === setId);
  if (!set) return { operations: [], kept: [] };
  const old = field(set.options, "look");
  const pages = new Set([setId, ...slate.nodes.filter((note) => field(note.options, "pageSet") === setId).map((note) => note.options.id)]);
  const kept: Restyle["kept"] = [];
  const groups = new Map<string, { key: string; value: unknown; ids: string[] }>();
  for (const { options } of slate.nodes) {
    // A page is in its set by pageSet; everything else by the page it is on.
    if (!pages.has(options.id) && !pages.has(options.pageId)) continue;
    for (const [part, token] of tokensOf(field(options, "styleRefs") ?? {})) {
      const value = look.tokens[token], had = old?.tokens[token], has = worn(options, part);
      if (value === undefined || same(has, value)) continue;
      if (had !== undefined && !same(has, had)) kept.push({ noteId: options.id, part, why: "changed" });
      else if (options.isLocked === true) kept.push({ noteId: options.id, part, why: "locked" });
      else {
        const key = WORN_IN[part], group = `${key} ${value}`;
        if (!groups.has(group)) groups.set(group, { key, value, ids: [] });
        groups.get(group)!.ids.push(options.id);
      }
    }
  }
  const next = { name: look.name, tokens: { ...look.tokens } };
  const renamed = !old || JSON.stringify([old.name, sorted(old.tokens)]) !== JSON.stringify([next.name, sorted(next.tokens)]);
  return {
    operations: [
      ...(renamed ? [{ kind: "update_nodes", target: { ids: [setId] }, changes: { page: { look: next } } } as SlateOperation] : []),
      ...[...groups.values()].map(({ key, value, ids }) => ({ kind: "update_nodes", target: { ids }, changes: { [key]: value } }) as SlateOperation),
    ],
    kept,
  };
}

const sorted = (tokens: object) => Object.entries(tokens).sort(([a], [b]) => (a < b ? -1 : 1));
