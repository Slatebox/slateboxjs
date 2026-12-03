/**
 * normalizePlan: the few repairs to a model's plan whose meaning is not in doubt, made before
 * validatePlan reads it. It never invents a value: a field it cannot read one way only is left as
 * it is, for validatePlan to refuse with its own words.
 *
 *   - A whole number written as a string ("3", " 12 ") where the contract takes a number
 *     (add_nodes count, x, y, width, height; arrange_nodes gap) becomes that number.
 *   - An add_nodes with no count but a list of new note ids adds exactly those notes: count is
 *     ids.length. (Without ids there is nothing to read a count from, so it stays missing.)
 *   - A note's text alignment written as "center" or "centre" (the CSS word models reach for; the
 *     contract's word is "middle"), or a contract word in other letter case ("Left", "MIDDLE"), in
 *     add_nodes style or update_nodes changes, becomes the contract's word. 2026-12-03: Muse's
 *     first Ask Slatebox plan was refused for textXAlign "center".
 *
 * Everything else (a renamed field, a zero, a fraction where an integer is required, a field on the
 * wrong kind) is left alone. The input is not changed; `changes` says what was repaired, in words.
 */
import { isObject } from "./keys/values";
import { TEXT_X_ALIGN, TEXT_Y_ALIGN } from "./keys/node";

export interface NormalizedPlan {
  plan: any;
  /** One line per repair, "Operation 3 count \"2\" read as 2.", for logs and tests. */
  changes: string[];
}

const NUMBER_TEXT = /^\s*-?\d+(?:\.\d+)?\s*$/;
const INTEGER_TEXT = /^\s*\d+\s*$/;

/** The numeric fields each kind takes, and whether each must be a whole number. */
const NUMERIC_FIELDS: Record<string, Record<string, "integer" | "number">> = {
  add_nodes: { count: "integer", x: "number", y: "number", width: "number", height: "number" },
  arrange_nodes: { gap: "number" },
};

/** The alignment fields, the contract's words, and the other spellings read as one of them. */
const ALIGN_FIELDS: Record<string, readonly string[]> = { textXAlign: TEXT_X_ALIGN, textYAlign: TEXT_Y_ALIGN };
const ALIGN_ALIASES: Record<string, string> = { center: "middle", centre: "middle" };
/** Where an operation kind carries note fields. */
const NOTE_FIELDS_AT: Record<string, string> = { add_nodes: "style", update_nodes: "changes" };

function alignWord(field: string, value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const word = value.trim().toLowerCase();
  const read = ALIGN_ALIASES[word] ?? word;
  return ALIGN_FIELDS[field].includes(read) && read !== value ? read : undefined;
}

export function normalizePlan(plan: unknown): NormalizedPlan {
  if (!isObject(plan) || !Array.isArray(plan.operations)) return { plan, changes: [] };
  const changes: string[] = [];
  const operations = plan.operations.map((operation: unknown, index: number) => {
    if (!isObject(operation) || typeof operation.kind !== "string") return operation;
    const prefix = `Operation ${index + 1}`;
    const numeric = NUMERIC_FIELDS[operation.kind];
    const at = NOTE_FIELDS_AT[operation.kind];
    if (!numeric && !at) return operation;
    const next: Record<string, any> = { ...operation };
    if (at && isObject(next[at])) {
      for (const field of Object.keys(ALIGN_FIELDS)) {
        const read = alignWord(field, next[at][field]);
        if (read === undefined) continue;
        changes.push(`${prefix} ${at}.${field} ${JSON.stringify(next[at][field])} read as "${read}".`);
        next[at] = { ...next[at], [field]: read };
      }
    }
    for (const [field, type] of Object.entries(numeric ?? {})) {
      const value = next[field];
      if (typeof value !== "string") continue;
      if (!(type === "integer" ? INTEGER_TEXT : NUMBER_TEXT).test(value)) continue;
      next[field] = Number(value);
      changes.push(`${prefix} ${field} ${JSON.stringify(value)} read as ${next[field]}.`);
    }
    if (
      operation.kind === "add_nodes" &&
      next.count === undefined &&
      Array.isArray(next.ids) &&
      next.ids.length > 0 &&
      next.ids.every((id: unknown) => typeof id === "string" && id.length > 0)
    ) {
      next.count = next.ids.length;
      changes.push(`${prefix} count read as ${next.count}, one note per id.`);
    }
    return next;
  });
  return changes.length ? { plan: { ...plan, operations }, changes } : { plan, changes };
}
