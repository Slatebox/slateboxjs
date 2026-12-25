import { expect, test, type Page } from "@playwright/test";

// Guides while a note is turned by its knob, and two clicks on the knob to straighten it (core/turning.ts).
// ROTATE_SHOTS=<folder> keeps a picture of each guide.

type Note = { id: string; x: number; y: number; width?: number; height?: number; angle?: number; [more: string]: any };
const NOTE = { backgroundColor: "#e8e6df", foregroundColor: "#1d2b2a" };
const PICTURE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#123047"/><stop offset=".5" stop-color="#d98b5f"/><stop offset="1" stop-color="#f7e3b5"/></linearGradient></defs><rect width="900" height="600" fill="url(#g)"/><circle cx="640" cy="150" r="90" fill="#fff3d6"/><path d="M0 430L190 250 360 420 540 230 900 520V600H0Z" fill="#1c2f2b"/></svg>',
  );

async function open(page: Page, notes: Note[], options: any = {}, size = { w: 900, h: 600 }) {
  await page.goto("/test.html");
  await page.evaluate(
    async ({ notes, options, size, NOTE }) => {
      const { Slate } = await import("/src/index.ts" as any);
      const host = document.createElement("div");
      host.id = "turn";
      host.style.cssText = `width:${size.w}px;height:${size.h}px;position:fixed;top:0;left:0;background:#fff`;
      document.body.replaceChildren(host);
      const w = window as any;
      w.flags = { readOnly: false, commentOnly: false };
      const { viewPort, ...rest } = options;
      const slate = (w.slate = new Slate(host, {
        viewPort: { originalWidth: size.w, originalHeight: size.h, snapToObjects: true, ...viewPort },
        showBirdsEye: false,
        showZoom: false,
        events: { isReadOnly: () => w.flags.readOnly, isCommentOnly: () => w.flags.commentOnly },
        ...rest,
      }));
      for (const { angle, ...n } of notes) {
        const made = slate.addNode({ width: 160, height: 90, text: n.id, ...NOTE, ...n, rotate: { rotationAngle: angle ?? 0 } });
        await made.ready;
      }
      await new Promise((r) => setTimeout(r, 400)); // (the notes' own announcements are over)
      w.sent = [];
      w.said = [];
      const send = slate.broadcast.bind(slate), say = slate.announce.bind(slate);
      slate.broadcast = (type: string, data: any) => (w.sent.push(type), send(type, data));
      slate.announce = (text: string, ...more: any[]) => (w.said.push(text), say(text, ...more));
      slate.undoRedo?.clear();
      slate.undoRedo?.snap(true);
    },
    { notes, options, size, NOTE },
  );
}

const select = async (page: Page, ...ids: string[]) => {
  await page.evaluate((ids) => {
    const { slate } = window as any;
    slate.selectNodes([]);
    slate.selectNodes(ids.map((id) => slate.nodes.one(id)));
    (window as any).said = [];
  }, ids);
  await expect(page.locator("[data-rotate-knob] circle")).toBeVisible();
};

/** The knob's and the turning middle's place on the screen. */
const places = (page: Page) =>
  page.evaluate(() => {
    const { slate } = window as any;
    const c = document.querySelector("[data-rotate-knob] circle")!.getBoundingClientRect();
    const boxes = slate.getSelectedNodes().map(({ options: o }: any) => {
      const a = ((o.rotate?.rotationAngle ?? 0) * Math.PI) / 180, cx = o.x + o.width / 2, cy = o.y + o.height / 2;
      const w = Math.abs(Math.cos(a)) * o.width + Math.abs(Math.sin(a)) * o.height, h = Math.abs(Math.sin(a)) * o.width + Math.abs(Math.cos(a)) * o.height;
      return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
    });
    const at = (k: number, f: (...n: number[]) => number) => f(...boxes.map((b: number[]) => b[k]));
    const m = new DOMPoint((at(0, Math.min) + at(2, Math.max)) / 2, (at(1, Math.min) + at(3, Math.max)) / 2).matrixTransform(slate.canvas.node.getScreenCTM());
    return { knob: { x: c.x + c.width / 2, y: c.y + c.height / 2 }, middle: { x: m.x, y: m.y } };
  });

/** Where the pointer is for a turn of `deg` from where the knob was taken. */
const at = ({ knob, middle }: Awaited<ReturnType<typeof places>>, deg: number, reach = 1) => {
  const a = (deg * Math.PI) / 180, dx = (knob.x - middle.x) * reach, dy = (knob.y - middle.y) * reach;
  return { x: middle.x + dx * Math.cos(a) - dy * Math.sin(a), y: middle.y + dx * Math.sin(a) + dy * Math.cos(a) };
};

/** Take the knob and turn by `deg`; quickly comes by at speed at the end. Leaves the button down. */
async function turn(page: Page, deg: number, { quick = true } = {}) {
  const p = await places(page);
  await page.mouse.move(p.knob.x, p.knob.y);
  await page.waitForFunction(() => performance.getEntriesByType("resource").some((r) => /\/turning/.test(r.name)));
  await page.waitForTimeout(60);
  await page.mouse.down();
  for (const f of [0.3, 0.6]) await page.mouse.move(at(p, deg * f).x, at(p, deg * f).y);
  if (quick) {
    await page.mouse.move(at(p, deg).x, at(p, deg).y);
  } else {
    await page.mouse.move(at(p, deg * 0.9).x, at(p, deg * 0.9).y);
    for (let i = 0; i <= 16; i++) {
      const d = deg * (0.9 + (0.1 * i) / 16);
      await page.mouse.move(at(p, d).x, at(p, d).y);
      await page.waitForTimeout(45);
    }
  }
  return p;
}

const angles = (page: Page) =>
  page.evaluate(() => Object.fromEntries((window as any).slate.nodes.allNodes.map((n: any) => [n.id, Math.round((n.options.rotate?.rotationAngle ?? 0) * 100) / 100])));
const spots = (page: Page) =>
  page.evaluate(() => Object.fromEntries((window as any).slate.nodes.allNodes.map((n: any) => [n.id, [Math.round(n.options.x * 10) / 10, Math.round(n.options.y * 10) / 10]])));
const sent = (page: Page) => page.evaluate(() => (window as any).sent as string[]);
const lines = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("[data-sb-guide]")]
      .filter((l) => l.getAttribute("display") !== "none")
      .map((l) => {
        const [x1, y1, x2, y2] = ["x1", "y1", "x2", "y2"].map((k) => Number(l.getAttribute(k)));
        return { x1, y1, x2, y2, slope: (((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI) % 180 + 180) % 180, color: l.getAttribute("stroke") };
      }),
  );
const readout = (page: Page) => page.locator(".slatebox-rotate-readout");
const shot = async (page: Page, name: string) => {
  if (process.env.ROTATE_SHOTS) await page.screenshot({ path: `${process.env.ROTATE_SHOTS}/${name}.png` });
};
const doubleClick = async (page: Page) => {
  const { knob } = await places(page);
  await page.mouse.move(knob.x, knob.y);
  await page.mouse.dblclick(knob.x, knob.y);
};
const rest = (page: Page) => page.waitForTimeout(450);

const THREE: Note[] = [
  { id: "Turn me", x: 180, y: 220 },
  { id: "Leaning", x: 560, y: 330, angle: 25 },
  { id: "Straight", x: 560, y: 90 },
];

for (const [look, options] of [
  ["light", { containerStyle: { backgroundColor: "#ffffff" } }],
  ["dark", { containerStyle: { backgroundColor: "#10141c" } }],
  ["picture", { containerStyle: { backgroundColor: "#ffffff", backgroundImage: PICTURE } }],
] as const) {
  test(`guides at 45 degrees, beside a leaning note and along an edge, on a ${look} slate`, async ({ page }) => {
    await open(page, THREE, options);
    await select(page, "Turn me");
    await turn(page, 43.6);
    expect((await angles(page))["Turn me"]).toBe(45);
    let seen = await lines(page);
    expect(seen).toHaveLength(1);
    expect(seen[0].slope).toBeCloseTo(45);
    expect((seen[0].x1 + seen[0].x2) / 2).toBeCloseTo(260, 0);
    await expect(readout(page)).toHaveText("45°");
    await shot(page, `${look}-45`);
    await page.mouse.up();
    // (a release is dealt with one timer later, and this page may be asked before that)
    await expect.poll(() => lines(page), { timeout: 1000 }).toHaveLength(0);

    await select(page, "Turn me");
    await turn(page, -21.5);
    expect((await angles(page))["Turn me"]).toBe(25);
    seen = await lines(page);
    expect(seen.map((l) => Math.round(l.slope))).toEqual([25, 25]);
    expect((seen[1].x1 + seen[1].x2) / 2).toBeCloseTo(640, 0);
    await shot(page, `${look}-parallel`);
    await page.mouse.up();
    await expect(readout(page)).toHaveCount(0);

    await select(page, "Turn me");
    await turn(page, 88.4);
    expect((await angles(page))["Turn me"]).toBe(115);
    expect((await lines(page)).map((l) => Math.round(l.slope))).toEqual([115, 25]);
    await shot(page, `${look}-square`);
    await page.mouse.up();
  });
}

test("an edge of the turned box that meets a neighbor's has the drag guides' line, and 0 degrees its own", async ({ page }) => {
  // Turned by 90 the note is 90 wide, from 215 to 305: the neighbor above starts at 215.
  await open(page, [{ id: "a", x: 180, y: 260 }, { id: "b", x: 215, y: 60 }]);
  await select(page, "a");
  await turn(page, 91.4);
  expect((await angles(page)).a).toBe(90);
  const seen = await lines(page);
  expect(seen.some((l) => l.x1 === 215 && l.x2 === 215)).toBe(true);
  expect(seen.some((l) => Math.abs(l.x1 - 260) < 0.1 && Math.round(l.slope) === 90)).toBe(true);
  await shot(page, "edge-90");
  await page.mouse.up();
  await select(page, "a");
  await turn(page, -88.8);
  expect((await angles(page)).a).toBe(0);
  expect((await lines(page)).some((l) => l.slope === 0 && Math.abs(l.y1 - 305) < 0.1)).toBe(true);
  await shot(page, "edge-0");
  await page.mouse.up();
});

test("going slowly reaches the degrees beside a guide; Alt, snapping off and alignmentGuides: false do as for dragging; Shift keeps 15", async ({ page }) => {
  await open(page, THREE);
  await select(page, "Turn me");
  await turn(page, 43, { quick: false });
  expect((await angles(page))["Turn me"]).toBe(43);
  expect(await lines(page)).toHaveLength(0);
  await page.mouse.up();

  const from0 = async () => {
    await page.evaluate(() => (window as any).slate.nodes.one("Turn me").setRotation(0));
    await page.waitForTimeout(40);
    await select(page, "Turn me");
  };
  await from0();
  await page.keyboard.down("Alt");
  await turn(page, 45);
  expect((await angles(page))["Turn me"]).toBe(45);
  expect(await lines(page)).toHaveLength(0);
  await page.mouse.up();
  await page.keyboard.up("Alt");

  await from0();
  await page.keyboard.down("Shift");
  await turn(page, 58);
  expect((await angles(page))["Turn me"]).toBe(60);
  expect((await lines(page)).map((l) => Math.round(l.slope))).toEqual([60]);
  await shot(page, "shift-60");
  await page.mouse.up();
  await page.keyboard.up("Shift");

  await page.evaluate(() => ((window as any).slate.options.viewPort.snapToObjects = false));
  await from0();
  await turn(page, 43);
  expect((await angles(page))["Turn me"]).toBe(43);
  expect(await lines(page)).toHaveLength(0);
  await page.mouse.up();
  await from0();
  await turn(page, 45);
  expect((await lines(page)).map((l) => Math.round(l.slope))).toEqual([45]);
  await page.mouse.up();

  await page.evaluate(() => Object.assign((window as any).slate.options.viewPort, { snapToObjects: true, alignmentGuides: false }));
  await from0();
  await turn(page, 43.4);
  expect((await angles(page))["Turn me"]).toBe(43);
  expect(await lines(page)).toHaveLength(0);
  await page.mouse.up();
});

test("the angle is beside the pointer, never under it, in each corner of the window", async ({ page }) => {
  await open(page, [{ id: "a", x: 370, y: 255 }]);
  await select(page, "a");
  await turn(page, 20);
  const v = page.viewportSize()!;
  for (const [x, y] of [[6, 6], [v.width - 6, 6], [6, v.height - 6], [v.width - 6, v.height - 6]]) {
    await page.mouse.move(x, y);
    const b = (await readout(page).boundingBox())!;
    expect(b.x >= 0 && b.y >= 0 && b.x + b.width <= v.width && b.y + b.height <= v.height).toBe(true);
    expect(x >= b.x - 8 && x <= b.x + b.width + 8 && y >= b.y - 8 && y <= b.y + b.height + 8).toBe(false);
  }
  await page.mouse.up();
});

test("two clicks on the knob straighten the note: one message, one undo step, no new note, no words opened, plugs and lines along", async ({ page }) => {
  await open(page, THREE);
  await page.evaluate(() => {
    const { slate } = window as any;
    slate.nodes.one("Leaning").relationships.addAssociation(slate.nodes.one("Straight"));
    slate.undoRedo.clear();
    slate.undoRedo.snap(true);
    (window as any).sent = [];
  });
  await select(page, "Leaning");
  // One click, and one more long after: nothing.
  const { knob } = await places(page);
  await page.mouse.click(knob.x, knob.y);
  await page.waitForTimeout(700);
  await page.mouse.click(knob.x + 1, knob.y);
  await page.waitForTimeout(700);
  expect((await angles(page)).Leaning).toBe(25);
  expect(await sent(page)).toEqual([]);
  // Every angle it is ever at, from here on, is between 25 and 0.
  await page.evaluate(() => {
    const w = window as any;
    w.seen = [];
    const step = () => (w.seen.push(w.slate.nodes.one("Leaning").options.rotate.rotationAngle), requestAnimationFrame(step));
    step();
  });
  const line = () => page.evaluate(() => (window as any).slate.nodes.one("Leaning").connector?.getConnections?.()[0]?.connectable?.connector?.node?.getAttribute("d"));
  const before = await line();
  await doubleClick(page);
  await rest(page);
  const seen: number[] = await page.evaluate(() => (window as any).seen);
  expect((await angles(page)).Leaning).toBe(0);
  expect(seen.filter((a) => a > 0 && a < 25).length).toBeGreaterThan(3);
  expect(seen.every((a, i) => a <= 25 && a >= 0 && (!i || a <= seen[i - 1]))).toBe(true);
  expect((await sent(page)).filter((t) => t === "onNodeRotated")).toHaveLength(1);
  expect(await page.evaluate(() => (window as any).said)).toEqual(["Straightened to 0 degrees"]);
  expect(await page.evaluate(() => (window as any).slate.nodes.allNodes.length)).toBe(3);
  expect(await page.locator("textarea:visible, [contenteditable=true]:visible, input:visible").count()).toBe(0);
  expect(await page.evaluate(() => (window as any).slate.getSelectedNodes().map((n: any) => n.id))).toEqual(["Leaning"]);
  expect(await line()).not.toBe(before);
  // The handles, the knob and the plugs are where the straight note is.
  const fit = await page.evaluate(() => {
    const { slate } = window as any, o = slate.nodes.one("Leaning").options, m = slate.canvas.node.getScreenCTM();
    const poly = document.querySelector(".svg_select_shape")!.getBoundingClientRect(), plug = document.querySelector(".connection-handle-top")!.getBoundingClientRect();
    return [poly.x - (o.x * m.a + m.e), poly.y - (o.y * m.d + m.f), plug.x + plug.width / 2 - ((o.x + o.width / 2) * m.a + m.e)].map(Math.abs);
  });
  for (const d of fit) expect(d).toBeLessThan(2);
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => (window as any).slate.undoRedo.undo())).toBe(true);
  await rest(page);
  expect((await angles(page)).Leaning).toBe(25);
  expect(await page.evaluate(() => (window as any).slate.undoRedo.canUndo?.() ?? (window as any).slate.undoRedo.getState?.().canUndo)).toBeFalsy();
});

test("three quick clicks, a click then a drag, and a note at 0 already", async ({ page }) => {
  await open(page, THREE);
  await select(page, "Leaning");
  const { knob } = await places(page);
  await page.mouse.click(knob.x, knob.y, { clickCount: 1 });
  await page.mouse.click(knob.x, knob.y, { clickCount: 2 });
  await page.waitForTimeout(120);
  await page.mouse.click(knob.x, knob.y, { clickCount: 3 });
  await rest(page);
  expect((await angles(page)).Leaning).toBe(0);
  expect(await page.evaluate(() => [(window as any).slate.nodes.allNodes.length, (window as any).slate.getSelectedNodes().length])).toEqual([3, 1]);

  // At 0 already: no message, no step.
  await page.evaluate(() => ((window as any).sent = []));
  await doubleClick(page);
  await rest(page);
  expect(await sent(page)).toEqual([]);
  expect(await page.evaluate(() => (window as any).slate.nodes.allNodes.length)).toBe(3);

  // The second press turns the note: a drag, not a second click.
  const p = await places(page);
  await page.waitForTimeout(600);
  await page.mouse.click(p.knob.x, p.knob.y);
  await page.mouse.down();
  for (const d of [10, 20, 33]) await page.mouse.move(at(p, d).x, at(p, d).y);
  await page.mouse.up();
  await rest(page);
  expect((await angles(page)).Leaning).toBe(33);
});

test("reduced motion: straight at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, THREE);
  await select(page, "Leaning");
  await page.evaluate(() => {
    const w = window as any;
    w.seen = new Set();
    const step = () => (w.seen.add(w.slate.nodes.one("Leaning").options.rotate.rotationAngle), requestAnimationFrame(step));
    step();
  });
  await doubleClick(page);
  await rest(page);
  expect(await page.evaluate(() => [...(window as any).seen])).toEqual([25, 0]);
});

const ROW: Note[] = [0, 1, 2].map((i) => ({ id: "card " + (i + 1), x: 170 + i * 190, y: 250, width: 160, height: 100 }));

test("several notes turned as one: the group's guides, then two clicks and the row is where it was; one undo step each", async ({ page }) => {
  await open(page, [...ROW, { id: "alone", x: 700, y: 60, width: 120, height: 60, angle: 12 }]);
  const start = await spots(page);
  await select(page, "card 1", "card 2", "card 3");
  await turn(page, 43.8);
  expect(await angles(page)).toEqual({ "card 1": 45, "card 2": 45, "card 3": 45, alone: 12 });
  expect((await lines(page)).map((l) => Math.round(l.slope))).toContain(45);
  await shot(page, "group-45");
  await page.mouse.up();
  expect(await sent(page)).toEqual(["onNodesMove", "onNodeRotated", "onNodeRotated", "onNodeRotated"]);
  await page.waitForTimeout(700);
  const turned = await spots(page);
  await page.evaluate(() => (((window as any).sent = []), ((window as any).said = [])));
  await doubleClick(page);
  await page.waitForTimeout(110);
  await shot(page, "group-straightening");
  await page.waitForTimeout(500);
  expect(await spots(page)).toEqual(start);
  expect(await angles(page)).toEqual({ "card 1": 0, "card 2": 0, "card 3": 0, alone: 12 });
  expect(await sent(page)).toEqual(["onNodesMove", "onNodeRotated", "onNodeRotated", "onNodeRotated"]);
  expect(await page.evaluate(() => (window as any).said)).toEqual(["Straightened the selection to 0 degrees"]);
  await shot(page, "group-straight");
  await page.waitForTimeout(700);
  await page.evaluate(() => (window as any).slate.undoRedo.undo());
  await rest(page);
  expect(await spots(page)).toEqual(turned);
  await page.evaluate(() => (window as any).slate.undoRedo.undo());
  await rest(page);
  expect(await spots(page)).toEqual(start);
  expect(await page.evaluate(() => (window as any).slate.undoRedo.undo())).toBe(false);
});

test("notes tilted one by one are each set upright where they stand", async ({ page }) => {
  await open(page, [{ id: "a", x: 180, y: 200, angle: 14 }, { id: "b", x: 430, y: 240, angle: -9 }, { id: "c", x: 640, y: 160 }]);
  const start = await spots(page);
  await select(page, "a", "b", "c");
  await shot(page, "mixed-before");
  await doubleClick(page);
  await rest(page);
  expect(await spots(page)).toEqual(start);
  expect(await angles(page)).toEqual({ a: 0, b: 0, c: 0 });
  await shot(page, "mixed-after");
  // Only the notes that turned are sent.
  expect(await sent(page)).toEqual(["onNodeRotated", "onNodeRotated"]);
});

test("an upright note picked together with a turned pair keeps its place, and one undo brings the angles back", async ({ page }) => {
  await open(page, [{ id: "A", x: 160, y: 180, width: 120, height: 60 }, { id: "B", x: 300, y: 180, width: 120, height: 60 }, { id: "C", x: 520, y: 180, width: 120, height: 60 }]);
  await select(page, "A", "B");
  await turn(page, 25, { quick: false });
  await page.mouse.up();
  await page.waitForTimeout(700);
  const start = await spots(page), leaning = await angles(page);
  expect([Math.round(leaning.A), Math.round(leaning.B), leaning.C]).toEqual([25, 25, 0]);
  await select(page, "A", "B", "C");
  await shot(page, "pair-and-upright-before");
  await doubleClick(page);
  await page.waitForTimeout(800);
  expect(await spots(page)).toEqual(start);
  expect(await angles(page)).toEqual({ A: 0, B: 0, C: 0 });
  await shot(page, "pair-and-upright-after");
  await page.evaluate(() => (window as any).slate.undoRedo.undo());
  await rest(page);
  expect(await spots(page)).toEqual(start);
  expect(await angles(page)).toEqual(leaning);
});

test("notes in no order turned as one go back to where they were, and again after an undo", async ({ page }) => {
  await open(page, [{ id: "A", x: 200, y: 170, width: 120, height: 60 }, { id: "B", x: 430, y: 243, width: 120, height: 60 }, { id: "C", x: 311, y: 360, width: 120, height: 60 }]);
  const start = await spots(page);
  await select(page, "A", "B", "C");
  await turn(page, 30, { quick: false });
  await page.mouse.up();
  await page.waitForTimeout(700);
  const turned = await spots(page);
  expect(turned).not.toEqual(start);
  for (let i = 0; i < 2; i++) {
    await select(page, "A", "B", "C");
    await doubleClick(page);
    await page.waitForTimeout(1100);
    expect(await spots(page)).toEqual(start);
    expect(await angles(page)).toEqual({ A: 0, B: 0, C: 0 });
    await page.evaluate(() => (window as any).slate.undoRedo.undo());
    await rest(page);
    expect(await spots(page)).toEqual(turned);
  }
});

test("two notes each turned to 45 degrees by hand are set upright where they stand", async ({ page }) => {
  await open(page, [{ id: "A", x: 80, y: 120, width: 120, height: 60 }, { id: "B", x: 560, y: 350, width: 120, height: 60 }]);
  const start = await spots(page);
  for (const id of ["A", "B"]) {
    await select(page, id);
    await turn(page, 44);
    await page.mouse.up();
    await rest(page);
  }
  expect(await angles(page)).toEqual({ A: 45, B: 45 });
  await select(page, "A", "B");
  await shot(page, "alike-before");
  await doubleClick(page);
  await rest(page);
  expect(await spots(page)).toEqual(start);
  expect(await angles(page)).toEqual({ A: 0, B: 0 });
  await shot(page, "alike-after");
});

test("the group's knob from the keyboard: 1 and 15 degrees, 0 straightens, one step per key", async ({ page }) => {
  await open(page, ROW);
  await select(page, ...ROW.map((n) => n.id));
  const knob = page.locator(".slatebox-group-rotate");
  await expect(knob).toHaveAttribute("role", "slider");
  await expect(knob).toHaveAttribute("aria-label", "Rotate selection");
  await knob.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  expect((await angles(page))["card 2"]).toBe(2);
  await expect(knob).toHaveAttribute("aria-valuetext", "2 degrees");
  await page.keyboard.press("Shift+ArrowRight");
  expect((await angles(page))["card 2"]).toBe(15);
  expect((await sent(page)).filter((t) => t === "onNodesMove")).toHaveLength(3);
  await page.keyboard.press("0");
  await expect(knob).toHaveAttribute("aria-valuetext", "0 degrees");
  expect(await angles(page)).toEqual({ "card 1": 0, "card 2": 0, "card 3": 0 });
  expect(await spots(page)).toEqual(Object.fromEntries(ROW.map((n) => [n.id, [n.x, n.y]])));
  expect(await page.evaluate(() => document.activeElement?.classList.contains("slatebox-group-rotate"))).toBe(true);
  expect(await page.evaluate(() => (window as any).said)).toEqual([]);
  await page.evaluate(() => ((window as any).sent = []));
  await page.keyboard.press("Home");
  expect(await sent(page)).toEqual([]);
});

test("one note's knob from the keyboard: 0 and Home straighten, nothing at 0; the button says what it does", async ({ page }) => {
  await open(page, THREE);
  await select(page, "Leaning");
  const knob = page.locator("[data-rotate-knob]");
  expect(await knob.locator("title").textContent()).toBe("Drag to rotate. Double-click to straighten.");
  await knob.focus();
  await page.keyboard.press("ArrowRight");
  await expect(knob).toHaveAttribute("aria-valuetext", "26 degrees");
  await page.keyboard.press("0");
  await expect(knob).toHaveAttribute("aria-valuetext", "0 degrees");
  expect(await sent(page)).toEqual(["onNodeRotated", "onNodeRotated"]);
  await page.keyboard.press("Home");
  await page.keyboard.press("0");
  await page.waitForTimeout(900);
  expect(await sent(page)).toEqual(["onNodeRotated", "onNodeRotated"]);
  expect(await page.evaluate(() => (window as any).said)).toEqual([]);
});

const DRAWING = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><path d="M5 55L50 5 95 55Z" fill="#2d6cdf"/></svg>';
for (const [kind, more] of [
  ["picture", { image: PICTURE, text: "" }],
  ["drawing", { shape: "custom", svgContent: DRAWING, text: "" }],
  ["ellipse", { shape: "ellipse" }],
] as const)
  test(`a ${kind} turns with guides and straightens`, async ({ page }) => {
    await open(page, [{ id: "a", x: 300, y: 220, angle: 20, ...more }]);
    await select(page, "a");
    await turn(page, 23.6);
    expect((await angles(page)).a).toBe(45);
    expect(await lines(page)).toHaveLength(1);
    await shot(page, `kind-${kind}`);
    await page.mouse.up();
    await page.waitForTimeout(450);
    await doubleClick(page);
    await rest(page);
    expect((await angles(page)).a).toBe(0);
  });

test("a frame turns with guides and straightens, and goes on behind what it holds", async ({ page }) => {
  await open(page, [{ id: "frame", x: 200, y: 120, width: 420, height: 320, angle: 10, backgroundColor: "#f6f3ea" }, { id: "in it", x: 330, y: 230 }]);
  await select(page, "frame");
  await doubleClick(page);
  await rest(page);
  expect((await angles(page)).frame).toBe(0);
  expect(await page.evaluate(() => (window as any).slate.nodes.allNodes.map((n: any) => n.id))).toEqual(["frame", "in it"]);
});

for (const zoom of [0.5, 2])
  test(`at ${zoom * 100}% zoom the lines keep their weight on the screen, and two clicks straighten`, async ({ page }) => {
    await open(page, [{ id: "a", x: 370, y: 255, angle: 30 }]);
    await page.evaluate((z) => (window as any).slate.zoom(z), zoom);
    await page.waitForTimeout(100);
    await select(page, "a");
    await turn(page, 14);
    expect((await angles(page)).a).toBe(45);
    const weight = await page.evaluate(() => Number(document.querySelector("[data-sb-guide]")!.getAttribute("stroke-width")) * (window as any).slate.canvas.node.getScreenCTM().a);
    expect(weight).toBeCloseTo(1.5, 1);
    await shot(page, `zoom-${zoom * 100}`);
    await page.mouse.up();
    await page.waitForTimeout(450);
    await doubleClick(page);
    await rest(page);
    expect((await angles(page)).a).toBe(0);
  });

test("the knob at the left corner, where a panel covers the right one", async ({ page }) => {
  await open(page, [{ id: "a", x: 300, y: 220 }]);
  await page.evaluate(() => {
    const panel = document.createElement("div");
    panel.style.cssText = "position:fixed;left:440px;top:0;width:460px;height:600px;background:#fff;border-left:1px solid #ccc;z-index:9";
    document.body.append(panel);
  });
  await select(page, "a");
  await expect(page.locator("[data-rotate-knob]")).toHaveAttribute("data-knob-side", "left");
  await turn(page, 43.7);
  expect((await angles(page)).a).toBe(45);
  expect(await lines(page)).toHaveLength(1);
  await shot(page, "left-corner");
  await page.mouse.up();
  await page.waitForTimeout(450);
  await select(page, "a");
  await doubleClick(page);
  await rest(page);
  expect((await angles(page)).a).toBe(0);
});

test("a locked note has no knob, nor has a slate people may only view; locked while its knob shows, nothing turns", async ({ page }) => {
  await open(page, THREE);
  await select(page, "Leaning");
  const p = await places(page);
  await page.evaluate(() => ((window as any).slate.nodes.one("Leaning").options.isLocked = true));
  await page.mouse.dblclick(p.knob.x, p.knob.y);
  await page.mouse.down();
  for (const d of [20, 50]) await page.mouse.move(at(p, d).x, at(p, d).y);
  await page.mouse.up();
  await rest(page);
  expect((await angles(page)).Leaning).toBe(25);
  expect(await sent(page)).toEqual([]);
  const again = async () => {
    await page.evaluate(() => {
      const { slate } = window as any;
      slate.selectNodes([]);
      slate.selectNodes([slate.nodes.one("Leaning")]);
    });
    await page.waitForTimeout(80);
    return page.locator("[data-rotate-knob]:visible, .svg_select_handle:visible").count();
  };
  expect(await again()).toBe(0);
  // Unlocked while selected, its handles come back.
  await page.evaluate(() => (window as any).slate.nodes.one("Leaning").unlock());
  await expect(page.locator("[data-rotate-knob] circle")).toBeVisible();
  await page.evaluate(() => ((window as any).flags.readOnly = true));
  expect(await again()).toBe(0);
});

test("the guides are in no picture of the slate, and none of it is saved", async ({ page }) => {
  await open(page, THREE);
  await select(page, "Turn me");
  await turn(page, 43.6);
  expect(await lines(page)).toHaveLength(1);
  const { svg, json } = await page.evaluate(async () => {
    const { slate } = window as any;
    return { svg: slate.svg(), json: JSON.stringify(slate.snapshot()) };
  });
  expect(svg.length).toBeGreaterThan(500);
  expect(svg).not.toContain("e5177b");
  expect(svg).not.toContain("data-sb-guide");
  expect(json).not.toContain("e5177b");
  await page.mouse.up();
});

test("no guides without their code, and the note turns all the same", async ({ page }) => {
  await page.route(/\/core\/turning/, (r) => r.abort());
  await open(page, THREE);
  await select(page, "Turn me");
  const p = await places(page);
  await page.mouse.move(p.knob.x, p.knob.y);
  await page.mouse.down();
  for (const d of [15, 30]) await page.mouse.move(at(p, d).x, at(p, d).y);
  await page.mouse.up();
  await page.waitForTimeout(60);
  expect((await angles(page))["Turn me"]).toBe(30);
  expect(await sent(page)).toEqual(["onNodeRotated"]);
});

test("their code lands in the middle of a turn: the guides show without another move", async ({ page }) => {
  let go = () => {};
  const wait = new Promise<void>((r) => (go = r));
  await page.route(/\/core\/turning/, async (r) => (await wait, r.continue()));
  await open(page, THREE);
  await select(page, "Turn me");
  const p = await places(page);
  await page.mouse.move(p.knob.x, p.knob.y);
  await page.mouse.down();
  for (const d of [15, 45]) await page.mouse.move(at(p, d).x, at(p, d).y);
  expect(await lines(page)).toHaveLength(0);
  go();
  await expect(readout(page)).toHaveText("45°");
  expect(await lines(page)).toHaveLength(1);
  await page.mouse.up();
});

test("1,000 notes: a frame of a turn stays far under 16 ms", async ({ page }) => {
  await open(page, [{ id: "a", x: 400, y: 260 }]);
  await page.evaluate(async () => {
    const { slate } = window as any;
    const made = [];
    for (let i = 0; i < 1000; i++)
      made.push(slate.addNode({ id: "n" + i, x: (i % 40) * 22, y: Math.floor(i / 40) * 23, width: 16, height: 12, text: "", backgroundColor: "#dfe7ea", rotate: { rotationAngle: i % 7 ? 0 : i % 83 } }));
    await Promise.all(made.map((n: any) => n.ready));
  });
  await select(page, "a");
  await turn(page, 20);
  const p = await places(page).then((q) => q);
  const ms = await page.evaluate(async (m) => {
    const times: number[] = [];
    for (let i = 0; i < 240; i++) {
      const a = (i * 1.5 * Math.PI) / 180, e = { bubbles: true, clientX: m.x + 130 * Math.cos(a), clientY: m.y + 130 * Math.sin(a), buttons: 1 };
      const t = performance.now();
      window.dispatchEvent(new MouseEvent("mousemove", e));
      document.dispatchEvent(new MouseEvent("mousemove", e));
      times.push(performance.now() - t);
      if (i % 20 === 0) await new Promise((r) => requestAnimationFrame(r));
    }
    times.sort((a, b) => a - b);
    return { half: times[120], most: times[228], top: times[239], angle: (window as any).slate.nodes.one("a").options.rotate.rotationAngle };
  }, p.middle);
  await page.mouse.up();
  console.log("1,000 notes, ms per move (half, 95%, slowest):", ms.half.toFixed(2), ms.most.toFixed(2), ms.top.toFixed(2));
  expect(ms.angle).not.toBe(20);
  expect(ms.most).toBeLessThan(16);
});

test.describe("a phone, 390 px", () => {
  test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });

  test("guides and the angle under a finger; two taps straighten", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Uses Chromium device input for real touch events");
    await open(page, [{ id: "a", x: 110, y: 330, angle: 20 }, { id: "b", x: 60, y: 90, angle: -30, width: 120, height: 60 }], {}, { w: 390, h: 780 });
    await select(page, "a");
    const p = await places(page);
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: string, q?: { x: number; y: number }) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: q ? [{ x: Math.round(q.x), y: Math.round(q.y) }] : [] } as any);
    await touch("touchStart", p.knob);
    for (const d of [8, 16, 23.5]) await touch("touchMove", at(p, d));
    await expect(readout(page)).toHaveText("45°");
    expect(await lines(page)).toHaveLength(1);
    await shot(page, "phone-45");
    await touch("touchMove", at(p, 41));
    await expect(readout(page)).toHaveText("60°");
    expect(await lines(page)).toHaveLength(2);
    await shot(page, "phone-square");
    await touch("touchEnd");
    await page.waitForTimeout(600);
    await page.evaluate(() => ((window as any).sent = []));
    const { knob } = await places(page);
    // A finger is never quite still.
    for (let i = 0; i < 2; i++) {
      await touch("touchStart", knob);
      await touch("touchMove", { x: knob.x + 3, y: knob.y - 2 });
      await touch("touchEnd");
      await page.waitForTimeout(130);
    }
    await rest(page);
    expect((await angles(page)).a).toBe(0);
    expect(await sent(page)).toEqual(["onNodeRotated"]);
    expect(await page.evaluate(() => (window as any).slate.nodes.allNodes.length)).toBe(2);
    await shot(page, "phone-straight");
  });
});
