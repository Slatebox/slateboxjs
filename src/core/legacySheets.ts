/**
 * legacySheets.ts: the <style> sheets of a legacy shape (legacySvg.ts). The canvas entry takes legacySheetsLazy.ts in its
 * place, for few icons have one.
 */
export type Styled = Element & ElementCSSInlineStyle & { css?: string };

/**
 * What a shape's <style> sheets say, written onto the elements it is for: a stronger selector's or a later rule's after the
 * others', an element's own style last of all. The app's reader of a deck's drawing has the same rule (svg-sheet.mjs):
 *   - a selector is a tag, .class, #id or several of those together, in at most four steps down (g .a rect.b). Any other,
 *     and every @ rule, is left out;
 *   - it is matched here, with an index of the elements, up to MAX_MATCHING; what it writes is counted, up to three times
 *     the drawing's own length and 2,000,000 characters. Past either, the shape is drawn without its sheets' styles, never with half of them;
 *   - only drawing properties are written, and made() checks each value;
 *   - the browser never reads a sheet, only what is written onto an element: the sheet's text is taken apart here.
 */
const MAX_MATCHING = 3e5;
const DRAWS = /^\s*(fill|stroke|stop|flood|lighting|color|font|text|letter|word|white|writing|direction|unicode|dominant|alignment|baseline|paint|opacity|display|visibility|marker|clip|mask|filter|transform|vector|shape|image|mix|isolation)\b/i;
function writeSheets(well: Element, length: number): void {
  const rules: [number, string[][], string][] = [];
  const index = new Map<string, Set<Styled>>();
  const all = well.querySelectorAll<Styled>("*");
  for (const el of all) {
    el.css = "";
    for (const key of [el.localName, "#" + el.id, ...Array.from(el.classList, (name) => "." + name)]) {
      index.set(key, (index.get(key) ?? new Set()).add(el));
    }
  }
  for (const el of well.querySelectorAll("style")) {
    let depth = 0, text = "", head = "";
    // (without its comments; and it may end in the middle of its last rule)
    if (!/print/.test(el.media)) for (const piece of (el.textContent!.replace(/\/\*[^]*?(\*\/|$)/g, "") + "}").split(/([{}])/)) {
      if (piece === "{") {
        // (what stands before a rule, in a rule or after an @import, is a piece of its own, and no declaration)
        if (!depth++) head = text.split(";").pop()!;
        text += ";";
      } else if (piece !== "}") {
        if (depth < 2) text += piece;
      } else if (depth && !--depth) {
        const css = text.split(";").filter((one) => DRAWS.test(one)).join(";") + ";";
        text = "";
        // (a list inside a selector is not a list of selectors: a rule with one is left out whole)
        for (const selector of head.split(/[([]/.test(head) ? "{" : ",")) {
          const steps = selector.trim().split(/\s+/);
          // (a part is a tag, a .class or an #id)
          if (steps.length < 5 && /^[-\w.#\s\x80-\uffff]{0,1000}$/.test(selector)) rules.push([steps.length + selector.split(".").length * 1e4 + selector.split("#").length * 1e8, steps.map((step) => step.split(/(?=[.#])/)), css]);
        }
      }
    }
  }
  let work = MAX_MATCHING, written = Math.min(length * 3 + 1e4, 2e6);
  const is = (el: Element, step: string[]) => step.every((part) => (work--, index.get(part)?.has(el as Styled)));
  for (const [, steps, text] of rules.sort((a, b) => a[0] - b[0])) {
    const last = steps.pop()!;
    for (const el of index.get(last[0]) ?? []) {
      // (the nearest element above that fits a step is as good as any above it)
      let left = is(el, last) ? steps.length : -1;
      for (let at = el.parentElement; left > 0 && at && work > 0; at = at.parentElement) if (is(at, steps[left - 1])) left--;
      if (!left) {
        written -= text.length;
        el.css += text;
      }
      if (written < 0 || work < 0) return all.forEach((one) => (one.css = ""));
    }
  }
}

/** What writes a shape's sheets onto its elements. (again: the canvas entry's, which calls it once this is here.) */
export const sheetWriter = (_again?: () => void): typeof writeSheets | undefined => writeSheets;
