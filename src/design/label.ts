/**
 * A page's label: its name and finished size, small and quiet over its top left corner, for people who can edit. It is
 * drawn in the page's own group, so it moves, turns and goes with the page, and pressing it picks the page even where a
 * photo covers all of it. No export has it.
 */
import { rules } from "./rules";

const SVG_NS = "http://www.w3.org/2000/svg";
const SIZE = 12;
const make = (parent: Element, tag: string, attributes: Record<string, string | number>) => {
  const element = parent.ownerDocument.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  return parent.appendChild(element);
};
const labelIn = (node: any) => node.svgGroup?.node?.querySelector?.(":scope > [data-sb-page-label]") as Element | null | undefined;

/** Size a page's label for this zoom: the same on screen at any, its name cut to the page's width, and gone from a page too small to hold it. */
export function fitLabel(node: any, zoom: number): void {
  const group = labelIn(node);
  if (!group) return;
  const [name, size] = rules.labelWords(node.options), [hit, words] = Array.from(group.children), wide = (Number(node.options.width) || 0) * zoom;
  const room = Math.floor(wide / (SIZE * 0.56));
  group.setAttribute("transform", `scale(${1 / zoom})`);
  group.toggleAttribute("display", false);
  if (room < 4) group.setAttribute("display", "none");
  const full = `${name} · ${size}`, text = room >= full.length ? full : room >= name.length ? name : `${name.slice(0, room - 1)}…`;
  if (words.textContent !== text) words.textContent = text;
  hit.setAttribute("width", String(Math.min(wide, text.length * SIZE * 0.6)));
  // The group's children are shifted with its box when a page is resized (Node.applyPositionAndRotation).
  for (const [element, y] of [[hit, -26], [words, -8]] as const) {
    element.setAttribute("x", "0");
    element.setAttribute("y", String(y));
  }
}

export function dropLabel(node: any): void {
  labelIn(node)?.remove();
}

/** Draw the page's label, or draw it again. */
export function drawLabel(node: any, zoom: number): void {
  const { slate, options, svgGroup } = node, [name, size] = rules.labelWords(options);
  svgGroup.node.setAttribute("aria-label", `${name}, page, ${size}`);
  let group = labelIn(node);
  if (!group) {
    group = make(svgGroup.node, "g", { "data-sb-page-label": "", "data-export-never": "" });
    // Room for a finger, from the words up.
    make(group, "rect", { height: 26, fill: "transparent" });
    make(group, "text", { "font-family": "sans-serif", "font-size": SIZE, "fill-opacity": 0.62, style: "user-select:none;-webkit-user-select:none" });
    // The page is held still until it is picked (Slate.capabilitiesOf), so a press here picks it before the drag begins.
    const pick = () => { if (!slate.getSelectedNodes().includes(node)) slate.selectNodes([node], false); };
    for (const type of ["mousedown", "touchstart"]) group.addEventListener(type, pick, { passive: true });
  }
  group.children[1].setAttribute("fill", rules.isDark(slate.options?.containerStyle?.backgroundColor) ? "#ffffff" : "#000000");
  fitLabel(node, zoom);
}
