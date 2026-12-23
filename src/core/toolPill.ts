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

type Buttons = typeof import("./toolPillButtons");
let buttons: Buttons | undefined;

/**
 * The pill centred on (cx, cy) in `container`; `kind` names its classes. Its buttons (toolPillButtons.ts) are fetched with
 * the first pill: most hosts draw a toolbar of their own, and never need them. Until then the pill is an empty group.
 */
export function toolPill(container: any, kind: "node" | "line", cx: number, cy: number, tools: PillTool[]): any {
  const bar = container.group().addClass(`${kind}-cog`).addClass(`${kind}-toolbar`);
  const draw = (m: Buttons) => (buttons = m).drawPillButtons(bar, kind, cx, cy, tools);
  if (buttons) draw(buttons);
  else import("./toolPillButtons").then(draw).catch(() => {});
  return bar;
}
