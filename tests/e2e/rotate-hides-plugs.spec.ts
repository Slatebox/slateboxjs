import { expect, test, type Page } from "@playwright/test";

// The four dots round a note (each adds a connected note) stand on the slate, not in the note. While the note turned they
// stayed where they were (owner, 2026-12-24: a note at 29 degrees, its dots at 7). They go away while it turns, and come
// back once, round the note as it then lies, where they would show anyway.
// PLUG_SHOTS=<folder> keeps pictures.

type Note = { id: string; x: number; y: number; width?: number; height?: number; angle?: number; [more: string]: any };
const NOTE = { width: 220, height: 130, backgroundColor: "#f0f0f0", foregroundColor: "#1d2b2a" };

async function open(page: Page, notes: Note[], size = { w: 900, h: 640 }) {
  await page.goto("/test.html");
  await page.evaluate(
    async ({ notes, size, NOTE }) => {
      const { Slate } = await import("/src/index.ts" as any);
      const host = document.createElement("div");
      host.style.cssText = `width:${size.w}px;height:${size.h}px;position:fixed;top:0;left:0;background:#fff`;
      document.body.replaceChildren(host);
      const w = window as any;
      w.flags = { readOnly: false, commentOnly: false };
      const slate = (w.slate = new Slate(host, {
        viewPort: { originalWidth: size.w, originalHeight: size.h, snapToObjects: true },
        showBirdsEye: false,
        showZoom: false,
        containerStyle: { backgroundColor: "#d9b87c" },
        events: { isReadOnly: () => w.flags.readOnly, isCommentOnly: () => w.flags.commentOnly },
      }));
      for (const { angle, ...n } of notes) await slate.addNode({ text: "", ...NOTE, ...n, rotate: { rotationAngle: angle ?? 0 } }).ready;
      await new Promise((r) => setTimeout(r, 400));
      slate.undoRedo?.clear();
      slate.undoRedo?.snap(true);

      const seen = (el: Element) => {
        for (let e: Element | null = el; e && e !== host; e = e.parentElement) {
          const s = getComputedStyle(e);
          if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0) return false;
        }
        return el.getBoundingClientRect().width > 0;
      };
      const all = new Set<any>(slate.nodes.allNodes);
      /** Every dot in sight: whose it is, which side, where, and how far that is from just outside the middle of that side. */
      w.dots = () => {
        for (const n of slate.nodes.allNodes) all.add(n);
        return [...document.querySelectorAll(".connection-handle")].filter(seen).map((el) => {
          const r = el.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
          const side = /connection-handle-(\w+)/.exec(el.getAttribute("class")!)![1];
          const of = [...all].find((n) => n.connectionHandles?.[side]?.node === el), o = of?.options;
          let off = Infinity;
          if (o) {
            const m = slate.canvas.node.getScreenCTM(), a = ((o.rotate?.rotationAngle ?? 0) * Math.PI) / 180;
            const [dx, dy] = ({ top: [0, -1], right: [1, 0], bottom: [0, 1], left: [-1, 0] } as any)[side];
            const out = dx ? o.width / 2 : o.height / 2, d = out * m.a + 12;
            const cx = (o.x + o.width / 2) * m.a + m.e, cy = (o.y + o.height / 2) * m.d + m.f;
            off = Math.hypot(cx + (dx * Math.cos(a) - dy * Math.sin(a)) * d - x, cy + (dx * Math.sin(a) + dy * Math.cos(a)) * d - y);
          }
          const hit = document.elementFromPoint(x, y)?.closest(".connection-handle, .connection-handle-hit");
          return { of: of?.id ?? "?", side, x, y, off, takes: !!hit };
        });
      };
      /** How far the note as painted, the shape that takes its presses, and the frame if it has one, stand from where the note is said to lie. */
      w.askew = (id: string) => {
        const n = slate.nodes.one(id), o = n.options, m = slate.canvas.node.getScreenCTM(), a = ((o.rotate?.rotationAngle ?? 0) * Math.PI) / 180;
        const at = (el: any, x: number, y: number) => new DOMPoint(x, y).matrixTransform(el.getScreenCTM());
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
          const dx = (i * o.width) / 2, dy = (j * o.height) / 2;
          return { x: (o.x + o.width / 2 + dx * Math.cos(a) - dy * Math.sin(a)) * m.a + m.e, y: (o.y + o.height / 2 + dx * Math.sin(a) + dy * Math.cos(a)) * m.d + m.f };
        });
        const off = (points: DOMPoint[]) => Math.max(...corners.map((c) => Math.min(...points.map((p) => Math.hypot(p.x - c.x, p.y - c.y)))));
        const box = ({ node }: any) => {
          const b = node.getBBox();
          return off([at(node, b.x, b.y), at(node, b.x + b.width, b.y), at(node, b.x + b.width, b.y + b.height), at(node, b.x, b.y + b.height)]);
        };
        const frame = document.querySelector(".svg_select_shape") as SVGPolygonElement | null;
        return {
          shape: box(n.backgroundRect),
          press: box(n.resizeTarget ?? n.backgroundRect),
          frame: frame ? off([...(frame.points as any)].map((p: any) => at(frame, p.x, p.y))) : 0,
        };
      };
      w.ghost = () => [...all].some((n) => n.connectionPreview?.container);
      /** From here on: in every frame painted, whether dots show, how far the worst is off, and how often they came back. */
      w.watch = (id: string) => {
        const log: any = (w.log = { frames: 0, hidden: 0, shown: 0, back: 0, worst: 0, most: 0, angles: new Set() });
        let was: boolean | null = null;
        const step = () => {
          if (w.log !== log) return;
          const d = w.dots().filter((q: any) => !id || q.of === id), on = d.length > 0;
          log.frames++;
          log[on ? "shown" : "hidden"]++;
          if (on && was === false) log.back++;
          was = on;
          log.most = Math.max(log.most, w.dots().length);
          log.worst = Math.max(log.worst, ...d.map((q: any) => q.off));
          log.angles.add(Math.round(slate.nodes.one(id)?.options.rotate?.rotationAngle ?? 0));
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
    },
    { notes, size, NOTE },
  );
}

const select = async (page: Page, ...ids: string[]) => {
  await page.evaluate((ids) => {
    const { slate } = window as any;
    slate.selectNodes([]);
    slate.selectNodes(ids.map((id) => slate.nodes.one(id)));
  }, ids);
  await expect(page.locator("[data-rotate-knob] circle")).toBeVisible();
};
type Dot = { of: string; side: string; x: number; y: number; off: number; takes: boolean };
const dots = (page: Page) => page.evaluate(() => (window as any).dots() as Dot[]);
const watch = (page: Page, id = "") => page.evaluate((id) => (window as any).watch(id), id);
const seen = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const { log } = window as any;
    return { ...log, angles: [...log.angles] } as { frames: number; hidden: number; shown: number; back: number; worst: number; most: number; angles: number[] };
  });
const ghost = (page: Page) => page.evaluate(() => (window as any).ghost() as boolean);
const angle = (page: Page, id: string) => page.evaluate((id) => Math.round((window as any).slate.nodes.one(id).options.rotate?.rotationAngle ?? 0), id);

/** The four dots of `id`, and no others, each just outside the middle of its own side and there to be pressed. */
async function round(page: Page, id: string) {
  await expect.poll(async () => (await dots(page)).map((d) => `${d.of} ${d.side}`).sort()).toEqual(["bottom", "left", "right", "top"].map((s) => `${id} ${s}`));
  const all = await dots(page);
  for (const d of all) expect(d.off, `${d.side} dot of ${id}`).toBeLessThan(1);
  for (const d of all) expect(d.takes, `${d.side} dot of ${id} takes a press`).toBe(true);
  return Object.fromEntries(all.map((d) => [d.side, d])) as Record<string, Dot>;
}

const places = (page: Page) =>
  page.evaluate(() => {
    const { slate } = window as any;
    const c = document.querySelector("[data-rotate-knob] circle")!.getBoundingClientRect(), m = slate.canvas.node.getScreenCTM();
    const boxes = slate.getSelectedNodes().map(({ options: o }: any) => [o.x, o.y, o.x + o.width, o.y + o.height]);
    const x = (Math.min(...boxes.map((b: any) => b[0])) + Math.max(...boxes.map((b: any) => b[2]))) / 2, y = (Math.min(...boxes.map((b: any) => b[1])) + Math.max(...boxes.map((b: any) => b[3]))) / 2;
    return { knob: { x: c.x + c.width / 2, y: c.y + c.height / 2 }, middle: { x: x * m.a + m.e, y: y * m.d + m.f } };
  });
type Places = Awaited<ReturnType<typeof places>>;
/** Where the pointer is for a turn of `deg`; `reach` 1 is as far out as the knob, less crosses the note. */
const at = ({ knob, middle }: Places, deg: number, reach = 1) => {
  const a = (deg * Math.PI) / 180, dx = (knob.x - middle.x) * reach, dy = (knob.y - middle.y) * reach;
  return { x: middle.x + dx * Math.cos(a) - dy * Math.sin(a), y: middle.y + dx * Math.sin(a) + dy * Math.cos(a) };
};
const go = (page: Page, p: Places, deg: number, reach = 1) => page.mouse.move(at(p, deg, reach).x, at(p, deg, reach).y);

/** Take the knob and turn to `deg` past the note itself, as a hand does that cuts the corner. The button stays down. */
async function turn(page: Page, deg: number) {
  const p = await places(page);
  await page.mouse.move(p.knob.x, p.knob.y);
  await page.waitForTimeout(120);
  await page.mouse.down();
  await go(page, p, deg * 0.12);
  await go(page, p, deg * 0.25, 0.6);
  await page.waitForTimeout(40);
  await go(page, p, deg * 0.5, 0.6);
  await go(page, p, deg * 0.8);
  await page.keyboard.down("Alt"); // (no guide holds the angle)
  await go(page, p, deg);
  await page.waitForTimeout(40);
  return p;
}
const letGo = async (page: Page) => {
  await page.mouse.up();
  await page.keyboard.up("Alt");
  await page.waitForTimeout(60);
};
const shot = async (page: Page, name: string) => {
  if (process.env.PLUG_SHOTS) await page.screenshot({ path: `${process.env.PLUG_SHOTS}/${name}-${test.info().project.name}.png` });
};

const ONE: Note[] = [{ id: "a", x: 320, y: 240 }];
const TWO: Note[] = [...ONE, { id: "b", x: 640, y: 60, width: 160, height: 90 }];

for (const deg of [29, 90])
  test(`turned by hand to ${deg} degrees: no dots, hit circles or ghost while it turns, then the four round the note once`, async ({ page }) => {
    await open(page, ONE);
    await select(page, "a");
    await round(page, "a");
    await shot(page, `${deg}-1-before`);
    await watch(page, "a");
    await turn(page, deg);
    expect(await angle(page, "a")).toBe(deg);
    await shot(page, `${deg}-2-turning`);
    expect(await dots(page)).toEqual([]);
    expect(await page.locator(".connection-handle-hit:visible").count()).toBe(0);
    expect(await ghost(page)).toBe(false);
    await letGo(page);
    const { top } = await round(page, "a");
    await shot(page, `${deg}-3-after`);
    const log = await seen(page);
    expect(log.worst, "a dot at an old angle").toBeLessThan(1);
    expect(log.back).toBe(1);
    // The top dot belongs to the note's own top side: a click there adds a note on that side.
    await page.mouse.move(top.x, top.y);
    await expect.poll(() => ghost(page)).toBe(true);
    await page.mouse.click(top.x, top.y);
    await expect.poll(() => page.evaluate(() => (window as any).slate.nodes.allNodes.length)).toBe(2);
    const way = await page.evaluate(() => {
      const [a, b] = (window as any).slate.nodes.allNodes.map(({ options: o }: any) => ({ x: o.x + o.width / 2, y: o.y + o.height / 2 }));
      return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    });
    expect(way).toBeCloseTo(deg - 90, 0);
  });

test("a press, a click, a shaky click and a double click on the knob never make the dots blink", async ({ page }) => {
  await open(page, ONE);
  await select(page, "a");
  await round(page, "a");
  const { knob } = await places(page);
  await page.mouse.move(knob.x, knob.y);
  await watch(page, "a");
  await page.mouse.down();
  await page.waitForTimeout(150);
  await page.mouse.up();
  await page.waitForTimeout(700);
  await page.mouse.down();
  await page.mouse.move(knob.x + 1, knob.y + 1);
  await page.waitForTimeout(60);
  await page.mouse.up();
  await page.waitForTimeout(700);
  await page.mouse.dblclick(knob.x, knob.y);
  await page.waitForTimeout(400);
  const log = await seen(page);
  expect(log.shown).toBeGreaterThan(20);
  expect(log.hidden).toBe(0);
  await round(page, "a");
});

test("a dot whose ghost shows as the turn begins takes the ghost along", async ({ page }) => {
  await open(page, ONE);
  await select(page, "a");
  const { right } = await round(page, "a");
  await page.mouse.move(right.x, right.y);
  await expect.poll(() => ghost(page)).toBe(true);
  // (the pointer leaves the dot for the knob with no move between: a ghost still wanted, or drawn, must go)
  const p = await places(page);
  await page.evaluate((k) => {
    const at = (x: number, y: number) => ({ bubbles: true, cancelable: true, clientX: x, clientY: y, buttons: 1, button: 0 });
    document.elementFromPoint(k.x, k.y)!.dispatchEvent(new MouseEvent("mousedown", at(k.x, k.y)));
  }, p.knob);
  expect(await ghost(page)).toBe(true);
  await page.evaluate((k) => window.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: k.x + 30, clientY: k.y + 30, buttons: 1 })), p.knob);
  expect(await dots(page)).toEqual([]);
  expect(await ghost(page)).toBe(false);
  await page.evaluate((k) => window.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, clientX: k.x + 30, clientY: k.y + 30 })), p.knob);
  await round(page, "a");
});

test("a note the pointer crosses while another turns shows no dots; it shows them again on the next pass", async ({ page }) => {
  await open(page, TWO);
  await select(page, "a");
  await watch(page);
  await turn(page, 20);
  await page.mouse.move(720, 105, { steps: 4 });
  await page.waitForTimeout(80);
  expect(await dots(page)).toEqual([]);
  await go(page, await places(page), 10);
  await letGo(page);
  await round(page, "a");
  expect((await seen(page)).most).toBe(4);
  await page.mouse.move(720, 105, { steps: 4 });
  await expect.poll(async () => (await dots(page)).filter((d) => d.of === "b").length).toBe(4);
});

test("Escape: back at once at the old angle, and the rest of the press turns nothing", async ({ page }) => {
  await open(page, [{ ...ONE[0], angle: 15 }]);
  await select(page, "a");
  await watch(page, "a");
  const p = await turn(page, 40);
  expect(await dots(page)).toEqual([]);
  await page.keyboard.press("Escape");
  expect(await angle(page, "a")).toBe(15);
  await round(page, "a");
  await go(page, p, 70);
  await go(page, p, 75);
  await letGo(page);
  await round(page, "a");
  const log = await seen(page);
  expect(log.back).toBe(1);
  expect(log.worst).toBeLessThan(1);
});

test("let go outside the window", async ({ page }) => {
  await open(page, ONE);
  await select(page, "a");
  await watch(page, "a");
  await turn(page, 30);
  await page.mouse.move(-60, -40);
  expect(await dots(page)).toEqual([]);
  await letGo(page);
  await round(page, "a");
  const log = await seen(page);
  expect(log.back).toBe(1);
  expect(log.worst).toBeLessThan(1);
});

test("two clicks on the knob: gone while the note straightens, back round the straight note", async ({ page }) => {
  await open(page, [{ ...ONE[0], angle: 40 }]);
  await select(page, "a");
  await round(page, "a");
  const { knob } = await places(page);
  await page.mouse.move(knob.x, knob.y);
  await page.waitForTimeout(150);
  await watch(page, "a");
  await page.mouse.dblclick(knob.x, knob.y);
  await page.waitForTimeout(500);
  expect(await angle(page, "a")).toBe(0);
  await round(page, "a");
  // (a mouse gives the knob no ring of the keyboard's)
  await page.mouse.move(5, 5);
  expect(Number(await page.locator("[data-rotate-knob] circle").getAttribute("stroke-width"))).toBeCloseTo(1, 1);
  const log = await seen(page);
  expect(log.angles.length).toBeGreaterThan(3);
  expect(log.hidden).toBeGreaterThan(3);
  expect(log.back).toBe(1);
  expect(log.worst).toBeLessThan(1);
});

test("from the keyboard: one press takes the dots along, a held arrow puts them away until it is let go; the knob keeps the focus", async ({ page }) => {
  await open(page, ONE);
  await select(page, "a");
  await page.evaluate(() => ((window as any).said = []));
  await page.evaluate(() => {
    const { slate } = window as any, say = slate.announce.bind(slate);
    slate.announce = (t: string, ...more: any[]) => ((window as any).said.push(t), say(t, ...more));
  });
  await page.locator("[data-rotate-knob]").focus();
  await watch(page, "a");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Shift+ArrowRight");
  expect(await angle(page, "a")).toBe(15);
  await round(page, "a");
  let log = await seen(page);
  expect(log.hidden).toBe(0);
  expect(log.worst).toBeLessThan(1);
  for (let i = 0; i < 6; i++) await page.keyboard.down("ArrowRight"); // (the second and later are the key's own repeats)
  expect(await angle(page, "a")).toBe(21);
  expect(await dots(page)).toEqual([]);
  await page.waitForTimeout(50);
  await page.keyboard.up("ArrowRight");
  await round(page, "a");
  log = await seen(page);
  expect(log.back).toBe(1);
  expect(log.worst).toBeLessThan(1);
  expect(await page.evaluate(() => document.activeElement?.hasAttribute("data-rotate-knob"))).toBe(true);
  expect(await page.evaluate(() => (window as any).said)).toEqual([]);
});

test("undo and redo of a turn: the dots stand round the note as it then lies", async ({ page }) => {
  await open(page, ONE);
  await select(page, "a");
  await turn(page, 33);
  await letGo(page);
  await page.waitForTimeout(700);
  for (const [step, deg] of [["undo", 0], ["redo", 33]] as const) {
    await page.evaluate((step) => (window as any).slate.undoRedo[step](), step);
    await expect.poll(() => angle(page, "a")).toBe(deg);
    await page.waitForTimeout(500);
    for (const d of await dots(page)) expect(d.off).toBeLessThan(1);
    if (!(await page.evaluate(() => (window as any).slate.getSelectedNodes().length))) await select(page, "a");
    await round(page, "a");
  }
});

test("never for a note deselected, deleted, locked or closed to this person meanwhile", async ({ page }) => {
  for (const [what, left] of [
    ["deselected", 0],
    ["deleted", 0],
    ["locked", 0],
    ["readers", 0],
  ] as const) {
    await open(page, TWO);
    await select(page, "a");
    const p = await turn(page, 30);
    await page.evaluate((what) => {
      const w = window as any, { slate } = w, a = slate.nodes.one("a");
      if (what === "deselected") slate.selectNodes([]);
      if (what === "deleted") slate.invoker.onNodeDeleted({ type: "onNodeDeleted", data: { id: "a" } });
      if (what === "locked") a.options.isLocked = true;
      if (what === "readers") w.flags.readOnly = true;
    }, what);
    await go(page, p, 34);
    await letGo(page);
    await page.mouse.move(5, 5);
    await page.waitForTimeout(400);
    expect((await dots(page)).length, what).toBe(left);
    // The next note is none the worse for it.
    await page.evaluate(() => {
      const w = window as any;
      w.flags.readOnly = false;
      w.slate.selectNodes([]);
    });
    await page.mouse.move(720, 105, { steps: 4 });
    await expect.poll(async () => (await dots(page)).map((d) => d.of), { message: what }).toEqual(["b", "b", "b", "b"]);
    // ... and a note deselected while it turned lets its dots go again when the pointer leaves it.
    if (what === "deselected") {
      await page.mouse.move(430, 305, { steps: 6 });
      await expect.poll(async () => (await dots(page)).map((d) => d.of)).toEqual(["a", "a", "a", "a"]);
      await page.mouse.move(5, 5, { steps: 6 });
      await expect.poll(async () => (await dots(page)).length).toBe(0);
    }
  }
});

test("another note chosen while one turns: only its dots show at the end, one set", async ({ page }) => {
  await open(page, TWO);
  await select(page, "a");
  await turn(page, 30);
  await page.evaluate(() => (window as any).slate.selectNodes([(window as any).slate.nodes.one("b")]));
  await letGo(page);
  await round(page, "b");
});

test("several notes and a group turned together: no dots on any note until it is over", async ({ page }) => {
  for (const group of [undefined, "g"]) {
    await open(page, [{ id: "a", x: 260, y: 240, width: 150, height: 90, groupId: group }, { id: "c", x: 450, y: 260, width: 150, height: 90, groupId: group }, { id: "b", x: 700, y: 60, width: 120, height: 70 }]);
    await select(page, "a", "c");
    // The pointer comes from a note, straight to the knob: its dots have not had time to go.
    await page.mouse.move(520, 300);
    await page.waitForTimeout(60);
    await watch(page);
    await page.evaluate(() => ((window as any).log.moving = 0));
    await turn(page, 35);
    await page.mouse.move(760, 95, { steps: 3 });
    await page.waitForTimeout(60);
    expect(await dots(page)).toEqual([]);
    await shot(page, `several${group ? "-group" : ""}-2-turning`);
    await letGo(page);
    await page.mouse.move(5, 5);
    await page.waitForTimeout(350);
    expect(await dots(page)).toEqual([]);
    expect((await seen(page)).worst).toBeLessThan(1);
    await page.mouse.move(760, 95, { steps: 3 });
    await expect.poll(async () => (await dots(page)).filter((d) => d.of === "b" && d.off < 1).length).toBe(4);
  }
});

test("several notes turned from the keyboard with the pointer on one of them", async ({ page }) => {
  await open(page, [{ id: "a", x: 260, y: 240, width: 150, height: 90 }, { id: "c", x: 450, y: 260, width: 150, height: 90 }]);
  await select(page, "a", "c");
  await page.mouse.move(430, 280);
  await page.mouse.move(525, 305, { steps: 3 });
  await expect.poll(async () => (await dots(page)).filter((d) => d.of === "c").length).toBe(4);
  await page.locator("[data-rotate-knob]").focus();
  await watch(page, "c");
  await page.keyboard.down("Shift");
  await page.keyboard.down("ArrowRight");
  expect(await dots(page)).toEqual([]);
  await page.keyboard.up("ArrowRight");
  await page.keyboard.up("Shift");
  await page.waitForTimeout(80);
  await round(page, "c");
  expect((await seen(page)).worst).toBeLessThan(1);
});

for (const how of ["a teammate", "an agent"] as const)
  test(`turned by ${how}: no dot is ever at an old angle, selected or under the pointer`, async ({ page }) => {
    const other = (deg: number) =>
      page.evaluate(
        async ({ how, deg }) => {
          const { slate } = window as any;
          if (how === "a teammate") slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "a", rotate: { rotationAngle: deg } } });
          else {
            const { applySlateOperations } = await import("/src/core/SlateOperations.ts" as any);
            applySlateOperations(slate, { message: "Turn it", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes: { rotationAngle: deg } }] });
          }
        },
        { how, deg },
      );
    await open(page, ONE);
    await select(page, "a");
    await round(page, "a");
    await watch(page, "a");
    await other(29);
    await page.waitForTimeout(180);
    await shot(page, `${how.split(" ")[1]}-2-turning`);
    await page.waitForTimeout(520);
    expect(await angle(page, "a")).toBe(29);
    await round(page, "a");
    expect((await seen(page)).worst).toBeLessThan(1);
    expect((await seen(page)).back).toBeLessThanOrEqual(1);
    // Under the pointer, not selected.
    await page.evaluate(() => (window as any).slate.selectNodes([]));
    await page.mouse.move(425, 300);
    await page.mouse.move(430, 305, { steps: 3 });
    await round(page, "a");
    await watch(page, "a");
    await other(75);
    await page.waitForTimeout(700);
    await round(page, "a");
    expect((await seen(page)).worst).toBeLessThan(1);
    // ... and gone before it ends.
    await other(10);
    await page.mouse.move(5, 5);
    await page.waitForTimeout(800);
    expect(await dots(page)).toEqual([]);
    // Deselected on the way: not back, and the next hover lets them go again.
    await select(page, "a");
    await other(60);
    await page.waitForTimeout(120);
    await page.evaluate(() => (window as any).slate.selectNodes([]));
    await page.waitForTimeout(600);
    expect(await dots(page)).toEqual([]);
    await page.mouse.move(425, 300);
    await page.mouse.move(430, 305, { steps: 3 });
    await round(page, "a");
    await page.mouse.move(5, 5, { steps: 3 });
    await expect.poll(async () => (await dots(page)).length).toBe(0);
  });

/** The note is painted where it is said to lie, takes presses there, and has its frame round it. */
async function straightOn(page: Page, what: string) {
  const { shape, press, frame } = await page.evaluate(() => (window as any).askew("a"));
  expect(shape, `the note, ${what}`).toBeLessThan(1.5);
  expect(press, `the shape that takes presses, ${what}`).toBeLessThan(1.5);
  expect(frame, `its frame, ${what}`).toBeLessThan(1.5);
}

for (const [who, does] of [
  ["a teammate moves it", "move"],
  ["a teammate turns it", "turn"],
  ["an agent turns it", "agent"],
] as const)
  test(`held by its rotate button while ${who}: note, frame and dots stay together`, async ({ page }) => {
    await open(page, ONE);
    await select(page, "a");
    const p = await turn(page, 30);
    await page.evaluate((does) => {
      const { slate } = window as any, a = slate.nodes.one("a"), to = { id: "a", x: a.options.x + 40, y: a.options.y + 30 };
      if (does === "move") slate.invoker.onNodesMove({ type: "onNodesMove", data: { nodes: [to], nodeOptions: [to] } });
      if (does === "turn") slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "a", rotate: { rotationAngle: 100 } } });
      if (does === "agent") a.setRotation(100);
    }, does);
    await page.waitForTimeout(700);
    await straightOn(page, "the hand held still");
    for (const deg of [35, 42, 50]) {
      await go(page, p, deg);
      await page.waitForTimeout(25);
    }
    await straightOn(page, "still turning");
    expect(await dots(page)).toEqual([]);
    await letGo(page);
    await page.waitForTimeout(300);
    await shot(page, `held-${does}-after`);
    expect(await angle(page, "a")).toBe(50);
    await straightOn(page, "let go");
    await round(page, "a");
    // Nor is anything left of it for the next time.
    await page.evaluate(() => (window as any).slate.selectNodes([]));
    await select(page, "a");
    await straightOn(page, "chosen again");
    await turn(page, 20);
    await letGo(page);
    await straightOn(page, "turned again");
    await round(page, "a");
  });

for (const how of ["put away", "put away and chosen again", "Escape twice"] as const)
  test(`${how} while the button is still down: the rest of the press does nothing to the note`, async ({ page }) => {
    await open(page, ONE);
    await select(page, "a");
    const p = await turn(page, 30);
    if (how === "Escape twice") for (let i = 0; i < 2; i++) await page.keyboard.press("Escape");
    else await page.evaluate(() => (window as any).slate.selectNodes([]));
    await page.waitForTimeout(60);
    if (how === "put away and chosen again") await page.evaluate(() => (window as any).slate.selectNodes([(window as any).slate.nodes.one("a")]));
    const rests = await angle(page, "a");
    for (const deg of [40, 55, 70]) {
      await go(page, p, deg);
      await page.waitForTimeout(25);
    }
    await straightOn(page, "the button still down");
    await letGo(page);
    await select(page, "a");
    await straightOn(page, "chosen again");
    expect(await angle(page, "a")).toBe(rests);
    await round(page, "a");
  });

test("resized by a corner: the same", async ({ page }) => {
  await open(page, [{ ...ONE[0], angle: 20 }]);
  await select(page, "a");
  await round(page, "a");
  const corner = await page.evaluate(() => {
    const o = (window as any).slate.nodes.one("a").options, m = (window as any).slate.canvas.node.getScreenCTM(), a = (20 * Math.PI) / 180;
    const cx = o.x + o.width / 2, cy = o.y + o.height / 2, dx = o.width / 2, dy = o.height / 2;
    return { x: (cx + dx * Math.cos(a) - dy * Math.sin(a)) * m.a + m.e, y: (cy + dx * Math.sin(a) + dy * Math.cos(a)) * m.d + m.f };
  });
  await page.mouse.move(corner.x, corner.y);
  await watch(page, "a");
  await page.mouse.down();
  await page.waitForTimeout(100);
  expect((await seen(page)).hidden, "a press alone").toBe(0);
  await page.mouse.move(corner.x + 40, corner.y + 30, { steps: 4 });
  await page.mouse.move(corner.x - 30, corner.y - 30, { steps: 4 }); // (the pointer comes onto the note)
  await page.mouse.move(corner.x + 60, corner.y + 50, { steps: 6 });
  await page.waitForTimeout(40);
  await shot(page, "resize-2-sizing");
  expect(await dots(page)).toEqual([]);
  await page.mouse.up();
  await page.waitForTimeout(60);
  await round(page, "a");
  const log = await seen(page);
  expect(log.worst).toBeLessThan(1);
  expect(log.back).toBe(1);
});

test("the keyboard's place: on a dot or on the knob while the note is turned, it stays there", async ({ page }) => {
  await open(page, ONE);
  const where = () => page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  const teammate = async (deg: number) => {
    await page.evaluate((deg) => (window as any).slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "a", rotate: { rotationAngle: deg } } }), deg);
    await page.waitForTimeout(200);
    expect(await dots(page)).toEqual([]);
    await page.waitForTimeout(500);
    await round(page, "a");
  };
  await select(page, "a");
  await page.evaluate(() => (window as any).slate.nodes.one("a").connectionHandles.right.node.focus());
  const dot = await where();
  expect(dot).toBeTruthy();
  await teammate(30);
  expect(await where()).toBe(dot);
  await page.locator("[data-rotate-knob]").focus();
  const knob = await where();
  await teammate(-20);
  expect(await where()).toBe(knob);
  // Turned by its own person with the pointer, the focus on a dot.
  await page.evaluate(() => (window as any).slate.nodes.one("a").connectionHandles.right.node.focus());
  await turn(page, 25);
  const held = await where();
  await letGo(page);
  await round(page, "a");
  expect([dot, knob]).toContain(held);
  expect([dot, knob]).toContain(await where());
});

test("the engine's own buttons over the note go and come with the dots", async ({ page }) => {
  await open(page, ONE);
  await select(page, "a");
  const pill = () => page.evaluate(() => {
    const n = (window as any).slate.nodes.one("a"), b = n._nodeCog?.node?.getBoundingClientRect(), r = n.svgGroup.node.getBoundingClientRect();
    return b ? Math.round(b.x + b.width / 2 - (r.x + r.width / 2)) : null;
  });
  expect(await pill()).not.toBeNull();
  await turn(page, 30);
  // The selection drawn again meanwhile (a teammate's change to the note, a late timer) brings neither back.
  await page.evaluate(() => (window as any).slate.updateSelectionResizeRotate());
  expect(await pill()).toBeNull();
  expect(await dots(page)).toEqual([]);
  await letGo(page);
  await round(page, "a");
  expect(Math.abs((await pill())!)).toBeLessThan(3);
  await page.evaluate(() => (window as any).slate.invoker.onNodeRotated({ type: "onNodeRotated", data: { id: "a", rotate: { rotationAngle: 80 } } }));
  await page.waitForTimeout(150);
  expect(await pill()).toBeNull();
  // The frame goes along with a teammate's turn.
  const lag = await page.evaluate(() => {
    const frame = document.querySelector(".svg_select_shape")!.getBoundingClientRect(), n = (window as any).slate.nodes.one("a").backgroundRect.node.getBoundingClientRect();
    return Math.max(Math.abs(frame.width - n.width), Math.abs(frame.height - n.height));
  });
  expect(lag).toBeLessThan(12);
  await page.waitForTimeout(600);
  expect(Math.abs((await pill())!)).toBeLessThan(3);
});

test.describe("a phone, 390 px", () => {
  test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });

  for (const end of ["let go", "canceled"] as const)
    test(`under a finger, ${end}`, async ({ page, browserName }) => {
      test.skip(browserName !== "chromium", "Uses Chromium device input for real touch events");
      await open(page, [{ id: "a", x: 95, y: 320, width: 200, height: 120 }], { w: 390, h: 780 });
      await select(page, "a");
      await round(page, "a");
      await shot(page, "touch-1-before");
      const p = await places(page), cdp = await page.context().newCDPSession(page);
      const touch = (type: string, q?: { x: number; y: number }) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: q ? [{ x: Math.round(q.x), y: Math.round(q.y) }] : [] } as any);
      // A tap that shakes a little: no blink.
      await watch(page, "a");
      await touch("touchStart", p.knob);
      await touch("touchMove", { x: p.knob.x + 3, y: p.knob.y + 2 });
      await page.waitForTimeout(80);
      await touch("touchEnd");
      await page.waitForTimeout(700);
      expect((await seen(page)).hidden).toBe(0);
      await touch("touchStart", p.knob);
      for (const d of [8, 16, 24, 29]) await touch("touchMove", at(p, d));
      expect(await angle(page, "a")).toBeGreaterThan(20);
      expect(await dots(page)).toEqual([]);
      await shot(page, "touch-2-turning");
      await touch(end === "let go" ? "touchEnd" : "touchCancel");
      await page.waitForTimeout(100);
      await round(page, "a");
      await shot(page, "touch-3-after");
      const log = await seen(page);
      expect(log.back).toBe(1);
      expect(log.worst).toBeLessThan(1);
    });
});
