/** A still of the view: the slate's own background, which is CSS, with the drawing over it. */
const XHTML = "http://www.w3.org/1999/xhtml", SVG = "http://www.w3.org/2000/svg";

/** The styles of one layer of the background. */
export type Layer = Record<string, string>;

/** Paints CSS backgrounds as the browser does, by way of an SVG picture. Such a picture fetches nothing, so any url() in it must hold its own data. */
async function paintLayers(pen: CanvasRenderingContext2D, layers: Layer[], view: { width: number; height: number }) {
  const { width, height } = pen.canvas, svg = document.createElementNS(SVG, "svg"), hold = document.createElementNS(SVG, "foreignObject");
  for (const [name, value] of Object.entries({ width, height, viewBox: `0 0 ${view.width} ${view.height}`, preserveAspectRatio: "none" })) svg.setAttribute(name, String(value));
  hold.setAttribute("width", "100%");
  hold.setAttribute("height", "100%");
  for (const layer of layers) {
    const el = document.createElementNS(XHTML, "div") as HTMLElement;
    el.setAttribute("style", `position:absolute;left:0;top:0;width:${view.width}px;height:${view.height}px;${Object.entries(layer).map(([name, value]) => `${name}:${value}`).join(";")}`);
    hold.append(el);
  }
  svg.append(hold);
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await image.decode();
  pen.drawImage(image, 0, 0, width, height);
}

/** A picture as an address that holds it. */
export function dataUrl(image: HTMLImageElement): string {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth || 1;
  canvas.height = image.naturalHeight || 1;
  canvas.getContext("2d")!.drawImage(image, 0, 0);
  return canvas.toDataURL();
}

/** `drawn` over its background. `view`: the size the background's styles were made for. */
export async function still(drawn: HTMLCanvasElement, color: string, layers: Layer[], view: { width: number; height: number }): Promise<Blob> {
  const canvas = document.createElement("canvas"), pen = canvas.getContext("2d")!;
  canvas.width = drawn.width;
  canvas.height = drawn.height;
  pen.fillStyle = color;
  pen.fillRect(0, 0, canvas.width, canvas.height);
  await paintLayers(pen, layers, view);
  pen.drawImage(drawn, 0, 0);
  return new Promise((done, failed) => canvas.toBlob((blob) => (blob ? done(blob) : failed(new Error("The picture could not be made."))), "image/png"));
}
