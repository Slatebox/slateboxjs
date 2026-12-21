/**
 * toolPill.ts: the white pill of round buttons over a selected note (Node.showNodeCog) or a selected line
 * (Connector.showLineCog), for a host that draws no context toolbar of its own.
 */
export interface PillTool {
  key: string;
  color: string;
  onClick?: () => void;
  /** Starts on the press, not the click. */
  onPress?: (e: any) => void;
}

/** A pill button's hit radius. */
export const PILL_RADIUS = 15;
/** The grey of a button that changes nothing by itself. */
export const PILL_NEUTRAL = "#5b6472";

/** Draws the pill centred on (cx, cy) in `container`. `kind` names its classes; `drawIcon` draws a button's picture. */
export function drawToolPill(
  container: any,
  kind: "node" | "line",
  cx: number,
  cy: number,
  tools: PillTool[],
  drawIcon?: (g: any, key: string, cx: number, cy: number, color: string) => void
): any {
  const R = PILL_RADIUS;
  const GAP = 6; // gap between buttons
  const totalW = tools.length * (R * 2 + GAP) - GAP;
  const bar = container.group().addClass(`${kind}-cog`).addClass(`${kind}-toolbar`);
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
    drawIcon?.(btn, t.key, bx, cy, t.color);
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
  return bar;
}
