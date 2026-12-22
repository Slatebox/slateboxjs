/** toolPillButtons.ts: what a selected note's or line's pill holds (toolPill.ts), fetched when the first pill is drawn. */
import { PILL_RADIUS, type PillTool } from "./toolPill";

/** Draws the pill and its buttons, centred on (cx, cy), into its group. */
export function drawPillButtons(bar: any, kind: "node" | "line", cx: number, cy: number, tools: PillTool[]): void {
  const R = PILL_RADIUS;
  const GAP = 6; // gap between buttons
  const totalW = tools.length * (R * 2 + GAP) - GAP;
  // Modern (Miro-style) flat white pill.
  bar
    .rect(totalW + 14, R * 2 + 10)
    .radius((R * 2 + 10) / 2)
    .center(cx, cy)
    .fill("#ffffff")
    .stroke({ color: "#e3e5ea", width: 1 });
  tools.forEach((t, i) => {
    const bx = cx - totalW / 2 + R + i * (R * 2 + GAP);
    const btn = bar.group().addClass(`${kind}-tool-${t.key}`);
    // transparent hit circle
    btn.circle(R * 2).center(bx, cy).fill("#ffffff").attr("fill-opacity", 0.001);
    drawToolIcon(btn, t.key, bx, cy, t.color);
    btn.attr("pointer-events", "all");
    try {
      btn.node.style.cursor = "pointer";
    } catch (e) {
      /* noop */
    }
    btn.on("mousedown", (e: any) => {
      e.stopPropagation?.();
      t.onPress?.(e);
    });
    btn.on("click", (e: any) => {
      e.stopPropagation?.();
      t.onClick?.();
    });
  });
  bar.attr("pointer-events", "all");
}

/** Draw a crisp monochrome line-icon (delete/plug/cog) centered at (cx,cy). */
function drawToolIcon(g: any, kind: string, cx: number, cy: number, color: string): void {
  const s = { color, width: 1.6, linecap: "round", linejoin: "round" };
  if (kind === "delete") {
    // trash can
    g.line(cx - 6, cy - 5, cx + 6, cy - 5).stroke(s); // lid
    g.line(cx - 2.5, cy - 5, cx - 2, cy - 7.5).stroke(s);
    g.line(cx + 2.5, cy - 5, cx + 2, cy - 7.5).stroke(s);
    g.line(cx - 2, cy - 7.5, cx + 2, cy - 7.5).stroke(s); // handle
    g.path(`M ${cx - 4.5} ${cy - 4} L ${cx - 3.8} ${cy + 6.5} L ${cx + 3.8} ${cy + 6.5} L ${cx + 4.5} ${cy - 4}`)
      .fill("none")
      .stroke(s);
    g.line(cx - 1.3, cy - 2, cx - 1.3, cy + 4).stroke({ color, width: 1.1, linecap: "round" });
    g.line(cx + 1.3, cy - 2, cx + 1.3, cy + 4).stroke({ color, width: 1.1, linecap: "round" });
  } else if (kind === "plug") {
    // connection: two endpoints joined by a line ("draw a connector")
    g.line(cx - 4, cy + 4, cx + 4, cy - 4).stroke(s);
    g.circle(4.4).center(cx - 4.5, cy + 4.5).fill(color);
    g.circle(4.4).center(cx + 4.5, cy - 4.5).fill("#ffffff").stroke(s);
  } else {
    // cog (settings) — glyph is crisp + monochrome
    g.text("⚙")
      .font({ size: 17, anchor: "middle", family: "sans-serif" })
      .fill(color)
      .center(cx, cy)
      .attr("dy", "0.05em");
  }
}
