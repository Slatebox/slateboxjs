/** Where the camera stands for a shot. Pure: the view's own camera is handed over (KIT in ../view.ts). */
import type { Margins, SolidShot, ViewBox } from "../../types";
import type { CameraState, Screen, V3 } from "../camera";
import type { Kit } from "../solid-stage";

/**
 * The frame to give a shot so that every point (at its full height) is inside the margins and as large as fits, whatever
 * the angle and the lens. It has the screen's own shape.
 */
export function frameFor({ angleOf, axes, FLAT, frameOf, project, unitsPerPixel, ZOOM }: Pick<Kit, "angleOf" | "axes" | "FLAT" | "frameOf" | "project" | "unitsPerPixel" | "ZOOM">, points: V3[], to: Omit<SolidShot, "frame">, screen: Screen, margin: Margins): ViewBox {
  const angle = angleOf(to), all = points.map(([x, y, z]): V3 => [x, y, z * angle.rise]), span = (i: number) => all.reduce(([a, b], p) => [Math.min(a, p[i]), Math.max(b, p[i])], [Infinity, -Infinity]);
  const [[x, x2], [y, y2], [z, z2]] = [span(0), span(1), span(2)], { right } = axes(angle), flat = Math.cos((angle.tilt * Math.PI) / 180);
  const wide = Math.max(1, screen.width - margin.left - margin.right), tall = Math.max(1, screen.height - margin.top - margin.bottom), least = screen.height / 2 / ZOOM.max;
  let s: CameraState = { ...FLAT, ...angle, x: (x + x2) / 2, y: (y + y2) / 2, half: Math.max(least, 2 * Math.hypot(x2 - x, y2 - y, Math.max(Math.abs(z), Math.abs(z2)))) }, best = s, found = false;
  // A lens draws what is near larger, so the frame is looked for: each round centers what is seen and takes up the room left.
  for (let round = 0; round < 80; round++) {
    let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
    for (const p of all) { const at = project(s, screen, p); l = Math.min(l, at.x); r = Math.max(r, at.x); t = Math.min(t, at.y); b = Math.max(b, at.y); }
    const k = Math.max((r - l) / wide, (b - t) / tall), dx = (l + r) / 2 - margin.left - wide / 2, dy = (t + b) / 2 - margin.top - tall / 2;
    const fits = k <= 1 + 1e-4 && Math.abs(dx) + (r - l) / 2 <= wide / 2 + 0.1 && Math.abs(dy) + (b - t) / 2 <= tall / 2 + 0.1;
    if (fits && (!found || s.half < best.half)) { best = s; found = true; }
    if (Math.abs(k - 1) < 1e-5 && Math.abs(dx) + Math.abs(dy) < 0.01) break;
    const units = unitsPerPixel(s, screen), over = (dy * units) / flat;
    s = { ...s, x: s.x + right[0] * dx * units + right[1] * over, y: s.y + right[1] * dx * units - right[0] * over, half: Math.max(s.half * Math.min(1.8, Math.max(0.6, k)), least) };
  }
  return frameOf(found ? best : s, screen);
}
