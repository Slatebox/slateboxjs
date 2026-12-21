// slateboxjs/draw in a browser: a described drawing lands as a real note, a hostile answer never reaches the page, and
// the note is recolored, undone, redone and saved like any other.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const FOX = readFileSync("tests/fixtures/drawings/fox.svg", "utf8");

test("a described drawing lands on the slate as a note", async ({ page }) => {
  const outside: string[] = [];
  page.on("request", (request) => { if (!/^(http:\/\/localhost|data:|blob:)/.test(request.url())) outside.push(request.url()); });
  await page.goto("/");
  await page.waitForFunction(() => (window as any).Slatebox);
  const result = await page.evaluate(async (fox) => {
    const path = "/src/draw/index.ts";
    const draw = await import(/* @vite-ignore */ path);
    const sb = (window as any).Slatebox;
    const { applySlateOperations } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string);
    const div = document.createElement("div");
    div.id = "drawCanvas";
    div.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const slate = await new sb.slate({ container: "drawCanvas", allowCollaboration: false }, {}).init();
    const live = slate.v2 ?? slate;
    // Longer than the pause that groups edits into one undo step (UndoRedo debounceMs, 500).
    const wait = () => new Promise((r) => setTimeout(r, 700));
    const hostile = fox.replace("<path", `<image href="https://example.test/a.png" onerror="window.__ran=1"/><path`);
    const prompts: string[] = [];
    const answers = [hostile, "Here you go:\n```svg\n" + fox + "\n```"];
    const drawing = await draw.drawSvg({ describe: "a sleeping fox", generate: (p: string) => { prompts.push(p); return answers.shift(); } });
    applySlateOperations(live, draw.drawingPlan(drawing, { x: 120, y: 90, width: 360, id: "fox" }));
    await wait();
    const art = () => document.querySelector('#drawCanvas [data-node-id="fox"] [data-sb-artwork]') as SVGElement | null;
    // The note's rendered box. (An inner <svg>'s own client rect is the extent of what is drawn in it, and a fox is not square.)
    const box = document.querySelector('#drawCanvas [data-node-id="fox"]')?.getBoundingClientRect();
    const shapes = art()?.querySelectorAll("path, circle, ellipse").length ?? 0;
    const title = art()?.querySelector("title")?.textContent;
    const plain = draw.recolorDrawing(drawing.svg, { [draw.drawingColors(drawing.svg)[0]]: "#123456" });
    applySlateOperations(live, draw.redrawPlan({ svg: plain, title: "Fox" }, "fox"));
    await wait();
    const recolored = art()?.outerHTML.includes("#123456");
    const options = () => live.nodes.allNodes.find((n: any) => n.id === "fox")?.options;
    const box0 = [options().backgroundColor, options().borderWidth];
    const stored = [options().width, options().height];
    live.undoRedo.undo();
    await wait();
    const undone = !art()?.outerHTML.includes("#123456") && !!art();
    live.undoRedo.redo();
    await wait();
    const redone = art()?.outerHTML.includes("#123456");
    const saved = JSON.stringify(live.exportJSON ? live.exportJSON() : slate.exportJSON());
    return { box0, stored, undone, redone, ok: drawing.ok, attempts: drawing.attempts, why: prompts[1]?.includes("may not contain <image>") || /could not be used/.test(prompts[1] ?? ""),
      width: box?.width, height: box?.height, shapes, title, recolored, saved: saved.includes("sleeping") || saved.includes("Sleeping fox"), ran: (window as any).__ran };
  }, FOX);
  expect(result).toMatchObject({ ok: true, attempts: 2, why: true, title: "Sleeping fox", recolored: true, undone: true, redone: true, box0: ["none", 0], saved: true });
  expect(result.ran).toBeUndefined();
  expect(result.stored).toEqual([360, 360]);
  expect(result.shapes).toBeGreaterThan(12);
  expect(Math.abs((result.width as number) - (result.height as number))).toBeLessThan(2);
  expect(outside).toEqual([]);
});
