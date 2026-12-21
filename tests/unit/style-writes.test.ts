// Every place the engine itself writes a value a browser may load something for, that is not a literal
// (scripts/style-writes.mjs), is listed in style-writes.json with why it is safe. A new one fails until it is read, its
// value is checked where it is written, and it is listed.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const list = (source?: string): string[] => JSON.parse(execFileSync(process.execPath, [join(__dirname, "../../scripts/style-writes.mjs"), ...(source ? ["-"] : [])], { input: source ?? "", encoding: "utf8" }));
const SAFE: Record<string, string> = JSON.parse(readFileSync(join(__dirname, "style-writes.json"), "utf8"));

describe("what the engine writes into styles, markup and addresses", () => {
  it("is on the list, each with its reason", () => {
    const found = list();
    expect(found.filter((line) => !SAFE[line]), "read each new one, check its value where it is written, and list it").toEqual([]);
    expect(Object.keys(SAFE).filter((line) => !found.includes(line)), "no longer written: take it off the list").toEqual([]);
  }, 60000);

  it("sees a new one", () => {
    expect(list('el.setAttribute("fill", user.color); el.style.background = c; el.style.cssText += c; s.setProperty(k, v); el.innerHTML = m; img.src = a; export const N = () => <p style={{ background: d, top: 1 }}><img src={b} /></p>;'))
      .toEqual(['"fill" = user.color', "background = c", "cssText = c", "k = v", "innerHTML = m", "src = a", "background = d", "src = b"]);
    expect(list('el.setAttribute("fill", "red"); el.style.background = on ? "#fff" : "none"; el.setAttribute("data-id", id); el.textContent = words;')).toEqual([]);
  }, 60000);
});
