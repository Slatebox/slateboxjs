import { expect, test } from "@playwright/test";

// What the screen reader is told last is the newest thing that happened: a note's "Node added", told a moment after the
// note comes, is not said once something done since has been told. Notes added one after the other are each told, the
// last one last.

test("a note's Node added never replaces what was announced after the note came; notes one after another are each told", async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const said = await page.evaluate(async () => {
    const w = window as any, host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:800px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const slate = (await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init()).v2;
    const live = host.querySelector("[aria-live]")!, region = () => live.textContent, heard: string[] = [];
    new MutationObserver(() => { if (live.textContent) heard.push(live.textContent); }).observe(live, { childList: true, characterData: true, subtree: true });
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    slate.addNode({ text: "late", x: 100, y: 100 });
    await wait(20);
    slate.announce("newer");
    await wait(700);
    const first = region(), order = heard.splice(0);
    // with nothing said since, a note is still announced
    slate.addNode({ text: "alone", x: 300, y: 100 });
    await wait(400);
    const alone = region(), heardAlone = heard.splice(0);
    // two notes one after the other: both are heard, the second last
    slate.addNode({ text: "one", x: 100, y: 300 });
    await wait(10);
    slate.addNode({ text: "two", x: 300, y: 300 });
    await wait(700);
    const two = region(), heardTwo = heard.splice(0);
    // a note selected as it comes (a double-click on the canvas, a pasted link): both are told, its arrival last
    slate.selectNodes([slate.addNode({ text: "picked", x: 500, y: 300 })]);
    await wait(700);
    const picked = region(), heardPicked = heard.splice(0);
    // many notes at once, as an agent adds them: the last is what stays
    for (let k = 0; k < 30; k += 1) slate.addNode({ text: "n" + k, x: 100 + k * 20, y: 450 });
    await wait(900);
    return { first, order, alone, heardAlone, two, heardTwo, picked, heardPicked, many: region() };
  });
  expect(said).toEqual({
    first: "newer", order: ["newer"],
    alone: "Node added: alone", heardAlone: ["Node added: alone"],
    two: "Node added: two", heardTwo: ["Node added: one", "Node added: two"],
    picked: "Node added: picked", heardPicked: ["Node selected: picked", "Node added: picked"],
    many: "Node added: n29",
  });
});
