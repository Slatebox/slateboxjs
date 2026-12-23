// An older two-color fill ("a-b") is drawn as a gradient when it is a short text; a longer one is no pair of colors, and
// the note is drawn without a gradient.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

const proto = (window as any).Element.prototype;
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox ??= () => ({ x: 0, y: 0, width: 100, height: 20 });
});
let made: Slate[] = [];
afterEach(() => {
  for (const slate of made) try { slate.destroy(); } catch {}
  made = [];
  document.body.innerHTML = "";
});

async function stopsOf(backgroundColor: any): Promise<string[]> {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const slate = new Slate(el, {} as any);
  made.push(slate);
  await slate.loadJSON(JSON.stringify({ options: { name: "t" }, nodes: [{ options: { id: "a", text: "a", shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 200, height: 100, backgroundColor }, relationships: { associations: [] } }] }) as any);
  await new Promise((r) => setTimeout(r, 50));
  return Array.from(slate.canvas.node.querySelectorAll("stop")).map((s) => s.getAttribute("stop-color") ?? "");
}

it("two plain colors, in any form a note takes, are drawn as a gradient", async () => {
  for (const c of ["#ff0000", "navy", "rgb(10 20 30 / 50%)", "rgba(1,2,3,0.5)"]) expect(await stopsOf(`${c}-#0000ff`), c).toHaveLength(2);
});

it("a longer text, or a list holding one, draws no gradient", async () => {
  for (const c of ["x".repeat(200), "a color of many words ".repeat(10)]) {
    expect(await stopsOf(`${c}-#0000ff`), c.slice(0, 12)).toHaveLength(0);
    expect(await stopsOf([`${c}-#0000ff`] as any), `a list: ${c.slice(0, 12)}`).toHaveLength(0);
  }
});
