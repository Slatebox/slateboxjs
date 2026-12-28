/**
 * What is drawn: one merged mesh of every part, its edges, borders, words, lines and shadows, each in one draw call in
 * every browser. Where a part is, its color and how it is marked are numbers in a small texture, so a move, a selection
 * or layers coming apart sends a few numbers and no triangles. Nothing here decides anything; index.ts does.
 */
import {
  BufferGeometry, CanvasTexture, CustomBlending, DataTexture, DirectionalLight, DoubleSide, Float32BufferAttribute, EqualStencilFunc, FloatType, GreaterDepth, GreaterEqualStencilFunc, GreaterStencilFunc, InstancedBufferAttribute, InstancedBufferGeometry,
  Int8BufferAttribute, LessEqualDepth, LinearFilter, LinearMipmapLinearFilter, Mesh, NearestFilter, NoBlending, NoColorSpace, OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera, PerspectiveCamera, PlaneGeometry, ReplaceStencilOp, RGBAFormat, Scene, ShaderMaterial,
  Uint32BufferAttribute, UniformsLib, UniformsUtils, Vector2, Vector3, Vector4, VSMShadowMap, WebGLRenderer, ZeroStencilOp, type IUniform, type Object3D,
} from "three";
import { axes, eyeDistance, unitsPerPixel, type CameraState, type Screen, type V3 } from "./camera";
import { toLinear, type Look } from "./look";
import { RIBBON_SIZE, type Ribbons } from "./ribbons";
import { EDGE, EDGE_SIZE, type Shape } from "./shape";

/** One thing with a place of its own: a part, a flat note, a line's words. */
export interface Item {
  shape: Shape | null;
  at: V3;
  /** Its height against its shape's. */
  tall: number;
  color: ArrayLike<number>;
  alpha: number;
  mark: ArrayLike<number> | null;
  /** 0 to 1. */
  marked: number;
  border: { color: ArrayLike<number>; opacity: number; inside: number; outside: number } | null;
  /** The fill on its top: where on the sheet, and the note's box about its middle (from the part's origin, y up). `bare`: it has lines of its own along the edge, so no light is drawn over them there. */
  fill: { uv: number[]; x: number; y: number; w: number; h: number; angle: number; bare?: boolean } | null;
  /** How little of the dark round its foot there is: 0 where it stands on something, 1 in the air. */
  afloat?: number;
  /** Before how many others whose tops lie in one plane with its own it is (content.ts, fronts); whether it lies over one of them itself, and under one. */
  front?: number; over?: boolean; under?: boolean;
  /** What it is made of, where that is not plain (solid-surfaces.ts). */
  made?: string;
}

/** What draws glass, metal and the like, in a file of its own (solid-surfaces.ts). */
export interface Surfaces {
  /** Which of these it draws in the view's place: glass, and with it all else one sees through. */
  takes(items: Item[]): (it: Item) => boolean;
  /** The items' numbers were written, or the words on them. */
  sync(items: Item[], stickers: Sticker[]): void;
  /** The way to the eye. */
  turn(eye: V3): void;
  /** What it holds that may be on no mesh just now, for `letGo`: the view's programs or its own in their place, all of glass, its table. */
  readonly own: Array<[mesh: Mesh, key: string, was: ShaderMaterial, now: ShaderMaterial]>;
  readonly under: Map<number, ShaderMaterial[]>;
  readonly table: IUniform;
}

/** A picture lying on an item, or (stands) facing the camera. x, y: its middle from the item's origin, y up. */
export interface Sticker { item: number; x: number; y: number; z: number; w: number; h: number; angle: number; uv: ArrayLike<number>; kind: "words" | "fill" | "stands" }

export interface LineItem { from: V3; to: V3; color: ArrayLike<number>; alpha: number; half: number; length: number; /** 1: dashes, 2: dots. */ dash?: number }

const ITEM_TEXELS = 8, LINE_TEXELS = 3;
/** Texels to a row of a table of numbers. */
export const ROW = 1024;

const HEAD = /* glsl */ `
precision highp float; precision highp sampler2D;
uniform sampler2D uItems; uniform float uRise, uPass, uLight, uLayer; uniform vec4 uEye; uniform vec2 uScreen;
vec4 itemAt(float n, int k) { int i = int(n + .5) * ${ITEM_TEXELS} + k; return texelFetch(uItems, ivec2(i % ${ROW}, i / ${ROW}), 0); }
// Solid things are drawn in the first pass, see-through ones in the second.
bool passes(float a) { return a > .004 && (uPass < .5 ? a > .996 : a <= .996); }
vec3 onItem(vec4 where, vec3 p) { p.z *= where.w; return p + where.xyz; }
vec3 toEye(vec3 p) { return uEye.w > .5 ? normalize(uEye.xyz - p) : uEye.xyz; }
// Of notes as high as each other (SolidScene.show): the time at which an item's rim and words are drawn, and that at which it is painted again, over what lies under it.
bool inTurn(float n) { return uLayer < -.5 || mod(itemAt(n, 4).w, 32.) == uLayer; }
bool again(float n) { return uLayer < .5 - uPass || floor(itemAt(n, 4).w / 32.) == uLayer; }
#define NOWHERE vec4(2., 2., 2., 1.)
`;

/** What a presentation answers in its own way (stage/glsl.ts): where a thing is and how high, its color and fill, where its hem lies, the ends of a line, the light on it. */
export interface Answers { vertex: string; fragment: string }
export const EVERYDAY: Answers = {
  vertex: /* glsl */ `
vec4 placeAt(float n) { vec4 at = itemAt(n, 0); return vec4(at.xy, at.zw * uRise); }
#define inkAt(n) itemAt(n, 1)
#define fillAt(n) itemAt(n, 5)
#define hemAt(n, p) vec4(onItem(placeAt(n), p), 1.)
#define endsOf(n, from, to) from.z *= uRise; to.z *= uRise
#define litAt(c, n, p) c
#define edgeAt(c, n, p, out2) c
#define LIT_V(n, p)
#define LINE_LIT(n, t, p)
`,
  fragment: /* glsl */ `
#define LIT(c)
#define LIT_WORDS(c)
#define LIT_LINE(c)
`,
};
export const SHADOW_V = /* glsl */ `
#include <shadowmap_pars_vertex>
void shadowAt(vec3 p, vec3 n) {
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(p + n * directionalLightShadows[0].shadowNormalBias, 1.);
#endif
}`;
export const SHADOW_F = /* glsl */ `
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
`;

export const SOLID_V = SHADOW_V + /* glsl */ `
attribute vec4 way; attribute float item;
varying vec3 vN; varying float vUp; varying vec4 vColor; varying vec3 vMark; varying vec2 vAt; flat varying vec4 vUv;
void main() {
  vec4 where = placeAt(item), color = inkAt(item), mark = itemAt(item, 2);
  if (!passes(color.a)) { gl_Position = NOWHERE; return; }
  if (!again(item)) { gl_Position = NOWHERE; return; }
  vec3 p = onItem(where, position);
  vN = way.xyz; vUp = way.w; vColor = color; vMark = vec3(mark.a > .1 && mark.a < .75 ? 1. : 0.); vUv = fillAt(item);
  vec4 box = itemAt(item, 6); vec2 turn = itemAt(item, 7).xy, q = position.xy - box.xy;
  vAt = vec2(dot(q, vec2(turn.x, -turn.y)) / max(box.z, 1e-6) + .5, dot(q, vec2(-turn.y, -turn.x)) / max(box.w, 1e-6) + .5);
  shadowAt(p, way.xyz);
  LIT_V(item, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;
export const SOLID_F = /* glsl */ `
precision highp float;
uniform float uLight, uFoot, uPocket, uShadow; uniform vec2 uWall; uniform vec3 uKey, uShade; uniform sampler2D uFills;
varying vec3 vN; varying float vUp; varying vec4 vColor; varying vec3 vMark; varying vec2 vAt; flat varying vec4 vUv;
${SHADOW_F}
void main() {
  vec3 n = normalize(vN), base = vColor.rgb;
  float up = smoothstep(.6, .98, n.z), top = up * step(.99, vUp);
  if (vUv.z > 0. && top > .5) { vec4 c = texture2D(uFills, vUv.xy + clamp(vAt, 0., 1.) * vUv.zw); base = mix(base, sRGBTransferEOTF(vec4(c.rgb / max(c.a, .004), 1.)).rgb, min(1., c.a / max(vColor.a, .004))); }
  float side = dot(n.xy, normalize(uKey.xy)) * .5 + .5;
  float wall = mix(uWall.x, uWall.y, side * side * (3. - 2. * side)) * (vUp < 0. ? -vUp : mix(uFoot, 1., vUp));
  float lit = mix(wall, mix(uPocket, 1., step(.99, vUp)), up);
  // Shade is never gray: it leans to the color of the sky.
  vec3 color = base * mix(vec3(1.), lit * mix(vec3(.88, .96, 1.14), vec3(1.), lit), uLight);
  float dim = (1. - getShadowMask()) * uShadow * uLight * mix(.35, 1., up);
  color = mix(color, color * uShade, dim);
  color = mix(color, vec3(1.), vMark.x * .1);
  LIT(color);
  gl_FragColor = vec4(color, 1.);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a;
}`;

const DEPTH_V = /* glsl */ `
attribute float item;
void main() { vec4 color = inkAt(item); if (color.a < .996) { gl_Position = NOWHERE; return; } gl_Position = projectionMatrix * viewMatrix * vec4(onItem(placeAt(item), position), 1.); }`;

export const FLOOR_V = SHADOW_V + /* glsl */ `void main() { vec4 p = modelMatrix * vec4(position, 1.); shadowAt(p.xyz, vec3(0., 0., 1.)); gl_Position = projectionMatrix * viewMatrix * p; }`;
export const FLOOR_F = /* glsl */ `
uniform float uLight, uFloor; uniform vec3 uShade;
${SHADOW_F}
void main() { float a = (1. - getShadowMask()) * uFloor * uLight; gl_FragColor = vec4(uShade * .5 * a, a); }`;

export const HEM_V = /* glsl */ `
attribute vec4 hem; attribute vec2 away; attribute float item; uniform float uUnit; varying vec2 vDark;
void main() {
  vec4 color = inkAt(item);
  if (color.a < .004 || uPass > .5) { gl_Position = NOWHERE; return; }
  // It begins a little under the part: solids are drawn a bit further back than they are, so the last of a wall is not in front of what it stands on.
  // Not where it floats above that: there the dark goes on under it (stage/glsl.ts).
  vec4 at = hemAt(item, hem.xyz); at.xy -= away * 1.5 / uUnit * step(onItem(placeAt(item), hem.xyz).z - at.z, .3); vDark = vec2(hem.w, color.a * at.w * (1. - itemAt(item, 4).z));
  gl_Position = projectionMatrix * viewMatrix * vec4(at.xy, at.z + .04, 1.);
}`;
const HEM_F = /* glsl */ `uniform float uLight, uHem; uniform vec3 uShade; varying vec2 vDark;
void main() { float a = vDark.x * vDark.x * uHem * uLight * vDark.y; gl_FragColor = vec4(uShade * .5 * a, a); }`;

export const EDGE_V = /* glsl */ `
attribute vec3 a, b; attribute vec4 out4; uniform float uPixel, uUnit; uniform vec2 uRim; uniform vec3 uKey;
varying vec4 vColor; varying vec2 vAcross;
void main() {
  float item = out4.w, kind = out4.z;
  vec4 color = inkAt(item), mark = itemAt(item, 2);
  float chosen = step(.75, mark.a), seen = mix(uLight, 1., chosen);
  if (!passes(color.a) || !inTurn(item) || seen < .01 || ((kind == ${EDGE.foot}. || kind == ${EDGE.slot}. || (kind == ${EDGE.rim}. && itemAt(item, 7).z * itemAt(item, 5).z > 0.)) && chosen < .5)) { gl_Position = NOWHERE; return; }
  vec4 where = placeAt(item);
  float want = kind == ${EDGE.rim}. ? 1.5 * uUnit : .9 * uUnit, wide = clamp(want, 1., 2.) + chosen * 2.2, thin = min(1., max(want, .45));
  // Pulled towards the eye, so that the half of it that lies over the top is not under the top.
  vec3 m = onItem(where, a), n = onItem(where, b), eye = toEye(m), pull = eye * ((wide * .5 + .6) / uUnit * min(6., length(eye.xy) / max(eye.z, .15)) + .02);
  vec4 p = projectionMatrix * viewMatrix * vec4(m + pull, 1.), q = projectionMatrix * viewMatrix * vec4(n + pull, 1.);
  vec2 along = (q.xy / q.w - p.xy / p.w) * uScreen; float size = length(along); along = size > 1e-4 ? along / size : vec2(1., 0.);
  // Ends run on into the next one, but not where two see-through ones would make a dot.
  float solid = max(chosen, kind == ${EDGE.rim}. ? 1. : .55);
  vec4 at = position.x < .5 ? p : q;
  at.xy += (vec2(-along.y, along.x) * position.y + along * (position.x * 2. - 1.) * .5 * step(.999, thin * solid)) * wide * uPixel / uScreen * at.w;
  at.z -= (uEye.w > .5 ? .00002 * at.w : .00002) * (1. + chosen);
  vec4 border = itemAt(item, 3);
  if (kind == ${EDGE.rim}.) color.rgb = mix(color.rgb, border.rgb, border.a);
  float turned = dot(out4.xy, normalize(uKey.xy));
  // A soft shine that goes round a corner evenly, weaker on a dark note, where it would be a white wire.
  float bright = dot(color.rgb, vec3(.3, .5, .2));
  vec3 lit = mix(color.rgb, mix(vec3(1.), color.rgb / max(.02, max(color.r, max(color.g, color.b))), .4), uRim.x * smoothstep(-.35, 1., turned) * (.04 + .96 * pow(bright, .6))) * (1. - uRim.y * smoothstep(.25, -1., turned));
  if (kind == ${EDGE.corner}.) lit = mix(color.rgb * .62, color.rgb, turned * .5 + .5);
  if (kind == ${EDGE.inner}.) lit = color.rgb * .5;
  lit = edgeAt(lit, item, m, out4.xy);
  vColor = vec4(mix(lit, mark.rgb, step(.1, mark.a) * max(chosen, .6)), seen * thin * solid * mix(color.a, 1., chosen * .6));
  // Chosen: a line in the accent with a light casing, seen on a note of any color.
  vAcross = vec2(position.y * wide, chosen);
  gl_Position = at;
}`;
const EDGE_F = /* glsl */ `varying vec4 vColor; varying vec2 vAcross;
void main() { gl_FragColor = vec4(mix(vColor.rgb, vec3(1.), vAcross.y * smoothstep(1.9, 2.4, abs(vAcross.x))), 1.);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a; }`;

export const BORDER_V = /* glsl */ `
attribute vec3 a, b; attribute vec4 out4; varying vec4 vColor; varying vec2 vAcross;
void main() {
  vAcross = vec2(0.);
  vec4 color = inkAt(out4.w), border = itemAt(out4.w, 3), more = itemAt(out4.w, 4);
  if (color.a < .004 || border.a < .004 || !inTurn(out4.w) || (out4.z != ${EDGE.rim}. && out4.z != ${EDGE.slot}.) || uPass > .5) { gl_Position = NOWHERE; return; }
  vec2 along = b.xy - a.xy; float size = length(along); along /= max(size, 1e-6);
  // The half of the border outside the outline goes inside as the light comes up: in 3D it would hang in the air.
  float outside = more.y * (1. - uLight) * step(0., position.y);
  vec3 p = mix(a, b, position.x);
  p.xy += out4.xy * (position.y > 0. ? outside : -more.x - more.y * uLight) + along * (position.x * 2. - 1.) * outside;
  p = onItem(placeAt(out4.w), p);
  vColor = vec4(litAt(border.rgb, out4.w, p), border.a * color.a);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;

export const LINE_V = /* glsl */ `
uniform sampler2D uLines; uniform float uUnit; attribute vec3 at; attribute vec4 frame; attribute vec2 end; varying vec4 vColor; varying float vAcross; varying vec3 vGap;
vec4 lineAt(int k) { int i = int(end.y + .5) * ${LINE_TEXELS} + k; return texelFetch(uLines, ivec2(i % ${ROW}, i / ${ROW}), 0); }
void main() {
  vec4 from = lineAt(0), to = lineAt(1), color = lineAt(2);
  // How it is dashed comes with its red.
  float dash = floor(color.r * .5); color.r -= dash * 2.;
  // The share of the way along, then how many dashes with their gaps the line is long, and how much of one is dash.
  vGap = dash > 1.5 ? vec3(at.z, to.w / color.w / 5., .4) : vec3(at.z, dash * to.w / color.w / 14., .57);
  endsOf(end.y, from, to);
  if (!passes(from.w)) { gl_Position = NOWHERE; return; }
  vec3 move = to.xyz - from.xyz, p = vec3(at.xy, 0.) + mix(from.xyz, to.xyz, at.z);
  vec3 way = normalize(vec3(frame.xy, 0.) + move / to.w * (end.x < 0. ? -1. : 1.)), eye = toEye(p);
  vec3 side = cross(eye, way); float size = length(side); side = size > .05 ? side / size : vec3(-frame.y, frame.x, 0.);
  p += way * frame.z + side * frame.w;
  // Pulled towards the eye, so that no half of the strip is under the plate it lies on.
  // A steep one goes through the plate, and is not.
  p += eye * uLight * (.3 + (color.w + 2. / uUnit) * min(6., length(eye.xy) / max(eye.z, .15))) * (1. - smoothstep(.06, .3, abs(way.z)));
  vColor = vec4(color.rgb, from.w); vAcross = end.x == 0. ? sign(frame.w) : 0.;
  LINE_LIT(end.y, at.z, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;
const LINE_F = /* glsl */ `uniform float uLight, uBehind; varying vec4 vColor; varying float vAcross; varying vec3 vGap;
void main() { if (fract(min(vGap.x, 1. - vGap.x) * vGap.y) > vGap.z) discard; gl_FragColor = vec4(vColor.rgb * mix(1., 1. - .28 * vAcross * vAcross, uLight * .8), 1.);
LIT_LINE(gl_FragColor.rgb);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a * (uBehind > 0. ? uBehind * uLight : 1.); }`;

export const STICKER_V = /* glsl */ `
uniform float uWords; uniform vec3 uRight, uTop; attribute vec4 box, uv4; attribute vec4 more; // more: z, item, cos, sin
attribute float kind; varying vec2 vUv; varying float vFade; flat varying float vKind;
void main() {
  vec4 color = inkAt(more.y); float fade = kind == 0. ? uWords : 1.;
  if (!passes(color.a) || !inTurn(more.y) || fade < .01) { gl_Position = NOWHERE; return; }
  vec2 c = position.xy * box.zw; vec3 p;
  if (kind > 1.5) p = onItem(placeAt(more.y), vec3(box.xy, more.x)) + uRight * c.x + uTop * c.y;
  // In front of its own line, however steep.
  if (kind > 1.5) p += toEye(p) * uLight * (box.z + 2.);
  else p = onItem(placeAt(more.y), vec3(box.xy + vec2(c.x * more.z + c.y * more.w, -c.x * more.w + c.y * more.z), more.x)) + vec3(0., 0., .05);
  vUv = uv4.xy + vec2(position.x + .5, .5 - position.y) * uv4.zw; vFade = fade * color.a; vKind = kind;
  LIT_V(more.y, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;
export const STICKER_F = /* glsl */ `uniform sampler2D uWordSheet, uFills; varying vec2 vUv; varying float vFade; flat varying float vKind;
void main() { vec4 c = vKind == 1. ? texture2D(uFills, vUv) : texture2D(uWordSheet, vUv, -.5); if (c.a < .004) discard; LIT_WORDS(c); gl_FragColor = c * vFade; }`;

type Uniforms = Record<string, IUniform>;
const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/** shadows: the size of the shadow map; 0, none. */
export interface SceneOptions { shadows: number }

/** Solids are drawn a little further back than they are, so that what lies on them is before them. */
const BACK = { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 };

/** Throws when the browser gives no WebGL2. */
export class SolidScene {
  readonly canvas = document.createElement("canvas");
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  private readonly flatCamera = new OrthographicCamera();
  camera: OrthographicCamera | PerspectiveCamera = this.flatCamera;
  private readonly deepCamera = new PerspectiveCamera();
  readonly sun = new DirectionalLight(0xffffff, 1);
  readonly u: Uniforms = {
    uItems: { value: null }, uLines: { value: null }, uRise: { value: 1 }, uLight: { value: 0 }, uEye: { value: new Vector4(0, 0, 1, 0) }, uScreen: { value: new Vector2(1, 1) }, uPixel: { value: 1 }, uUnit: { value: 1 }, uLayer: { value: -1 },
    uKey: { value: new Vector3() }, uWall: { value: new Vector2() }, uFoot: { value: 1 }, uPocket: { value: 1 }, uShadow: { value: 0 }, uFloor: { value: 0 }, uShade: { value: new Vector3() }, uHem: { value: 0 }, uRim: { value: new Vector2() },
    uFills: { value: null }, uWordSheet: { value: null }, uWords: { value: 1 }, uRight: { value: new Vector3() }, uTop: { value: new Vector3() },
  };
  readonly solid: Mesh; readonly glassDepth: Mesh; readonly glass: Mesh; readonly hem: Mesh; readonly floor: Mesh;
  readonly edges: Mesh; readonly glassEdges: Mesh; readonly border: Mesh; readonly lines: Mesh; readonly behind: Mesh; readonly glassLines: Mesh; readonly stickers: Mesh; readonly glassStickers: Mesh;
  /** Whether the pictures are drawn without a graphics card. */
  readonly software: boolean;
  private items: Item[] = [];
  private lineItems: LineItem[] = [];
  private look: Look | null = null;
  private region = "";
  private readonly shadows: boolean;
  private screen: Screen = { width: 1, height: 1 };
  /** Whether edges are drawn (they are left out of a very large slate). */
  drawEdges = true;
  /** Counted for tests and measuring. */
  frames = 0;

  constructor(options: SceneOptions) {
    // Its own context, so that none is WebGL 1 and a browser that would draw in software says so.
    const context = this.canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, stencil: true, powerPreference: "high-performance" });
    if (!context) throw new Error("no_webgl");
    const info = context.getExtension("WEBGL_debug_renderer_info");
    this.software = SOFTWARE.test(String(context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER)));
    this.renderer = new WebGLRenderer({ canvas: this.canvas, context, alpha: true, antialias: true });
    this.renderer.setClearColor(0, 0);
    this.shadows = options.shadows > 0;
    this.renderer.shadowMap.enabled = this.shadows;
    this.renderer.shadowMap.type = VSMShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.sun.castShadow = this.shadows;
    this.shadowSize(options.shadows);
    this.sun.shadow.blurSamples = 12;
    this.scene.add(this.sun, this.sun.target);

    const mesh = this.mesh, lay = { transparent: true, depthWrite: false };
    this.floor = mesh(this.material(FLOOR_V, FLOOR_F, 0, { ...lay, lights: true }), 0, new PlaneGeometry(1, 1));
    this.floor.matrixAutoUpdate = true;
    this.floor.receiveShadow = true;
    this.solid = mesh(this.material(SOLID_V, SOLID_F, 0, { ...BACK, blending: NoBlending, lights: true }), 1);
    this.solid.castShadow = this.solid.receiveShadow = true;
    this.solid.customDepthMaterial = this.material(DEPTH_V, "void main() { gl_FragColor = vec4(1.); }", 0, { side: DoubleSide });
    this.hem = mesh(this.material(HEM_V, HEM_F, 0, lay), 2);
    this.border = mesh(this.material(BORDER_V, EDGE_F, 0, { ...lay, side: DoubleSide }), 3);
    this.lines = mesh(this.material(LINE_V, LINE_F, 0, { side: DoubleSide, blending: NoBlending }), 4);
    // The part of a line that something stands in front of is still there, faintly: where it goes is never lost.
    this.behind = mesh(this.material(LINE_V, LINE_F, 0, { ...lay, side: DoubleSide, depthFunc: GreaterDepth, uBehind: 0.26 }), 4.5);
    this.edges = mesh(this.material(EDGE_V, EDGE_F, 0, { ...lay, side: DoubleSide }), 5);
    this.stickers = mesh(this.material(STICKER_V, STICKER_F, 0, { ...lay, side: DoubleSide }), 6);
    // See-through things: depth first, so that only their nearest faces show.
    this.glassDepth = mesh(this.material(SOLID_V, "void main() { gl_FragColor = vec4(0.); }", 1, { colorWrite: false }), 7);
    this.glass = mesh(this.material(SOLID_V, SOLID_F, 1, { transparent: true, depthWrite: false, depthFunc: LessEqualDepth, lights: true }), 8);
    this.glass.receiveShadow = false;
    this.glassLines = mesh(this.material(LINE_V, LINE_F, 1, { ...lay, side: DoubleSide }), 9);
    this.glassEdges = mesh(this.material(EDGE_V, EDGE_F, 1, { ...lay, side: DoubleSide }), 10);
    this.glassStickers = mesh(this.material(STICKER_V, STICKER_F, 1, { ...lay, side: DoubleSide }), 11);
  }

  mesh = (material: ShaderMaterial, order: number, geometry: BufferGeometry = new BufferGeometry()) => {
    const made = new Mesh(geometry, material);
    made.frustumCulled = false;
    made.renderOrder = order;
    made.matrixAutoUpdate = false;
    made.visible = false;
    this.scene.add(made);
    return made;
  };

  material(vertex: string, fragment: string, pass: number, { uBehind = 0, uLayer, ...options }: Record<string, any>): ShaderMaterial {
    const uniforms = { uBehind: { value: uBehind }, ...(options.lights ? UniformsUtils.clone(UniformsLib.lights) : {}), ...this.u, uPass: { value: pass }, ...(uLayer === undefined ? {} : { uLayer: { value: uLayer } }) };
    return new ShaderMaterial({
      vertexShader: HEAD + EVERYDAY.vertex + vertex, fragmentShader: EVERYDAY.fragment + fragment, uniforms, ...options,
      ...(options.blending === undefined ? { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor } : {}),
    });
  }

  setLook(look: Look) {
    this.look = look;
    const u = this.u;
    u.uKey.value.set(...look.key).normalize();
    u.uWall.value.set(...look.wall);
    u.uFoot.value = look.foot; u.uPocket.value = look.pocket; u.uHem.value = look.hem;
    u.uShade.value.set(...look.shade);
    u.uRim.value.set(...look.rim);
    this.region = "";
  }

  /** The items and their shapes. Only when a shape came, went or changed. */
  setItems(items: Item[]) {
    this.items = items;
    let vertices = 0, indices = 0, hems = 0, hemIndices = 0;
    for (const { shape } of items) if (shape) { vertices += shape.positions.length / 3; indices += shape.indices.length; hems += shape.hem.length / 4; hemIndices += shape.hemIndices.length; }
    const at = new Float32Array(vertices * 3), way = new Int8Array(vertices * 4), item = new Float32Array(vertices), index = new Uint32Array(indices);
    const hem = new Float32Array(hems * 4), away = new Float32Array(hems * 2), hemItem = new Float32Array(hems), hemIndex = new Uint32Array(hemIndices);
    let v = 0, i = 0, h = 0, j = 0;
    items.forEach(({ shape }, n) => {
      if (!shape) return;
      const count = shape.positions.length / 3, soft = shape.hem.length / 4;
      at.set(shape.positions, v * 3); way.set(shape.normals, v * 4); item.fill(n, v, v + count);
      for (let k = 0; k < shape.indices.length; k++) index[i++] = shape.indices[k] + v;
      v += count;
      hem.set(shape.hem, h * 4); hemItem.fill(n, h, h + soft);
      // In pairs: where the part ends, and how far out its dark goes from there.
      for (let k = 0; k < soft; k += 2) { const o = 4 * k, x = shape.hem[o + 4] - shape.hem[o], y = shape.hem[o + 5] - shape.hem[o + 1], size = Math.hypot(x, y) || 1; away[2 * (h + k)] = x / size; away[2 * (h + k) + 1] = y / size; }
      for (let k = 0; k < shape.hemIndices.length; k++) hemIndex[j++] = shape.hemIndices[k] + h;
      h += soft;
    });
    const solids = new BufferGeometry();
    solids.setAttribute("position", new Float32BufferAttribute(at, 3));
    solids.setAttribute("way", new Int8BufferAttribute(way, 4, true));
    solids.setAttribute("item", new Float32BufferAttribute(item, 1));
    solids.setIndex(new Uint32BufferAttribute(index, 1));
    this.swap([this.solid, this.glass, this.glassDepth], solids);
    const hemmed = new BufferGeometry();
    hemmed.setAttribute("hem", new Float32BufferAttribute(hem, 4));
    hemmed.setAttribute("away", new Float32BufferAttribute(away, 2));
    hemmed.setAttribute("item", new Float32BufferAttribute(hemItem, 1));
    hemmed.setIndex(new Uint32BufferAttribute(hemIndex, 1));
    this.swap([this.hem], hemmed);
    // A border is drawn on rims and nothing else.
    this.swap([this.border], this.edgesOf((kind) => kind === EDGE.rim || kind === EDGE.slot));
    this.footed = null;
    this.dressed = false;
    // (words laid before may name an item that is gone; those that stay are laid anew right after this)
    this.laid = this.laid.filter(({ item }) => item < items.length);
    this.moveItems();
  }

  /** Whether the edges have the parts' feet among them: only a chosen part shows its own. */
  private footed: boolean | null = null;
  /** The edges drawn are those of bodies (solid-bodies.ts), until the parts are set again. */
  private dressed = false;
  private edgesOf(wanted: (kind: number) => boolean): BufferGeometry {
    const a: number[] = [], b: number[] = [], out: number[] = [];
    this.items.forEach(({ shape }, n) => {
      if (shape) for (let k = 0, { edges } = shape; k < edges.length; k += EDGE_SIZE) if (wanted(edges[k + 8])) {
        a.push(edges[k], edges[k + 1], edges[k + 2]); b.push(edges[k + 3], edges[k + 4], edges[k + 5]); out.push(edges[k + 6], edges[k + 7], edges[k + 8], n);
      }
    });
    return this.strips(a, b, out);
  }
  /** Lines from a to b; out: the way each faces, its kind and its item. */
  strips(a: ArrayLike<number>, b: ArrayLike<number>, out: ArrayLike<number>) { return strips({ a: [a, 3], b: [b, 3], out4: [out, 4] }, this.software); }

  swap(meshes: Mesh[], geometry: BufferGeometry) {
    for (const old of new Set(meshes.map((mesh) => mesh.geometry))) { old.dispose(); this.gone.add(old); }
    for (const mesh of meshes) mesh.geometry = geometry;
    if (meshes[0] === this.edges) this.dressed = true;
  }

  /** The same items in the same order, their numbers changed. */
  moveItems(items = this.items) {
    this.items = items;
    const taken = this.surfaces?.takes(items), data = this.table("uItems", items.length * ITEM_TEXELS), times = this.times = Math.min(30, items.reduce((most, it) => (it.over ? Math.max(most, it.front ?? 0) : most), 0));
    items.forEach((it, n) => {
      const o = n * ITEM_TEXELS * 4, put = (k: number, ...values: number[]) => data.set(values, o + 4 * k), lin = (c: ArrayLike<number>) => [toLinear(c[0]), toLinear(c[1]), toLinear(c[2])];
      put(0, it.at[0], it.at[1], it.at[2], it.tall);
      put(1, ...lin(it.color), taken?.(it) ? 0 : it.alpha);
      put(2, ...(it.mark ? lin(it.mark) : [0, 0, 0]), it.mark ? it.marked : 0);
      put(3, ...(it.border ? lin(it.border.color) : [0, 0, 0]), it.border?.opacity ?? 0);
      put(4, it.border?.inside ?? 0, it.border?.outside ?? 0, it.afloat ?? 0, (it.under ? Math.min(it.front ?? 0, times - 1) : times) + 32 * (it.over ? Math.min(it.front ?? 0, times) : 0));
      put(5, ...(it.fill?.uv ?? [0, 0, 0, 0]));
      if (it.fill) { const f = it.fill, r = (f.angle * Math.PI) / 180; put(6, f.x, f.y, f.w, f.h); put(7, Math.cos(r), Math.sin(r), f.bare ? 1 : 0, 0); }
    });
    this.u.uItems.value.needsUpdate = true;
    const glass = items.some((it) => it.alpha > 0.004 && it.alpha <= 0.996), solids = this.solid.geometry.index?.count ?? 0;
    this.solid.visible = this.hem.visible = solids > 0;
    this.border.visible = solids > 0 && items.some((it) => it.border);
    this.glass.visible = this.glassDepth.visible = solids > 0 && glass;
    this.edges.visible = solids > 0 && this.drawEdges;
    this.glassEdges.visible = this.edges.visible && glass;
    const footed = items.some((it) => it.mark && it.marked > 0.7);
    if (this.edges.visible && !this.dressed && footed !== this.footed) { this.footed = footed; this.swap([this.edges, this.glassEdges], this.edgesOf((kind) => footed || kind !== EDGE.foot)); this.dressed = false; }
    this.stickers.visible = this.stickerCount > 0;
    this.glassStickers.visible = this.stickerCount > 0 && glass;
    this.surfaces?.sync(items, this.laid);
    this.shadowsChanged();
  }

  /** The table of numbers behind a uniform, with room for so many texels. */
  private table(name: "uItems" | "uLines", texels: number): Float32Array {
    const rows = Math.max(1, Math.ceil(texels / ROW)), old = this.u[name].value as DataTexture | null;
    if (old && old.image.height >= rows) return old.image.data as unknown as Float32Array;
    old?.dispose();
    return (this.u[name].value = this.numbers(rows)).image.data as unknown as Float32Array;
  }
  /** Rows of ROW texels, four numbers in each. */
  numbers(rows: number): DataTexture {
    const made = new DataTexture(new Float32Array(ROW * rows * 4), ROW, rows, RGBAFormat, FloatType);
    made.minFilter = made.magFilter = NearestFilter;
    made.colorSpace = NoColorSpace;
    return made;
  }

  setRibbons(ribbons: Ribbons) {
    const geometry = new BufferGeometry(), n = ribbons.vertices.length / RIBBON_SIZE, at = new Float32Array(n * 3), frame = new Float32Array(n * 4), end = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const o = i * RIBBON_SIZE, v = ribbons.vertices;
      at.set([v[o], v[o + 1], v[o + 2]], 3 * i); frame.set([v[o + 3], v[o + 4], v[o + 5], v[o + 6]], 4 * i); end.set([v[o + 7], v[o + 8]], 2 * i);
    }
    geometry.setAttribute("at", new Float32BufferAttribute(at, 3));
    geometry.setAttribute("position", geometry.getAttribute("at"));
    geometry.setAttribute("frame", new Float32BufferAttribute(frame, 4));
    geometry.setAttribute("end", new Float32BufferAttribute(end, 2));
    geometry.setIndex(new Uint32BufferAttribute(ribbons.indices, 1));
    this.swap([this.lines, this.behind, this.glassLines], geometry);
  }

  moveLines(lines: LineItem[]) {
    this.lineItems = lines;
    const data = this.table("uLines", lines.length * LINE_TEXELS);
    lines.forEach((line, n) => data.set([...line.from, line.alpha, ...line.to, line.length, toLinear(line.color[0]) + 2 * Math.max(0, line.dash ?? 0), toLinear(line.color[1]), toLinear(line.color[2]), line.half], n * LINE_TEXELS * 4));
    this.u.uLines.value.needsUpdate = true;
    const any = (this.lines.geometry.index?.count ?? 0) > 0;
    this.lines.visible = this.behind.visible = any;
    this.glassLines.visible = any && lines.some((l) => l.alpha > 0.004 && l.alpha <= 0.996);
  }

  stickerCount = 0;
  /** Once somebody chose one. What it takes is all its own then, and has no color here. */
  surfaces: Surfaces | null = null;
  private laid: Sticker[] = [];
  setStickers(stickers: Sticker[]) {
    this.laid = stickers;
    this.stickerCount = stickers.length;
    this.swap([this.stickers, this.glassStickers], this.stickerSheet(stickers));
    this.stickers.visible = stickers.length > 0;
    this.glassStickers.visible = stickers.length > 0 && this.glass.visible;
    // Words on glass are drawn with their glass: at once, not with the next move, or they lie on the wrong note until then.
    this.surfaces?.sync(this.items, stickers);
  }
  stickerSheet(stickers: Sticker[]): BufferGeometry {
    const box = new Float32Array(stickers.length * 4), uv = new Float32Array(stickers.length * 4), more = new Float32Array(stickers.length * 4), kind = new Float32Array(stickers.length);
    stickers.forEach((s, i) => {
      const r = (s.angle * Math.PI) / 180;
      box.set([s.x, s.y, s.w, s.h], 4 * i); uv.set([s.uv[0], s.uv[1], s.uv[2], s.uv[3]], 4 * i); more.set([s.z, s.item, Math.cos(r), Math.sin(r)], 4 * i);
      kind[i] = s.kind === "words" ? 0 : s.kind === "fill" ? 1 : 2;
    });
    const geometry = strip(0.5);
    geometry.setAttribute("box", new InstancedBufferAttribute(box, 4));
    geometry.setAttribute("uv4", new InstancedBufferAttribute(uv, 4));
    geometry.setAttribute("more", new InstancedBufferAttribute(more, 4));
    geometry.setAttribute("kind", new InstancedBufferAttribute(kind, 1));
    geometry.instanceCount = stickers.length;
    return geometry;
  }

  /** The sheet's canvas was drawn on. */
  sheet(which: "uWordSheet" | "uFills", canvas: HTMLCanvasElement) {
    const texture = this.u[which].value = this.picture(canvas, this.u[which].value as CanvasTexture | null);
    texture.needsUpdate = true;
  }
  /** A canvas on the graphics card. `old`: what it was there as, kept unless its size has changed. */
  picture(canvas: HTMLCanvasElement, old: CanvasTexture | null = null): CanvasTexture {
    if (old?.image === canvas && old.userData.tall === canvas.height) return old;
    old?.dispose();
    const texture = new CanvasTexture(canvas);
    texture.userData.tall = canvas.height;
    texture.flipY = false;
    texture.premultiplyAlpha = true;
    texture.colorSpace = NoColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    return texture;
  }

  resize(screen: Screen, ratio: number) {
    this.screen = screen;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(screen.width, screen.height, false);
    this.u.uScreen.value.set(this.canvas.width, this.canvas.height);
    this.u.uPixel.value = 2 * ratio;
  }

  shadowsChanged() { this.region = ""; }
  /** Another size of shadow map, never a larger one than it has. */
  shadowSize(size: number) {
    const { shadow } = this.sun, to = Math.min(size, this.mapped);
    if (to === this.mapped) return;
    shadow.mapSize.set(to, to);
    shadow.map?.depthTexture?.dispose(); // (three leaves that one)
    for (const name of ["map", "mapPass"] as const) { shadow[name]?.dispose(); shadow[name] = null; }
    this.mapped = to;
    this.shadowsChanged();
  }
  private mapped = Infinity;

  /** The programs of what a frame at this state draws, made beside the page where the browser can: the first frame would wait for them all. */
  async ready(s: CameraState, reach: { min: V3; max: V3 }) {
    if (!this.pose(s, reach, 1)) return;
    // A driver that never says it is done is not waited for: the frame makes what is missing.
    await Promise.race([this.programs([...(this.times ? [this.depths()] : []), ...this.scene.children.filter((child) => child instanceof Mesh && child.visible)]), new Promise((done) => setTimeout(done, 1000))]);
    // Once the slate has risen, for the first note that is dragged over another.
    if (!this.depth && !this.closed) this.later = setTimeout(() => void this.programs([this.depths()]), 1000);
  }
  private later?: ReturnType<typeof setTimeout>;
  /** Makes the programs of these. */
  async programs(what: Object3D[]) {
    const { renderer, scene, camera } = this;
    // A browser that cannot say when a program is made is not asked: three would write a warning into the host's console for it.
    const made = renderer.extensions.has("KHR_parallel_shader_compile") ? Promise.all(what.map((each) => renderer.compileAsync(each, camera, scene))) : what.map((each) => renderer.compile(each, camera, scene));
    // Sent off now. What a page asks of its graphics card may lie there until it draws, and nothing is drawn before these are
    // made: on a quiet page the first picture came a second late.
    renderer.getContext().flush();
    await made;
  }

  /** One frame. `reach`: the box of all that is drawn; `words`: how much the words on the notes show. */
  draw(s: CameraState, reach: { min: V3; max: V3 }, words: number) { if (this.pose(s, reach, words)) this.show(); }
  private pose(s: CameraState, reach: { min: V3; max: V3 }, words: number): boolean {
    const { u, look } = this;
    if (!look) return false;
    u.uRise.value = Math.max(1e-4, s.rise);
    u.uLight.value = s.light;
    u.uShadow.value = look.shadow; u.uFloor.value = look.floorShadow;
    u.uWords.value = words;
    this.aim(s, reach);
    this.aimSun(s, reach, look);
    return true;
  }

  /** How often notes are painted over others as high as they are: 0 where none lies over another, and all is drawn at once. */
  times = 0;
  /** How far everything is, drawn before anything is, where tops share a plane. */
  private depth: Mesh | null = null;
  private depths(): Mesh {
    this.depth ??= this.mesh(this.material(SOLID_V, "void main() { gl_FragColor = vec4(0.); }", 0, { ...BACK, colorWrite: false, uLayer: -1 }), 0.5);
    this.depth.geometry = this.solid.geometry;
    return this.depth;
  }

  /**
   * Of two tops in one plane the graphics card cannot tell which is in front. So where there are some, it is told how far
   * everything is, once. Then all is painted, and the notes that lie over others are painted again over the rims and words
   * of those, one after the other as on the canvas. Nothing is moved for it: what stands before them all hides them as ever.
   *
   * What is seen through can be painted only once. So the one in front comes first, and each place keeps a number (in the
   * stencil) that says who has it: twice its time where a solid note was painted again, one more where a see-through one
   * was. Nothing that belongs under it is painted there any more. What only shades or rims a solid thing is not seen
   * through one that is clearly before it (128), as where all is drawn at once.
   */
  show() {
    const { renderer, scene, camera, times, u } = this;
    this.frames++;
    if (!times || !this.solid.visible) { renderer.render(scene, camera); return; }
    const depth = this.depths(), solid = this.solid.material as ShaderMaterial, through = this.glassDepth.material as ShaderMaterial;
    const drawn = scene.children.filter((child) => child !== depth && child instanceof Mesh && child.visible), each = [this.solid, this.border, this.edges, this.stickers] as Object3D[], late = [this.glassDepth, this.glass, this.glassLines, this.glassEdges, this.glassStickers] as Object3D[];
    const render = (which: (child: Object3D) => boolean) => { for (const child of drawn) child.visible = which(child); renderer.render(scene, camera); };
    const seen = drawn.includes(this.glass), clear = { polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 60, depthWrite: false, stencilWrite: true }, hidden = drawn.filter((child) => child !== this.solid && !late.includes(child) && ((child as Mesh).material as ShaderMaterial).transparent) as Mesh[];
    for (const mesh of hidden) Object.assign(mesh.material, { stencilWrite: seen, stencilFunc: EqualStencilFunc, stencilFuncMask: 128 });
    // (corners are rounded to a part of a pixel, so one plane is a little less one plane the more it is seen from the side)
    Object.assign(solid, { depthWrite: false, polygonOffsetUnits: -30, stencilWriteMask: 127, stencilZPass: ReplaceStencilOp });
    for (let time = 0; time <= times; time++) {
      u.uLayer.value = time;
      // Painted again it is as near as it truly is: the walls of what it covers end in its own plane, and their last row is under it.
      Object.assign(solid, { polygonOffsetFactor: time ? 0 : 0.9, stencilWrite: time > 0, stencilRef: 2 * time });
      renderer.autoClear = !time;
      depth.visible = !time;
      if (seen && !time) {
        // (the light's picture is made in the first of these, and has soft edges only if the floor is there)
        (this.floor.material as ShaderMaterial).colorWrite = false;
        render((child) => child === this.solid || child === this.floor);
        (this.floor.material as ShaderMaterial).colorWrite = true;
        u.uLayer.value = -1;
        Object.assign(through, clear, { stencilRef: 128, stencilZPass: ReplaceStencilOp });
        renderer.autoClear = depth.visible = false;
        render((child) => child === this.glassDepth);
        u.uLayer.value = 0;
        render((child) => child === this.floor || (child !== this.solid && each.includes(child)));
      } else render((child) => each.includes(child) || (child === this.floor ? !time : time === times && !late.includes(child)));
    }
    if (drawn.some((child) => late.includes(child))) {
      const only = (mesh: Mesh) => render((child) => child === mesh), mine = { stencilWrite: true, stencilFunc: GreaterEqualStencilFunc };
      if (seen) {
        u.uLayer.value = -1;
        // From here on everything is as far as it truly is. Where one is clearly before a solid note, that one's number says nothing about it.
        Object.assign(depth.material, { polygonOffset: false });
        depth.visible = true;
        render(() => false);
        Object.assign(depth.material, { polygonOffset: true });
        depth.visible = false;
        Object.assign(through, clear, { stencilZPass: ZeroStencilOp });
        only(this.glassDepth);
        // (a little further back, as solid ones are: drawn in software the walls of a covered one, which end in the plane of the
        // one over it, came through that in a row of dots)
        Object.assign(through, BACK, { depthWrite: true, stencilWrite: false });
        only(this.glassDepth);
        for (let time = times; time >= 0; time--) {
          u.uLayer.value = time;
          Object.assign(this.glass.material, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -32, stencilWrite: true, stencilFunc: GreaterStencilFunc, stencilRef: 2 * time + 1, stencilZPass: ReplaceStencilOp });
          only(this.glass);
        }
      }
      if (drawn.includes(this.glassLines)) only(this.glassLines);
      for (let time = 0; time <= times; time++) {
        u.uLayer.value = time;
        for (const mesh of [this.glassEdges, this.glassStickers]) Object.assign(mesh.material, mine, { stencilRef: 2 * time + 1 });
        render((child) => child === this.glassEdges || child === this.glassStickers);
      }
    }
    for (const child of drawn) child.visible = true;
    for (const mesh of [this.glass, this.glassEdges, this.glassStickers]) Object.assign(mesh.material, { stencilWrite: false, polygonOffset: false });
    for (const mesh of hidden) (mesh.material as ShaderMaterial).stencilWrite = false;
    through.polygonOffset = false;
    Object.assign(solid, BACK, { depthWrite: true, stencilWrite: false });
    renderer.autoClear = true;
    u.uLayer.value = -1;
  }

  /** The camera at a state, near enough and far enough for `reach`. */
  aim(s: CameraState, reach: { min: V3; max: V3 }) {
    const { u, screen } = this, { right, up, eye } = axes(s), upp = unitsPerPixel(s, screen);
    u.uUnit.value = 1 / upp;
    u.uRight.value.set(...right); u.uTop.value.set(...up);

    let radius = 1;
    for (const x of [reach.min[0], reach.max[0]]) for (const y of [reach.min[1], reach.max[1]]) for (const z of [reach.min[2], reach.max[2]]) radius = Math.max(radius, Math.hypot(x - s.x, y - s.y, z - s.z));
    radius = radius * 1.05 + 50;
    const far = eyeDistance(s), lens = far !== Infinity, camera = this.camera = lens ? this.deepCamera : this.flatCamera, wide = screen.width / screen.height;
    const back = lens ? far : radius * 1.1;
    if (lens) { const c = this.deepCamera; c.fov = (Math.atan(s.half / far) * 360) / Math.PI; c.aspect = wide; c.near = Math.max(far * 0.02, far - radius); c.far = far + radius; }
    else { const c = this.flatCamera; c.left = -s.half * wide; c.right = s.half * wide; c.top = s.half; c.bottom = -s.half; c.near = 0; c.far = radius * 2.2; }
    camera.position.set(s.x + eye[0] * back, s.y + eye[1] * back, s.z + eye[2] * back);
    camera.up.set(...up);
    camera.lookAt(s.x, s.y, s.z);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if (lens) u.uEye.value.set(camera.position.x, camera.position.y, camera.position.z, 1); else u.uEye.value.set(...eye, 0);
    this.surfaces?.turn(eye);
  }

  /** The shadow is drawn for what is in sight, again only when that has moved on or a part has changed. */
  private aimSun(s: CameraState, reach: { min: V3; max: V3 }, look: Look) {
    // As layers part, hard shadows on each other's words would hide more than they show.
    const share = this.shadows ? Math.max(0, 1 - 2.2 * s.spread) * s.light : 0, floor = this.floor;
    this.sun.shadow.intensity = Math.max(0, 1 - 2.2 * s.spread);
    // Not switched off when there is no light: without a shadow every lit thing has other programs, to be made in the middle of a move.
    this.sun.castShadow = this.shadows && this.solid.visible;
    floor.visible = this.sun.castShadow && share > 0.001;
    if (!floor.visible) return;
    // (from the side the picture reaches further over the floor than it is wide, and what is high stands far from what is behind it)
    const tilt = (s.tilt * Math.PI) / 180, high = Math.max(Math.abs(reach.max[2] * s.rise - s.z), Math.abs(reach.min[2] * s.rise - s.z)), deep = (s.half + high * Math.sin(tilt)) / Math.max(0.05, Math.cos(tilt));
    const seen = Math.max(s.half * Math.max(1, this.screen.width / this.screen.height) * 1.5, deep * 1.05), whole = Math.max(reach.max[0] - reach.min[0], reach.max[1] - reach.min[1]) / 2 + (reach.max[2] - reach.min[2]) + 40;
    const size = Math.min(whole * 1.45, 1.3 ** Math.ceil(Math.log(seen) / Math.log(1.3)));
    const all = size >= whole * 1.4, middle = (i: 0 | 1) => (reach.min[i] + reach.max[i]) / 2, snap = size / 4;
    const x = all ? middle(0) : Math.round(s.x / snap) * snap, y = all ? middle(1) : Math.round(s.y / snap) * snap, tall = Math.max(1, reach.max[2] * s.rise), low = reach.min[2] * s.rise;
    const region = [size, x, y, tall, low, s.rise].map((n) => n.toFixed(3)).join();
    if (region === this.region) return;
    this.region = region;
    this.shine(u3(look.key), x, y, size, tall, low);
    this.floor.position.set(x, y, low - 0.05);
    this.floor.scale.set(size * 3, size * 3, 1);
  }

  /** The light from `key` on the square about x, y that reaches `size` to each side, between two heights. */
  shine(key: V3, x: number, y: number, size: number, tall: number, low: number) {
    const camera = this.sun.shadow.camera, slope = Math.hypot(key[0], key[1]), deep = size * slope * 1.05 + (tall - low) + 10;
    this.sun.target.position.set(x, y, 0);
    this.sun.position.set(x + key[0] * deep * 1.02, y + key[1] * deep * 1.02, key[2] * deep * 1.02);
    this.sun.target.updateMatrixWorld();
    this.sun.updateMatrixWorld();
    Object.assign(camera, { left: -size, right: size, top: size, bottom: -size, near: 0, far: deep * 2.04 });
    camera.updateProjectionMatrix();
    const texel = (2 * size) / this.sun.shadow.mapSize.x;
    this.sun.shadow.radius = Math.min(9, Math.max(1.2, 7 / texel));
    this.sun.shadow.normalBias = texel * 1.2;
    this.sun.shadow.bias = -0.0004;
    this.renderer.shadowMap.needsUpdate = true;
  }

  private closed = false;
  dispose() {
    // (it may be closed while its programs are made: nothing is begun after that)
    this.closed = true;
    clearTimeout(this.later);
    this.letGo(this.surfaces);
    this.sun.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
  private gone = new WeakSet<object>();
  /** All that is on the graphics card, each once: meshes share their geometry, and one of glass has a list of materials. */
  letGo(surfaces: Surfaces | null) {
    const all = new Set<{ dispose(): void } | null | undefined>([...["uItems", "uLines", "uFills", "uWordSheet"].map((name) => this.u[name].value), this.sun.shadow.map?.depthTexture]);
    for (const child of this.scene.children) if (child instanceof Mesh) for (const one of [child.geometry, child.customDepthMaterial, child.material].flat()) all.add(one);
    if (surfaces) for (const one of [surfaces.table.value, ...surfaces.own.flatMap(([, , was, now]) => [was, now]), ...[...surfaces.under.values()].flat()]) all.add(one);
    for (const one of all) if (one && !this.gone.has(one)) { this.gone.add(one); one.dispose(); }
  }
}

const u3 = (v: V3): V3 => { const d = Math.hypot(...v); return [v[0] / d, v[1] / d, v[2] / d]; };

/** A square for each instance: x 0 to 1 and y -1 to 1, or about its middle when `half` is given. */
function strip(half?: number): InstancedBufferGeometry {
  const geometry = new InstancedBufferGeometry(), x = half === undefined ? [0, 1] : [-half, half], y = half ?? 1;
  geometry.setAttribute("position", new Float32BufferAttribute([x[0], -y, 0, x[1], -y, 0, x[1], y, 0, x[0], y, 0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  return geometry;
}

/**
 * A square for each of many things, each with numbers of its own. `spread`: every corner has them, in place of one square
 * drawn many times: drawing in software makes a draw of its own of each of those, and takes ten times as long.
 */
function strips(numbers: Record<string, [values: ArrayLike<number>, size: number]>, spread: boolean): BufferGeometry {
  const one = strip(), [[values, size]] = Object.values(numbers), many = values.length / size;
  if (!spread) {
    for (const [name, [values, size]] of Object.entries(numbers)) one.setAttribute(name, new InstancedBufferAttribute(new Float32Array(values), size));
    one.instanceCount = many;
    return one;
  }
  const geometry = new BufferGeometry(), corner = one.getAttribute("position"), index = one.getIndex()!, spreadOut = (size: number, value: (n: number, k: number, axis: number) => number) => {
    const out = new Float32Array(many * 4 * size);
    for (let n = 0, o = 0; n < many; n++) for (let k = 0; k < 4; k++) for (let axis = 0; axis < size; axis++) out[o++] = value(n, k, axis);
    return new Float32BufferAttribute(out, size);
  };
  geometry.setAttribute("position", spreadOut(3, (_, k, axis) => corner.array[3 * k + axis]));
  for (const [name, [values, size]] of Object.entries(numbers)) geometry.setAttribute(name, spreadOut(size, (n, _, axis) => values[n * size + axis]));
  geometry.setIndex(new Uint32BufferAttribute(Uint32Array.from({ length: many * 6 }, (_, i) => 4 * Math.floor(i / 6) + index.array[i % 6]), 1));
  return geometry;
}
