// The maths of a crop: the frame never leaves the picture, the picture follows the hand, and what is stored is what is drawn.
import { describe, expect, it } from "vitest";
import { coverCrop, coverView, cropIn, cropOf, fits, flip, hold, MOST_ZOOM, moveBy, placeOf, turnTo, viewOf, zoomBy, type Point, type Size, type View } from "../../../src/design/crop";
import { cropErrors } from "../../../src/design/fields";

let seed = 7;
const random = (low: number, high: number) => low + (high - low) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
const PICTURES: Size[] = [{ width: 640, height: 480 }, { width: 4032, height: 3024 }, { width: 3024, height: 4032 }, { width: 6000, height: 1200 }, { width: 90, height: 1600 }, { width: 1080, height: 1080 }];
const FRAMES: Size[] = [{ width: 1080, height: 1080 }, { width: 300, height: 900 }, { width: 960, height: 200 }, { width: 41.5, height: 73 }];
const pairs = PICTURES.flatMap((picture) => FRAMES.map((frame) => ({ picture, frame })));
const anyView = (picture: Size, rotate = random(-180, 180)): View => ({ x: random(-picture.width, 2 * picture.width), y: random(-picture.height, 2 * picture.height), width: random(1, 2 * picture.width), rotate, flipX: random(0, 1) > 0.5, flipY: random(0, 1) > 0.5 });

/** Where a place in the picture is drawn, from the middle of the frame, by the attributes the canvas writes. */
function drawn(view: View, picture: Size, frame: Size, at: Point): Point {
  const crop = cropOf(view, picture, frame), place = placeOf(crop, frame), angle = ((crop.rotate ?? 0) * Math.PI) / 180;
  const x = (place.x + (at.x / picture.width) * place.width - frame.width / 2) * (crop.flipX ? -1 : 1), y = (place.y + (at.y / picture.height) * place.height - frame.height / 2) * (crop.flipY ? -1 : 1);
  return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
}
const near = (a: Point, b: Point, by: number) => {
  expect(Math.abs(a.x - b.x)).toBeLessThan(by);
  expect(Math.abs(a.y - b.y)).toBeLessThan(by);
};

describe("a crop", () => {
  it("keeps every corner of the frame in the picture, at any turn, and is one a note may store", () => {
    for (const { picture, frame } of pairs) for (let i = 0; i < 40; i += 1) {
      const view = hold(anyView(picture), picture, frame), crop = cropOf(view, picture, frame);
      expect(cropErrors(crop, "crop")).toEqual([]);
      expect(fits(crop, picture, frame)).toBe(true);
      const w = view.width, h = (w * frame.height) / frame.width, angle = (view.rotate * Math.PI) / 180;
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const [x, y] = [(sx * w) / 2, (sy * h) / 2], [px, py] = [view.x + x * Math.cos(angle) - y * Math.sin(angle), view.y + x * Math.sin(angle) + y * Math.cos(angle)];
        expect(px).toBeGreaterThan(-0.001); expect(px).toBeLessThan(picture.width + 0.001);
        expect(py).toBeGreaterThan(-0.001); expect(py).toBeLessThan(picture.height + 0.001);
      }
    }
  });

  it("reads back as the view it was made from", () => {
    for (const { picture, frame } of pairs) for (let i = 0; i < 10; i += 1) {
      const view = hold(anyView(picture), picture, frame), again = viewOf(cropOf(view, picture, frame), picture, frame);
      expect(Math.abs(again.x - view.x)).toBeLessThan(picture.width * 0.001);
      expect(Math.abs(again.y - view.y)).toBeLessThan(picture.height * 0.001);
      expect(Math.abs(again.width / view.width - 1)).toBeLessThan(0.01);
      expect([again.flipX, again.flipY]).toEqual([view.flipX, view.flipY]);
    }
  });

  it("the picture goes where the hand drags it, turned and flipped or not", () => {
    const picture = { width: 4000, height: 3000 }, frame = { width: 400, height: 300 };
    for (const rotate of [0, 30, -120, 90]) for (const flipX of [false, true]) for (const flipY of [false, true]) {
      const view = { x: 2000, y: 1500, width: 800, rotate, flipX, flipY }, mark = { x: 2050, y: 1470 };
      const from = drawn(view, picture, frame, mark), to = drawn(moveBy(view, picture, frame, { x: 17, y: -9 }), picture, frame, mark);
      near(to, { x: from.x + 17, y: from.y - 9 }, 0.02);
    }
  });

  it("zooms about the pointer, and no further than the picture fills the frame or shows a twentieth", () => {
    const picture = { width: 4000, height: 3000 }, frame = { width: 400, height: 300 }, at = { x: 120, y: -60 };
    for (const rotate of [0, 25]) {
      const view = { x: 2000, y: 1500, width: 1000, rotate, flipX: true, flipY: false };
      const scale = view.width / frame.width, angle = (-rotate * Math.PI) / 180;
      const under = { x: view.x - (at.x * Math.cos(angle) - at.y * Math.sin(angle)) * scale, y: view.y + (at.x * Math.sin(angle) + at.y * Math.cos(angle)) * scale };
      near(drawn(view, picture, frame, under), at, 0.02);
      for (const times of [1.4, 0.9]) near(drawn(zoomBy(view, picture, frame, times, at), picture, frame, under), at, 0.02);
    }
    expect(zoomBy(coverView(picture, frame), picture, frame, 0.1).width).toBe(4000);
    expect(zoomBy(coverView(picture, frame), picture, frame, 1000).width).toBe(4000 / MOST_ZOOM);
  });

  it("turning takes only as much of the picture as the corners need, and turning back gives it all back", () => {
    const picture = { width: 4000, height: 3000 }, frame = { width: 400, height: 300 }, start = coverView(picture, frame);
    expect(turnTo(start, picture, frame, 10).width).toBeLessThan(4000);
    expect(turnTo(start, picture, frame, 0)).toEqual(start);
    expect(turnTo(start, picture, frame, 370).rotate).toBe(10);
  });

  it("flips as a mirror does, whatever the turn", () => {
    const picture = { width: 4000, height: 3000 }, frame = { width: 400, height: 300 }, mark = { x: 2100, y: 1450 };
    for (const rotate of [0, 40, -100]) {
      const view = { x: 2000, y: 1500, width: 900, rotate, flipX: false, flipY: true }, from = drawn(view, picture, frame, mark);
      near(drawn(flip(view, true), picture, frame, mark), { x: -from.x, y: from.y }, 0.02);
      near(drawn(flip(view, false), picture, frame, mark), { x: from.x, y: -from.y }, 0.02);
      expect(flip(flip(view, true), true)).toEqual(view);
    }
  });

  it("is drawn as stored while it has the frame's proportions, else as the part nearest to it that has, never stretched", () => {
    const picture = { width: 4000, height: 3000 };
    const crop = { x: 0.25, y: 0.25, w: 0.5, h: 0.5, rotate: 5, flipX: true };
    expect(cropIn(crop, picture, { width: 400, height: 300 })).toBe(crop);
    const wide = cropIn(crop, picture, { width: 800, height: 300 });
    expect((wide.w * 4000) / (wide.h * 3000)).toBeCloseTo(8 / 3, 3);
    expect(wide.x + wide.w / 2).toBeCloseTo(0.5, 4);
    expect(wide.w * wide.h).toBeCloseTo(0.25, 3);
    expect(wide).toMatchObject({ rotate: 5, flipX: true });
  });

  it("another picture fills the frame from its middle", () => {
    expect(coverCrop({ width: 2000, height: 1000 }, { width: 500, height: 500 })).toEqual({ x: 0.25, y: 0, w: 0.5, h: 1 });
    expect(coverCrop({ width: 1000, height: 1000 }, { width: 200, height: 400 })).toEqual({ x: 0.25, y: 0, w: 0.5, h: 1 });
  });
});
