/**
 * What is drawn: one merged mesh of every part, its edges, borders, words, lines and shadows, each in one draw call in
 * every browser. Where a part is, its color and how it is marked are numbers in a small texture, so a move, a selection
 * or layers coming apart sends a few numbers and no triangles. Nothing here decides anything; index.ts does.
 */
import { BufferGeometry, CanvasTexture, DataTexture, DirectionalLight, Mesh, OrthographicCamera, PerspectiveCamera, Scene, ShaderMaterial, WebGLRenderer, type IUniform, type Object3D } from "three";
import { type CameraState, type Screen, type V3 } from "./camera";
import { type Look } from "./look";
import { type Ribbons } from "./ribbons";
import { type Shape } from "./shape";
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
    border: {
        color: ArrayLike<number>;
        opacity: number;
        inside: number;
        outside: number;
    } | null;
    /** The fill on its top: where on the sheet, and the note's box about its middle (from the part's origin, y up). `bare`: it has lines of its own along the edge, so no light is drawn over them there. */
    fill: {
        uv: number[];
        x: number;
        y: number;
        w: number;
        h: number;
        angle: number;
        bare?: boolean;
    } | null;
    /** How little of the dark round its foot there is: 0 where it stands on something, 1 in the air. */
    afloat?: number;
    /** Before how many others whose tops lie in one plane with its own it is (content.ts, fronts); whether it lies over one of them itself, and under one. */
    front?: number;
    over?: boolean;
    under?: boolean;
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
export interface Sticker {
    item: number;
    x: number;
    y: number;
    z: number;
    w: number;
    h: number;
    angle: number;
    uv: ArrayLike<number>;
    kind: "words" | "fill" | "stands";
}
export interface LineItem {
    from: V3;
    to: V3;
    color: ArrayLike<number>;
    alpha: number;
    half: number;
    length: number; /** 1: dashes, 2: dots. */
    dash?: number;
}
/** Texels to a row of a table of numbers. */
export declare const ROW = 1024;
/** What a presentation answers in its own way (stage/glsl.ts): where a thing is and how high, its color and fill, where its hem lies, the ends of a line, the light on it. */
export interface Answers {
    vertex: string;
    fragment: string;
}
export declare const EVERYDAY: Answers;
export declare const SHADOW_V = "\n#include <shadowmap_pars_vertex>\nvoid shadowAt(vec3 p, vec3 n) {\n#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0\n  vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(p + n * directionalLightShadows[0].shadowNormalBias, 1.);\n#endif\n}";
export declare const SHADOW_F = "\n#include <common>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n";
export declare const SOLID_V: string;
export declare const SOLID_F = "\nprecision highp float;\nuniform float uLight, uFoot, uPocket, uShadow; uniform vec2 uWall; uniform vec3 uKey, uShade; uniform sampler2D uFills;\nvarying vec3 vN; varying float vUp; varying vec4 vColor; varying vec3 vMark; varying vec2 vAt; flat varying vec4 vUv;\n\n#include <common>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n\nvoid main() {\n  vec3 n = normalize(vN), base = vColor.rgb;\n  float up = smoothstep(.6, .98, n.z), top = up * step(.99, vUp);\n  if (vUv.z > 0. && top > .5) { vec4 c = texture2D(uFills, vUv.xy + clamp(vAt, 0., 1.) * vUv.zw); base = mix(base, sRGBTransferEOTF(vec4(c.rgb / max(c.a, .004), 1.)).rgb, min(1., c.a / max(vColor.a, .004))); }\n  float side = dot(n.xy, normalize(uKey.xy)) * .5 + .5;\n  float wall = mix(uWall.x, uWall.y, side * side * (3. - 2. * side)) * (vUp < 0. ? -vUp : mix(uFoot, 1., vUp));\n  float lit = mix(wall, mix(uPocket, 1., step(.99, vUp)), up);\n  // Shade is never gray: it leans to the color of the sky.\n  vec3 color = base * mix(vec3(1.), lit * mix(vec3(.88, .96, 1.14), vec3(1.), lit), uLight);\n  float dim = (1. - getShadowMask()) * uShadow * uLight * mix(.35, 1., up);\n  color = mix(color, color * uShade, dim);\n  color = mix(color, vec3(1.), vMark.x * .1);\n  LIT(color);\n  gl_FragColor = vec4(color, 1.);\n  #include <colorspace_fragment>\n  gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a;\n}";
export declare const FLOOR_V: string;
export declare const FLOOR_F = "\nuniform float uLight, uFloor; uniform vec3 uShade;\n\n#include <common>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n\nvoid main() { float a = (1. - getShadowMask()) * uFloor * uLight; gl_FragColor = vec4(uShade * .5 * a, a); }";
export declare const HEM_V = "\nattribute vec4 hem; attribute vec2 away; attribute float item; uniform float uUnit; varying vec2 vDark;\nvoid main() {\n  vec4 color = inkAt(item);\n  if (color.a < .004 || uPass > .5) { gl_Position = NOWHERE; return; }\n  // It begins a little under the part: solids are drawn a bit further back than they are, so the last of a wall is not in front of what it stands on.\n  // Not where it floats above that: there the dark goes on under it (stage/glsl.ts).\n  vec4 at = hemAt(item, hem.xyz); at.xy -= away * 1.5 / uUnit * step(onItem(placeAt(item), hem.xyz).z - at.z, .3); vDark = vec2(hem.w, color.a * at.w * (1. - itemAt(item, 4).z));\n  gl_Position = projectionMatrix * viewMatrix * vec4(at.xy, at.z + .04, 1.);\n}";
export declare const EDGE_V: string;
export declare const BORDER_V: string;
export declare const LINE_V = "\nuniform sampler2D uLines; uniform float uUnit; attribute vec3 at; attribute vec4 frame; attribute vec2 end; varying vec4 vColor; varying float vAcross; varying vec3 vGap;\nvec4 lineAt(int k) { int i = int(end.y + .5) * 3 + k; return texelFetch(uLines, ivec2(i % 1024, i / 1024), 0); }\nvoid main() {\n  vec4 from = lineAt(0), to = lineAt(1), color = lineAt(2);\n  // How it is dashed comes with its red.\n  float dash = floor(color.r * .5); color.r -= dash * 2.;\n  // The share of the way along, then how many dashes with their gaps the line is long, and how much of one is dash.\n  vGap = dash > 1.5 ? vec3(at.z, to.w / color.w / 5., .4) : vec3(at.z, dash * to.w / color.w / 14., .57);\n  endsOf(end.y, from, to);\n  if (!passes(from.w)) { gl_Position = NOWHERE; return; }\n  vec3 move = to.xyz - from.xyz, p = vec3(at.xy, 0.) + mix(from.xyz, to.xyz, at.z);\n  vec3 way = normalize(vec3(frame.xy, 0.) + move / to.w * (end.x < 0. ? -1. : 1.)), eye = toEye(p);\n  vec3 side = cross(eye, way); float size = length(side); side = size > .05 ? side / size : vec3(-frame.y, frame.x, 0.);\n  p += way * frame.z + side * frame.w;\n  // Pulled towards the eye, so that no half of the strip is under the plate it lies on.\n  // A steep one goes through the plate, and is not.\n  p += eye * uLight * (.3 + (color.w + 2. / uUnit) * min(6., length(eye.xy) / max(eye.z, .15))) * (1. - smoothstep(.06, .3, abs(way.z)));\n  vColor = vec4(color.rgb, from.w); vAcross = end.x == 0. ? sign(frame.w) : 0.;\n  LINE_LIT(end.y, at.z, p);\n  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);\n}";
export declare const STICKER_V = "\nuniform float uWords; uniform vec3 uRight, uTop; attribute vec4 box, uv4; attribute vec4 more; // more: z, item, cos, sin\nattribute float kind; varying vec2 vUv; varying float vFade; flat varying float vKind;\nvoid main() {\n  vec4 color = inkAt(more.y); float fade = kind == 0. ? uWords : 1.;\n  if (!passes(color.a) || !inTurn(more.y) || fade < .01) { gl_Position = NOWHERE; return; }\n  vec2 c = position.xy * box.zw; vec3 p;\n  if (kind > 1.5) p = onItem(placeAt(more.y), vec3(box.xy, more.x)) + uRight * c.x + uTop * c.y;\n  // In front of its own line, however steep.\n  if (kind > 1.5) p += toEye(p) * uLight * (box.z + 2.);\n  else p = onItem(placeAt(more.y), vec3(box.xy + vec2(c.x * more.z + c.y * more.w, -c.x * more.w + c.y * more.z), more.x)) + vec3(0., 0., .05);\n  vUv = uv4.xy + vec2(position.x + .5, .5 - position.y) * uv4.zw; vFade = fade * color.a; vKind = kind;\n  LIT_V(more.y, p);\n  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);\n}";
export declare const STICKER_F = "uniform sampler2D uWordSheet, uFills; varying vec2 vUv; varying float vFade; flat varying float vKind;\nvoid main() { vec4 c = vKind == 1. ? texture2D(uFills, vUv) : texture2D(uWordSheet, vUv, -.5); if (c.a < .004) discard; LIT_WORDS(c); gl_FragColor = c * vFade; }";
type Uniforms = Record<string, IUniform>;
/** shadows: the size of the shadow map; 0, none. */
export interface SceneOptions {
    shadows: number;
}
/** Throws when the browser gives no WebGL2. */
export declare class SolidScene {
    readonly canvas: HTMLCanvasElement;
    readonly renderer: WebGLRenderer;
    readonly scene: Scene<import("three").Object3DEventMap>;
    private readonly flatCamera;
    camera: OrthographicCamera | PerspectiveCamera;
    private readonly deepCamera;
    readonly sun: DirectionalLight;
    readonly u: Uniforms;
    readonly solid: Mesh;
    readonly glassDepth: Mesh;
    readonly glass: Mesh;
    readonly hem: Mesh;
    readonly floor: Mesh;
    readonly edges: Mesh;
    readonly glassEdges: Mesh;
    readonly border: Mesh;
    readonly lines: Mesh;
    readonly behind: Mesh;
    readonly glassLines: Mesh;
    readonly stickers: Mesh;
    readonly glassStickers: Mesh;
    /** Whether the pictures are drawn without a graphics card. */
    readonly software: boolean;
    private items;
    private lineItems;
    private look;
    private region;
    private readonly shadows;
    private screen;
    /** Whether edges are drawn (they are left out of a very large slate). */
    drawEdges: boolean;
    /** Counted for tests and measuring. */
    frames: number;
    constructor(options: SceneOptions);
    mesh: (material: ShaderMaterial, order: number, geometry?: BufferGeometry) => Mesh<BufferGeometry<import("three").NormalBufferAttributes, import("three").BufferGeometryEventMap>, ShaderMaterial, import("three").Object3DEventMap>;
    material(vertex: string, fragment: string, pass: number, { uBehind, uLayer, ...options }: Record<string, any>): ShaderMaterial;
    setLook(look: Look): void;
    /** The items and their shapes. Only when a shape came, went or changed. */
    setItems(items: Item[]): void;
    /** Whether the edges have the parts' feet among them: only a chosen part shows its own. */
    private footed;
    /** The edges drawn are those of bodies (solid-bodies.ts), until the parts are set again. */
    private dressed;
    private edgesOf;
    /** Lines from a to b; out: the way each faces, its kind and its item. */
    strips(a: ArrayLike<number>, b: ArrayLike<number>, out: ArrayLike<number>): BufferGeometry<import("three").NormalBufferAttributes, import("three").BufferGeometryEventMap>;
    swap(meshes: Mesh[], geometry: BufferGeometry): void;
    /** The same items in the same order, their numbers changed. */
    moveItems(items?: Item[]): void;
    /** The table of numbers behind a uniform, with room for so many texels. */
    private table;
    /** Rows of ROW texels, four numbers in each. */
    numbers(rows: number): DataTexture;
    setRibbons(ribbons: Ribbons): void;
    moveLines(lines: LineItem[]): void;
    stickerCount: number;
    /** Once somebody chose one. What it takes is all its own then, and has no color here. */
    surfaces: Surfaces | null;
    private laid;
    setStickers(stickers: Sticker[]): void;
    stickerSheet(stickers: Sticker[]): BufferGeometry;
    /** The sheet's canvas was drawn on. */
    sheet(which: "uWordSheet" | "uFills", canvas: HTMLCanvasElement): void;
    /** A canvas on the graphics card. `old`: what it was there as, kept unless its size has changed. */
    picture(canvas: HTMLCanvasElement, old?: CanvasTexture | null): CanvasTexture;
    resize(screen: Screen, ratio: number): void;
    shadowsChanged(): void;
    /** Another size of shadow map, never a larger one than it has. */
    shadowSize(size: number): void;
    private mapped;
    /** The programs of what a frame at this state draws, made beside the page where the browser can: the first frame would wait for them all. */
    ready(s: CameraState, reach: {
        min: V3;
        max: V3;
    }): Promise<void>;
    private later?;
    /** Makes the programs of these. */
    programs(what: Object3D[]): Promise<void>;
    /** One frame. `reach`: the box of all that is drawn; `words`: how much the words on the notes show. */
    draw(s: CameraState, reach: {
        min: V3;
        max: V3;
    }, words: number): void;
    private pose;
    /** How often notes are painted over others as high as they are: 0 where none lies over another, and all is drawn at once. */
    times: number;
    /** How far everything is, drawn before anything is, where tops share a plane. */
    private depth;
    private depths;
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
    show(): void;
    /** The camera at a state, near enough and far enough for `reach`. */
    aim(s: CameraState, reach: {
        min: V3;
        max: V3;
    }): void;
    /** The shadow is drawn for what is in sight, again only when that has moved on or a part has changed. */
    private aimSun;
    /** The light from `key` on the square about x, y that reaches `size` to each side, between two heights. */
    shine(key: V3, x: number, y: number, size: number, tall: number, low: number): void;
    private closed;
    dispose(): void;
    private gone;
    /** All that is on the graphics card, each once: meshes share their geometry, and one of glass has a list of materials. */
    letGo(surfaces: Surfaces | null): void;
}
export {};
