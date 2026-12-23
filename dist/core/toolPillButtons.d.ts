/** toolPillButtons.ts: what a selected note's or line's pill holds (toolPill.ts), fetched when the first pill is drawn. */
import { type PillTool } from "./toolPill";
/** Draws the pill and its buttons, centred on (cx, cy), into its group. */
export declare function drawPillButtons(bar: any, kind: "node" | "line", cx: number, cy: number, tools: PillTool[]): void;
