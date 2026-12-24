// What the main entry puts on window for a page that loads it with a script tag. The browser's own Node must stay: svg.js
// asks `value instanceof window.Node` whether it was given an element, and drew text on a path as an empty text without it.
import { expect, it } from "vitest";

it("leaves the browser's Node alone, and gives the engine's a name of its own", async () => {
  const own = window.Node;
  const engine = await import("../../src/index");
  expect(window.Node).toBe(own);
  expect(document.createElement("i")).toBeInstanceOf(window.Node);
  expect((window as any).SlateNode).toBe(engine.Node);
  expect((window as any).Slatebox).toBeTruthy();
});
