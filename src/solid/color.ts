/** Colors as notes store them. Pure. */
import type { Rgba } from "./types";

/**
 * Every color word of CSS (gray by either spelling), and the ones for a page's own parts as a browser shows them on a light
 * page, by value: those of one color together, and in STEPS (base 36) how far each color is from the one before it.
 */
const WORDS =
  "black canvastext buttontext buttonborder fieldtext highlighttext selecteditemtext marktext activeborder captiontext inactiveborder infotext menutext threeddarkshadow threedhighlight threedlightshadow " +
  "threedshadow windowframe windowtext currentcolor,navy,darkblue,mediumblue,linktext,blue,darkgreen,accentcolor,green,teal,darkcyan,deepskyblue,darkturquoise,mediumspringgreen,lime,springgreen,aqua " +
  "cyan,midnightblue,dodgerblue,lightseagreen,forestgreen,seagreen,darkslategray,limegreen,mediumseagreen,turquoise,royalblue,steelblue,darkslateblue,mediumturquoise,indigo,visitedtext,darkolivegreen," +
  "cadetblue,cornflowerblue,rebeccapurple,mediumaquamarine,dimgray,slateblue,olivedrab,slategray,lightslategray,mediumslateblue,lawngreen,chartreuse,aquamarine,maroon,purple,olive,gray graytext " +
  "inactivecaptiontext,skyblue,lightskyblue,blueviolet,darkred,darkmagenta,saddlebrown,darkseagreen,lightgreen,mediumpurple,darkviolet,palegreen,darkorchid,yellowgreen,sienna,brown,darkgray,lightblue," +
  "greenyellow,paleturquoise,lightsteelblue,powderblue,firebrick,highlight selecteditem,darkgoldenrod,mediumorchid,rosybrown,darkkhaki,silver,mediumvioletred,indianred,peru,chocolate,tan,lightgray," +
  "thistle,orchid,goldenrod,palevioletred,crimson,gainsboro,plum,burlywood,lightcyan,lavender,darksalmon,violet,palegoldenrod,buttonface buttonhighlight buttonshadow threedface,lightcoral,khaki," +
  "aliceblue,honeydew,azure,sandybrown,wheat,beige,whitesmoke,mintcream,ghostwhite,salmon,antiquewhite,linen,lightgoldenrodyellow,oldlace,red activetext,fuchsia magenta,deeppink,orangered,tomato,hotpink," +
  "coral,darkorange,lightsalmon,orange,lightpink,pink,gold,peachpuff,navajowhite,moccasin,bisque,mistyrose,blanchedalmond,papayawhip,lavenderblush,seashell,cornsilk,lemonchiffon,floralwhite,snow,yellow " +
  "mark,lightyellow,ivory,white canvas field accentcolortext activecaption appworkspace background inactivecaption infobackground menu scrollbar window";
const STEPS =
  "0,3k,b,1u,x,h,jk1,3jz,1z5,3k,26j,ad0,2xe,8nd,va,3j,3k,xunl,7ogf,2zsb,2lbs,guut,12pk,4wkj,dwlb,5v8f,r2p,75qr,2fh3,ta9,32d2,e6tl,fxg,ebu9,6z4d,29po,ufl,3nwf,1bok,1opi,6y5p,9vk9,5g0l,27ma,48ao,5w,18,3k," +
  "p6o,3k,a9gr,f,3bhk,15we,3v,djc,69vg,1og1,3ivf,sfs,6zt1,awk,292e,7r3v,6sxp,6bgf,5vlp,7k9,2pxb,169c,5jc,1rgc,2ehp,6kng,2jm0,34jg,1mfw,49jp,8w5h,8tef,82r,6va7,ewe,1kqv,6ww5,2dj2,abu,146r,wbt,13mo,12pt," +
  "1j8q,3794,8agr,3rsw,6wz8,k3g,1g05,sk1,k5o,3n7,1dd,f,5469,1q37,4kp,p,1z9,46bp,25bn,l7p,zz,1yk,46qc,1gka,73,3v8,9kd,5zb,19p,49o,2i8,41m,w6,3i9,1ze,4dx,qh,s4,16w,f,t,1d8,so,80,zd,ku,dt,z,a,sm,68,g,f";
let value = 0;
const steps = STEPS.split(","), NAMES = new Map(WORDS.split(",").flatMap((words, i) => {
  value += parseInt(steps[i], 36);
  const hex = "#" + value.toString(16).padStart(6, "0");
  return words.split(" ").map((word) => [word, hex] as const);
}));
const DEFAULT: Rgba = [240 / 255, 240 / 255, 240 / 255, 1];

/** "#rgb", "#rrggbb(aa)", rgb(), hsl() or a name; null for none ("none", "transparent"). */
export function readColor(value: unknown): Rgba | null {
  if (value === undefined || value === null || value === "") return DEFAULT;
  const text = String(value).trim().toLowerCase();
  if (text === "none" || text === "transparent") return null;
  const hex = /^#([0-9a-f]{3,8})$/.exec(NAMES.get(text.replace("grey", "gray")) ?? text)?.[1];
  if (hex && hex.length !== 5 && hex.length !== 7) {
    const by = hex.length < 5 ? 1 : 2, part = (i: number) => parseInt(hex.slice(i * by, i * by + by).repeat(3 - by), 16) / 255;
    return [part(0), part(1), part(2), hex.length % 4 ? 1 : part(3)];
  }
  const call = /^(rgb|hsl)a?\(([^)]*)\)$/.exec(text);
  const parts: string[] = call?.[2].match(/[\d.+-]+%?/g) ?? [];
  if (!call || parts.length < 3) return DEFAULT;
  const share = (word: string, whole: number) => Math.max(0, Math.min(1, parseFloat(word) / (word.endsWith("%") ? 100 : whole) || 0));
  const alpha = parts[3] ? share(parts[3], 1) : 1;
  if (call[1] === "rgb") return [share(parts[0], 255), share(parts[1], 255), share(parts[2], 255), alpha];
  const hue = parseFloat(parts[0]) || 0, s = share(parts[1], 100), l = share(parts[2], 100);
  const channel = (n: number) => { const k = (((n + hue / 30) % 12) + 12) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return [channel(0), channel(8), channel(4), alpha];
}

const mean = (colors: Rgba[]): Rgba => [0, 1, 2, 3].map((i) => colors.reduce((sum, color) => sum + color[i], 0) / colors.length) as Rgba;

/** A note's fill as one color: a gradient is the mean of its colors. null: it is not filled. */
export function noteFill(options: Record<string, any>): Rgba | null {
  const opacity = options.opacity ?? 1, stops = Array.isArray(options.fillGradient?.stops) ? options.fillGradient.stops : [];
  const text = String(options.backgroundColor ?? "");
  // A first slate's "colorA-colorB".
  const parts = stops.length ? stops.map((stop: any) => { const c = readColor(stop?.color); return c && [c[0], c[1], c[2], c[3] * (stop?.opacity ?? 1)]; })
    : text.includes("-") ? text.split("-").filter(Boolean).map(readColor) : [readColor(options.backgroundColor)];
  const colors = parts.filter(Boolean) as Rgba[];
  if (!colors.length) return null;
  const [r, g, b, a] = mean(colors), alpha = a * Math.max(0, Math.min(1, Number(opacity) || 0));
  return alpha > 0 ? [r, g, b, alpha] : null;
}
