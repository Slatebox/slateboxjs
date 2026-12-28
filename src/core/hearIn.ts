/**
 * Hears these events in the window an element stands in, before anything inside that window takes them; the answer stops it.
 * Its own window, not this script's: a page may draw a slate into a frame, and a press there is heard there only.
 */
export function hearIn(element: Element, types: string[], heard: (ev: any) => void): () => void {
  const view = element.ownerDocument.defaultView as any;
  const each = (how: string) => types.forEach((type) => view?.[how](type, heard, true));
  each("addEventListener");
  return () => each("removeEventListener");
}
