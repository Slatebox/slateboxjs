/**
 * What notes are made of in the working view: glossy, glass, metal or a lamp (`solidForm`). A file of its own, fetched by
 * the first slate where somebody chose one (view.ts): until then, and where nobody does, the view draws with the programs
 * and the numbers it always had. Nothing here changes a shape, a place, or what the pointer finds.
 *
 * Solid things keep their mesh and get other programs. Glass is taken out of all of the view's own drawing and drawn here,
 * a note at a time from the back to the front: what stands behind it is there already, other glass and its words with it.
 * So is every other note one sees through while there is any, or one of the two would be missing behind the other.
 */
import type { IUniform, Mesh, ShaderMaterial } from "three";
import type { V3 } from "./camera";
import type { Item, SolidScene, Sticker, Surfaces } from "./scene";
export declare const MADE: {
    readonly plain: 1;
    readonly glossy: 2;
    readonly glass: 3;
    readonly metal: 4;
    readonly glow: 5;
};
export declare class Made implements Surfaces {
    private readonly scene;
    /** The table (surfaces/glsl.ts). */
    readonly table: IUniform;
    /** The view's own programs, and those that know a surface. */
    readonly own: Array<[mesh: Mesh, key: "material" | "customDepthMaterial", was: ShaderMaterial, now: ShaderMaterial]>;
    /** Glass: its bodies and its words in one, note by note. The dark round the foot of what is seen through and is no glass, which its own body hides behind it. And the light round lamps. */
    readonly panes: Mesh;
    readonly feet: Mesh;
    readonly halo: Mesh;
    /** The borders and the edges, for each time tops that share a plane are painted (SolidScene.show); the first: all at once. */
    private readonly drawn;
    /** The programs of glass: for its words, its depth and its body; at -1. Of a note with another over it, as high as it is: not drawn where that one is. By how many are under it. */
    readonly under: Map<number, ShaderMaterial[]>;
    private on;
    private taken;
    private built;
    private laid;
    /** The notes of glass: which, where their corners in the geometry are, and those each stands on or before. */
    private each;
    /** All pictures under glass, all glass, all words on it: where each is among the corners. */
    private runs;
    private eye;
    constructor(scene: SolidScene);
    /** The programs for all of it, made beside the page: what is on the slate is drawn as it was until they are there. */
    ready(): Promise<this>;
    /** The three programs of glass, for notes that lie before `front` others in their own plane; -1: nothing is asked. */
    private pens;
    /** Borders and edges of what is painted at a time, not over what is painted after it in the same plane; -1: of all. */
    private edging;
    takes(items: Item[]): (it: Item) => boolean;
    /** After the view's own numbers were written (SolidScene.moveItems). */
    sync(items: Item[], stickers: Sticker[]): void;
    private fill;
    /** The corners of all glass and of its words, and the light round lamps: again only when a shape or a word has changed. */
    private build;
    /** Where glass stands now: which of it is over which, seen from above. */
    private stand;
    /** From here on it is looked at from there. */
    turn(eye: V3): void;
    /** What is furthest from the eye first, and what lies under another before that one. */
    private order;
}
export declare const surfaces: (scene: SolidScene) => Promise<Surfaces>;
