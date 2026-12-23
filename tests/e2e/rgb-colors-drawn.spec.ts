import { test, expect, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

// Each way CSS writes an rgb() color is drawn as that color, not only without an error: a fourth value keeps its
// transparency, percentages are shares of 255, decimals stay within one step. Every place a note or slate paints a
// color is read back from the browser: a note's fill, border and words, a line, a note gradient's stops, an older
// two-color fill ("a-b", drawn by svg.js's own gradient) and the slate's background gradient. A teammate's change in each form
// arrives drawn in that color, is undone on both screens, and the slate opens again with it kept or undone; its SVG
// and PNG exports paint each note in its color.
const COLORS: Record<string, [number, number, number, number]> = {
  "rgb(10,20,30)": [10, 20, 30, 1],
  "rgb(10, 20, 30)": [10, 20, 30, 1],
  "rgb(10 20 30)": [10, 20, 30, 1],
  "rgb(10%,20%,30%)": [25.5, 51, 76.5, 1],
  "rgb(1.5,2,3)": [1.5, 2, 3, 1],
  "rgb(1,2,3,0.5)": [1, 2, 3, 0.5],
  "rgba(1,2,3,0.5)": [1, 2, 3, 0.5],
  "rgb(10 20 30 / 50%)": [10, 20, 30, 0.5],
};

async function boot(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  return errors;
}

/** Loads a slate of notes n0.. (note i painted with color i in `field`, a line from n0 to each); what each drew. */
async function drawn(page: Page, field: string, colors: string[], listed = false) {
  return page.evaluate(async ({ field, colors, listed }) => {
    const w = window as any;
    w.__s?.v2?.destroy?.();
    document.getElementById("slateCanvas")?.remove();
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1000px;height:700px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false, viewPort: { showGrid: false } }, {}).init();
    w.__s = s;
    const paint = (c: string): Record<string, unknown> => {
      // listed: the color arrives as a list holding the text, as a host or a stored slate may send it
      if (field === "fillGradient") return { fillGradient: { type: "linear", angle: 90, stops: [{ offset: 0, color: listed ? [c] : c }, { offset: 1, color: "#ffffff" }] } };
      if (field === "twoColorFill") return { backgroundColor: listed ? [`${c}-#ffffff`] : `${c}-#ffffff` };
      if (field === "lineColor" || field === "slateGradient") return {};
      return { [field]: listed ? [c] : c };
    };
    const nodes = colors.map((c, i) => ({
      options: { id: `n${i}`, x: 20 + (i % 4) * 240, y: 40 + Math.floor(i / 4) * 300, width: 180, height: 90, text: `Note ${i}`, backgroundColor: "#ffffff", ...paint(c) },
      relationships: { associations: [] as any[] },
    }));
    if (field === "lineColor") for (let i = 1; i < colors.length; i++) nodes[i - 1].relationships.associations.push({ id: `l${i}`, parentId: `n${i - 1}`, childId: `n${i}`, lineColor: colors[i], lineWidth: 3 });
    const options: any = { id: `drawn-${field}`, name: "drawn" };
    if (field === "slateGradient") options.containerStyle = { backgroundColor: "#ffffff", backgroundColorAsGradient: true, backgroundGradientType: "linear", backgroundGradientStops: [{ offset: 0, color: colors[0] }, { offset: 1, color: "#ffffff" }] };
    let failed = "";
    try { await s.loadJSON(JSON.stringify({ options, nodes })); } catch (e) { failed = String(e); }
    await new Promise((r) => setTimeout(r, 200));
    const css = (el: Element | null | undefined, key: string) => (el ? (getComputedStyle(el) as any)[key] as string : "");
    const v2 = s.v2;
    const byId = (id: string) => v2.nodes.allNodes.find((n: any) => String(n.options?.id ?? n.id) === id);
    const shape = (n: any) => (n?.contentPath ?? n?.backgroundRect)?.node as Element | undefined;
    const seen = colors.map((_, i) => {
      const n = byId(`n${i}`), el = shape(n);
      if (field === "backgroundColor") return [css(el, "fill"), css(el, "fillOpacity")];
      if (field === "borderColor") return [css(el, "stroke"), css(el, "strokeOpacity")];
      if (field === "foregroundColor") {
        const words = n?.textElement?.node as Element | undefined;
        const t = words?.querySelector("tspan") ?? words;
        return [css(t, "fill"), css(t, "fillOpacity")];
      }
      if (field === "lineColor") {
        if (i === 0) return ["", ""];
        const a = n0Lines()[i - 1];
        return [css(a, "stroke"), css(a, "strokeOpacity")];
      }
      if (field === "fillGradient" || field === "twoColorFill") {
        const ref = /url\("?#([^")]+)"?\)/.exec(el?.getAttribute("fill") || css(el, "fill"))?.[1];
        const stop = ref ? document.getElementById(ref)?.querySelector("stop") : null;
        return [css(stop, "stopColor"), css(stop, "stopOpacity")];
      }
      return ["", ""];
    });
    function n0Lines() {
      return Array.from(div.querySelectorAll('path[connectortype="default"]'));
    }
    return { failed, drawnNotes: v2.nodes.allNodes.filter((n: any) => shape(n)?.isConnected).length, seen, background: field === "slateGradient" ? css(div, "backgroundImage") + " " + css(s.v2?.canvas?.node?.parentElement, "backgroundImage") + " " + Array.from(div.querySelectorAll("*")).map((e) => css(e, "backgroundImage")).filter((b) => b && b !== "none").join(" ") : "" };
  }, { field, colors, listed });
}

/** The four numbers of a computed color ("rgb(1, 2, 3)", "rgba(1, 2, 3, 0.5)", "color(srgb 0.1 0.2 0.3 / 0.5)"). */
function rgba(text: string, opacity = "1"): [number, number, number, number] | null {
  const plain = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/.exec(text);
  const alphaOf = (a?: string) => (a === undefined ? 1 : a.endsWith("%") ? parseFloat(a) / 100 : parseFloat(a));
  if (plain) return [+plain[1], +plain[2], +plain[3], alphaOf(plain[4]) * (parseFloat(opacity) || 0)];
  const srgb = /color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\)/.exec(text);
  if (srgb) return [+srgb[1] * 255, +srgb[2] * 255, +srgb[3] * 255, alphaOf(srgb[4]) * (parseFloat(opacity) || 0)];
  return null;
}

function expectColor(seen: [string, string], want: [number, number, number, number], what: string) {
  const got = rgba(seen[0], seen[1] || "1");
  expect(got, `${what}: drawn as ${seen.join(" / ")}`).not.toBeNull();
  for (let k = 0; k < 3; k++) expect(Math.abs(got![k] - want[k]), `${what}: channel ${k} is ${got![k]}, wanted ${want[k]}`).toBeLessThanOrEqual(1);
  expect(Math.abs(got![3] - want[3]), `${what}: transparency is ${got![3]}, wanted ${want[3]}`).toBeLessThanOrEqual(0.02);
}

const names = Object.keys(COLORS);

for (const field of ["backgroundColor", "borderColor", "foregroundColor", "lineColor"]) {
  test(`each rgb() form as a ${field} is drawn as that color`, async ({ page }) => {
    const errors = await boot(page);
    // n0 carries a plain color for lines (a line's color is on the line from the note before it)
    const colors = field === "lineColor" ? ["#000000", ...names] : names;
    const out = await drawn(page, field, colors);
    expect(out.failed).toBe("");
    expect(out.drawnNotes).toBe(colors.length);
    colors.forEach((name, i) => { if (COLORS[name]) expectColor(out.seen[i] as [string, string], COLORS[name], `${field} ${name}`); });
    expect(errors).toEqual([]);
  });
}

test("each rgb() form as a note gradient's stop is drawn as that color", async ({ page }) => {
  const errors = await boot(page);
  const out = await drawn(page, "fillGradient", names);
  expect(out.failed).toBe("");
  expect(out.drawnNotes).toBe(names.length);
  names.forEach((name, i) => expectColor(out.seen[i] as [string, string], COLORS[name], `fillGradient stop ${name}`));
  expect(errors).toEqual([]);
});

test("an older two-color fill (\"a-b\", svg.js's own gradient) with each rgb() form opens, its first stop that color", async ({ page }) => {
  const errors = await boot(page);
  const out = await drawn(page, "twoColorFill", names);
  expect(out.failed).toBe("");
  expect(out.drawnNotes).toBe(names.length);
  names.forEach((name, i) => expectColor(out.seen[i] as [string, string], COLORS[name], `two-color fill ${name}`));
  expect(errors).toEqual([]);
});

for (const name of names) {
  test(`a slate background gradient from ${name} opens and paints that color`, async ({ page }) => {
    const errors = await boot(page);
    const out = await drawn(page, "slateGradient", [name, "#ffffff"]);
    expect(out.failed).toBe("");
    expect(out.drawnNotes).toBe(2);
    const first = /gradient\(([^]*)$/.exec(out.background)?.[1] ?? "";
    expectColor([first, "1"], COLORS[name], `slate gradient ${name} (${out.background.slice(0, 160)})`);
    expect(errors).toEqual([]);
  });
}

/** The color of each point (slate units) in an exported picture, laid on white as it is seen. */
const PICTURE_COLORS = `async (src, viewBox, points) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const g = c.getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
  const k = img.width / viewBox[2];
  return points.map(([x, y]) => Array.from(g.getImageData(Math.round((x - viewBox[0]) * k), Math.round((y - viewBox[1]) * k), 1, 1).data.slice(0, 3)));
}`;
// what a color looks like laid on white
const onWhite = ([r, g, b, a]: number[]) => [r, g, b].map((v) => 255 - a * (255 - v));

test("a teammate's color in each rgb() form arrives drawn in it, is undone on both screens, and opens again kept or undone", async ({ page }) => {
  await needsRelay();
  test.setTimeout(60_000);
  const errors = await boot(page);
  const r = await page.evaluate(async ({ colors, relay }) => {
    const sb = (window as any).Slatebox;
    const room = "rgb-live-" + Math.random().toString(36).slice(2);
    const wait = async (ok: () => boolean, ms: number) => { const t = Date.now(); while (!ok() && Date.now() - t < ms) await new Promise((q) => setTimeout(q, 100)); return ok(); };
    const make = async (id: string, collab: boolean, name: string) => {
      const div = document.createElement("div");
      div.id = id; div.style.cssText = "width:1000px;height:700px";
      document.body.appendChild(div);
      return new sb.slate({ container: id, id: collab ? room : id, allowCollaboration: collab, viewPort: { showGrid: false } },
        collab ? { onInitCollaboration: async () => ({ websocketUrl: relay, websocketParams: { bearer: "test-bearer", timestamp: "1" }, userName: name, color: "#12ab34" }) } : {}).init();
    };
    const plain = JSON.stringify({ options: { id: room, name: "live" }, nodes: colors.map((_: string, i: number) => ({ options: { id: `n${i}`, x: 20 + (i % 4) * 240, y: 40 + Math.floor(i / 4) * 300, width: 180, height: 90, text: `Note ${i}`, backgroundColor: "#ffffff", borderColor: "#333333" }, relationships: { associations: [] } })) });
    const a = await make("liveA", true, "A"), b = await make("liveB", true, "B");
    await a.loadJSON(plain); await b.loadJSON(plain);
    await wait(() => Boolean(a.collab?.provider?.wsconnected && b.collab?.provider?.wsconnected), 8000);
    await new Promise((q) => setTimeout(q, 500));
    const fills = (s: any) => colors.map((_: string, i: number) => { const n = s.v2.nodes.one(`n${i}`), el = (n?.contentPath ?? n?.backgroundRect)?.node; return el ? [getComputedStyle(el).fill, getComputedStyle(el).fillOpacity] : ["", ""]; });
    const borders = (s: any) => colors.map((_: string, i: number) => { const n = s.v2.nodes.one(`n${i}`), el = (n?.contentPath ?? n?.backgroundRect)?.node; return el ? [getComputedStyle(el).stroke, getComputedStyle(el).strokeOpacity] : ["", ""]; });
    let failed = "";
    try {
      for (const [i, color] of colors.entries()) {
        // as the color pane sends it: drawn here, sent to the room, one undo step
        const pkg = [{ type: "onNodeColorChanged", data: { id: `n${i}`, color, borderColor: color } }];
        b.collab.invoke(pkg);
        b.collab.send(pkg);
        // a person's next click, past the history's 500 ms grouping: its own step
        await new Promise((q) => setTimeout(q, 700));
      }
    } catch (e) { failed = String(e); }
    const white = (s: any) => fills(s).every(([f]: string[]) => /^rgb\(255, 255, 255\)$/.test(f));
    await wait(() => !white(a), 5000);
    await new Promise((q) => setTimeout(q, 800));
    const sent = { sender: fills(b), other: fills(a), border: borders(a) };
    const kept = a.exportJSON();
    let undone = 0;
    for (let i = 0; i < colors.length && b.undo(); i++) {
      undone++;
      await b.v2?.undoRedo?.whenRestored?.();
      await new Promise((q) => setTimeout(q, 300));
    }
    await wait(() => white(a), 5000);
    await new Promise((q) => setTimeout(q, 500));
    const back = { sender: fills(b), other: fills(a), border: borders(a), stored: JSON.parse(b.exportJSON()).nodes.map((n: any) => [n.options.backgroundColor, n.options.borderColor]) };
    const opened: any = {};
    for (const [what, json] of [["kept", kept], ["undone", b.exportJSON()]] as const) {
      const c = await make("reload-" + what, false, "");
      let threw = "";
      try { await c.loadJSON(json); } catch (e) { threw = String(e); }
      await new Promise((q) => setTimeout(q, 300));
      opened[what] = { threw, fills: fills(c), drawn: c.v2.nodes.allNodes.filter((n: any) => (n.contentPath ?? n.backgroundRect)?.node?.isConnected).length };
    }
    return { failed, sent, undone, back, opened };
  }, { colors: names, relay: RELAY_WS });
  expect(r.failed).toBe("");
  names.forEach((name, i) => {
    expectColor(r.sent.sender[i] as [string, string], COLORS[name], `on the sender's screen ${name}`);
    expectColor(r.sent.other[i] as [string, string], COLORS[name], `on the teammate's screen ${name}`);
    expectColor(r.sent.border[i] as [string, string], COLORS[name], `its border on the teammate's screen ${name}`);
    expectColor(r.opened.kept.fills[i] as [string, string], COLORS[name], `opened again, kept, ${name}`);
  });
  expect(r.undone).toBe(names.length);
  for (const where of ["sender", "other"] as const) r.back[where].forEach((f: string[], i: number) => expectColor(f as [string, string], [255, 255, 255, 1], `undone on the ${where}'s screen, note ${i}`));
  r.back.border.forEach((f: string[], i: number) => expectColor(f as [string, string], [51, 51, 51, 1], `its border undone on the teammate's screen, note ${i}`));
  expect(r.back.stored).toEqual(names.map(() => ["#ffffff", "#333333"]));
  for (const what of ["kept", "undone"]) expect({ threw: r.opened[what].threw, drawn: r.opened[what].drawn }, what).toEqual({ threw: "", drawn: names.length });
  expect(errors).toEqual([]);
});

test("a slate with each rgb() form exports as SVG and PNG, each note painted in its color", async ({ page }) => {
  const errors = await boot(page);
  const out = await drawn(page, "backgroundColor", names);
  expect(out.failed).toBe("");
  const r = await page.evaluate(async (read) => {
    const s = (window as any).__s.v2;
    const svg: string = s.svg({});
    const viewBox = (svg.match(/viewBox="([^"]+)"/) || ["", "0 0 1 1"])[1].split(/[ ,]+/).map(Number);
    // a point inside each note, clear of its words and border
    const points = s.nodes.allNodes.map((n: any) => [(n.options.xPos ?? n.options.x) + 12, (n.options.yPos ?? n.options.y) + 10]);
    const colorsAt = (0, eval)(read);
    const png: string = String(await s.png({ scale: 1 }));
    return {
      svg: await colorsAt("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), viewBox, points),
      png: await colorsAt(png.startsWith("data:") ? png : "data:image/png;base64," + png, viewBox, points),
    };
  }, PICTURE_COLORS);
  for (const kind of ["svg", "png"] as const) names.forEach((name, i) => {
    const want = onWhite(COLORS[name]), got = r[kind][i];
    for (let k = 0; k < 3; k++) expect(Math.abs(got[k] - want[k]), `${kind} ${name}: ${got} wanted about ${want.map(Math.round)}`).toBeLessThanOrEqual(3);
  });
  expect(errors).toEqual([]);
});

test("a color with a value too many, or one that isn't a color, falls back quietly: the slate opens, every note drawn, no error", async ({ page }) => {
  const errors = await boot(page);
  const odd = ["rgb(1,2,3,0.5,9)", "rgb(1,2,3,x)", "rgb(1 2 3 / )", "rgb(,,)", "rgb(10 20 30 / 50% / 1)", "rgba(1,2,3)", "rgb(300,-4,1e3)", "rgb(", "x".repeat(200)];
  for (const field of ["backgroundColor", "borderColor", "foregroundColor", "lineColor", "fillGradient", "twoColorFill"]) {
    const colors = field === "lineColor" ? ["#000000", ...odd] : odd;
    for (const listed of [false, true]) {
      const out = await drawn(page, field, colors, listed);
      expect({ failed: out.failed, drawn: out.drawnNotes }, listed ? `${field}, as a list` : field).toEqual({ failed: "", drawn: colors.length });
    }
  }
  expect(errors).toEqual([]);
});
