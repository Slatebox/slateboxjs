/**
 * The types every part of slateboxjs/solid is built against (the 3D plan's seam). Types only: no code, no imports at
 * run time.
 *
 * FRAME. Slate units, right-handed, Z up. X = slate x, Y = MINUS slate y, Z = height over the floor. The only place y
 * is turned round is profile.ts, and the only place a length is multiplied by mmPerUnit is a writer (and the numbers a
 * check returns). So everything in a SolidModel, a SolidMesh and a ViewPart is in slate units.
 *
 * WHAT A MODEL PROMISES (resolveSolids; the fixtures in tests/fixtures/solid hold it to this)
 * - `solids` stand in the order of the notes that name them, first note first. The answer is otherwise the same with
 *   the notes in any order, except where paint order is part of the drawing (artwork).
 * - A part made of several notes takes its id, name and color from its largest note (by outline area; a tie goes to the
 *   id that sorts first). `noteIds` lists every note that makes it, sorted. A hole's id is never in it: holes are in `cuts`.
 * - A part from artwork has one Solid per filled path that is still seen, in paint order: ids `<noteId>#1`, `<noteId>#2`…
 *   (the number counts the filled paths, so it does not shift when one is hidden), `noteIds: [noteId]`.
 * - A region's loops never cross themselves or each other, and consecutive segments share an end point exactly.
 * - A through hole that lies wholly inside is in regions[].holes. A blind one is a Pocket. One that crosses an edge or
 *   another hole is worked out by boolean2d and lands in the same two places. Only when boolean2d cannot give an exact
 *   answer (an oval or a Bezier curve takes part) is it left as a CrossCut; grouped notes that cannot be joined exactly
 *   are likewise left as overlapping regions of one Solid.
 * - A note whose own outline crosses itself is not a solid: it is in `flats` ('outline_crosses') and in `issues`.
 */
import type { SlateOperation, SlateOperationPlan } from "../operations/contract";
import type { StoredNode, StoredSlate } from "../operations/stored";
import type { SurfaceKind } from "./body";
export type { SlateOperation, SlateOperationPlan, StoredNode, StoredSlate };
/** A point in the frame above. */
export type P = [number, number];
/**
 * One piece of an outline, from a to b.
 * L: a straight line.
 * A: part of a circle about c, radius r; ccw as seen from above (Y up). a and b differ: a whole circle is two or more.
 * E: part of an oval about c: the point at angle t is c + R(phi) (rx cos t, ry sin t), phi in radians counter-clockwise
 *    from X, t running from t0 (a) to t1 (b); t1 > t0 is counter-clockwise.
 * C: a cubic Bezier curve.
 */
export type Seg = {
    k: "L";
    a: P;
    b: P;
} | {
    k: "A";
    a: P;
    b: P;
    c: P;
    r: number;
    ccw: boolean;
} | {
    k: "E";
    a: P;
    b: P;
    c: P;
    rx: number;
    ry: number;
    phi: number;
    t0: number;
    t1: number;
} | {
    k: "C";
    a: P;
    c1: P;
    c2: P;
    b: P;
};
export type Loop = Seg[];
/** outer counter-clockwise, holes clockwise. */
export interface Region {
    outer: Loop;
    holes: Loop[];
}
/**
 * A hole that does not go through: from the solid's top down by depth. `region` is what it takes from the plate and from
 * no other hole: a through hole or a deeper pocket inside it is one of its holes (a loop the same as that hole's own).
 */
export interface Pocket {
    noteId: string;
    region: Region;
    depth: number;
    /** The whole hole, with what runs past the edge and any hole joined to it: a mesh is cut with this. Absent: `region` is all of it. */
    whole?: Region[];
}
/** A hole that crosses an edge or another hole and is not resolved exactly. z0 and z1 are heights over the floor. */
export interface CrossCut {
    noteId: string;
    region: Region;
    z0: number;
    z1: number;
}
/** sRGB red, green and blue and the opacity, each 0 to 1 (GLB turns the first three into linear light itself). */
export type Rgba = [number, number, number, number];
/** Which values nobody has set. A part of several notes is automatic only where all of them are. */
export interface AutoFlags {
    kind: boolean;
    base: boolean;
    thickness: boolean;
}
/** What a note stands as in place of its outline pulled up (standing.ts). */
export interface SolidBody {
    kind: "cylinder" | "box";
    /** Somebody chose it; else its drawing shows it. */
    chosen: boolean;
    /** The note's outline, as drawn. */
    outline: Region[];
    /** How thick that would be without the body. */
    flat: number;
    /** Of one that nobody chose: the `solidForm` that would. */
    form?: string;
    /** Of one that somebody chose: the `solidForm` that makes it its flat outline. */
    lays?: string;
    /** Where its drawing shows this very body: how it is drawn (Picture in pictured.ts). */
    share?: number;
    /** What its outline holds. */
    area: number;
    /** Where the body stands: the regions before any hole. */
    foot: Region[];
}
export interface Solid {
    id: string;
    noteIds: string[];
    groupId?: string;
    /** The note's words on one line, at most 80 characters; a note without words is `Part <id>`. Not escaped (escape.ts). */
    name: string;
    color: Rgba;
    /** What it is made of, where that is not plain: its largest note says so, as it does the color. Never its shape. */
    surface?: SurfaceKind;
    regions: Region[];
    pockets: Pocket[];
    crossCuts: CrossCut[];
    base: number;
    thickness: number;
    /** It stands as a body: `regions` is that body's foot, not the note's outline. */
    body?: SolidBody;
    /** Its drawing shows a body, and it keeps its outline: the slate has a real size, a hole or a note on it goes past the foot it would have, or it lies as an icon on its own group's note. */
    keeps?: {
        kind: "cylinder" | "box";
        why: "size" | "hole" | "card"; /** The `solidForm` that makes it stand. */
        form: string;
    };
    /** Its notes could not be joined exactly, so `regions` may overlap or lie a hair apart. */
    unjoined?: boolean;
    auto: AutoFlags;
    /** The id of the Solid it stands on; absent on the floor and when its base is set. */
    restsOn?: string;
    /** Only with a set base: the id of the Solid it would stand on without it, so it stays in that one's layer. */
    over?: string;
    /**
     * How far its outline may be from what was drawn, in slate units: 0 for built-in shapes. A custom outline is kept to
     * 1 decimal of its own path, so half of that (0.05) times the larger scale the path is drawn at. The largest of the
     * outlines that make the part, its holes included.
     */
    outlineError: number;
}
/** A hole note and what it cuts, for picking it, showing its depth and naming it in an issue. Its own whole outline. */
export interface Cut {
    noteId: string;
    /** Its words on one line, as a Solid's name; absent without any. */
    name?: string;
    regions: Region[];
    /** null: all the way through. */
    depth: number | null;
    /** The ids of the solids it cuts; empty when it cuts nothing. */
    solidIds: string[];
}
export type Unit = "mm" | "cm" | "m" | "in" | "ft";
/** options.space3d of a stored slate. */
export interface Space3d {
    v: 1;
    /** 0.0001 to 100000. Absent: no real size yet. */
    mmPerUnit?: number;
    /** How sizes are shown and typed. Never changes a file. Absent: mm. */
    unit?: Unit;
    /** 0.01 to 5000 slate units, for notes that have none of their own. */
    thickness?: number;
}
export type SolidKind = "add" | "cut" | "flat";
/** The plan key `solid` of a note, and what a read of a note returns. null in a plan: back to automatic. */
export interface SolidFields {
    kind?: SolidKind | null;
    thickness?: number | null;
    depth?: number | null;
    base?: number | null;
    /**
     * Its body, what that is made of and whether it gets up: at most one word of each (slab dome ball gem drum cylinder box puff
     * paper panel relief; matte glossy glass metal glow; stands lies). slab (its flat outline), cylinder and box are so in 3D,
     * in files and in a talk. All other shapes are for a talk only, drum too: files and 3D keep the outline under it. What it
     * is made of is seen in 3D, in a talk, and in GLB and USDZ; it changes no shape and no other file.
     */
    form?: string | null;
}
/** Why a note is drawn flat and is in no file. */
export type FlatReason = 
/** A person set it. */
"set" | "comment" | "hidden"
/** exportable: false. */
 | "not_exportable"
/** No fill, a see-through fill or opacity 0. */
 | "no_fill" | "ink"
/** A smart component's board. `noteId` is then the board's id: 'main', 'b2', … */
 | "board" | "picture"
/** Artwork with nothing in it that can be lifted. */
 | "artwork"
/** Its outline crosses itself (issue outline_crosses). */
 | "outline_crosses"
/** Its outline is past the input limits, or past them for the whole slate (issue too_complex). */
 | "too_complex"
/** No outline that holds any area. */
 | "no_outline";
export interface Flat {
    noteId: string;
    reason: FlatReason;
    /** The height it is drawn at: the top of what holds it, or 0; its base when one is set. */
    z: number;
    /** Its words on one line, as a Solid's name; absent without any. */
    name?: string;
    /** The id of the Solid it lies on. */
    restsOn?: string;
    /** A board's place on the slate, which no note says. Absent: the view draws a plate of a usual size at its origin. */
    box?: ViewBox;
}
/** A line between notes. */
export interface SolidLine {
    id: string;
    /** The notes it joins, from and to; absent for one that ends at a bare point. */
    ends?: [from: string, to: string];
    /** Its words. */
    label?: string;
    /** Open: the last point is not the first. As the canvas draws it (slateLineLayout), Y up. */
    path: Loop;
    width: number;
    /** The larger of the bases of the two notes it joins. */
    z: number;
    /** Heights at the first and last point; the line rises evenly along its length between them. Absent: z at both ends. */
    zEnds?: [number, number];
    color: number[];
    /** Each arrowhead as a filled polygon. */
    heads: P[][];
}
export interface Bounds3 {
    min: [number, number, number];
    max: [number, number, number];
}
export interface SolidModel {
    v: 1;
    space: {
        mmPerUnit: number | null;
        unit: Unit;
        thickness: number | null;
    };
    solids: Solid[];
    cuts: Cut[];
    flats: Flat[];
    lines: SolidLine[];
    /** What is wrong with the drawing itself. What a purpose or a file format adds comes from checkSolids. */
    issues: Issue[];
    /** Of the solids alone; all zeros when there is none. */
    bounds: Bounds3;
}
/** No file is made. */
export type StopCode = "scale_needed" | "outline_crosses" | "solids_overlap" | "curve_cut_not_exact"
/** Notes of one part whose edges are a hair apart: neither joined nor clear. A warning for a mesh. */
 | "edges_nearly_meet" | "depth_too_deep" | "nothing_solid" | "too_complex" | "too_large";
/** The file is still made. */
export type WarnCode = 
/** The 40-unit rule chose a thickness: neither the note nor space3d sets one. */
"thickness_automatic" | "words_left_out" | "picture_left_out" | "board_left_out" | "lines_left_out"
/** DXF for a cutting service, and SVG: holes that do not go through are not in the file. */
 | "pockets_left_out" | "outline_rounded" | "outline_closed" | "curve_approximated" | "several_bodies"
/** Somebody chose a cylinder or a box, and the file holds that in place of the note's flat outline. */
 | "shape_chosen" | "small_feature" | "thin_part" | "hole_cuts_nothing"
/** A hole that leaves a solid it is over uncut. */
 | "hole_stops_short"
/** The file has no colors, or nothing of what a note is made of. */
 | "colors_may_drop" | "includes_waiting";
export type IssueCode = StopCode | WarnCode;
export interface Issue {
    code: IssueCode;
    level: "stop" | "warn";
    noteIds: string[];
    /** One plain sentence that names the notes and the remedy. */
    message: string;
    mm?: number;
    fix?: {
        label: string;
        operations: SlateOperation[];
    };
}
/**
 * Thrown by writeSolids when no file may be made. It is thrown across a worker and an HTTP answer too, so read it by
 * `name`, not by instanceof (index.ts exports the class and isSolidRefusal).
 */
export interface SolidRefusal extends Error {
    name: "SolidRefusal";
    issues: Issue[];
}
export type SolidFormat = "step" | "dxf" | "svg" | "3mf" | "stl" | "glb" | "obj" | "usdz";
export type SolidPurpose = "cut" | "cad" | "print" | "game" | "any";
/** In `unit`, or, with no real size, not given at all. */
export interface RealSize {
    x: number;
    y: number;
    z: number;
    unit: Unit;
}
export interface ResolveOptions {
    /** Only these notes: a hole that is named cuts only solids that are named. What a note rests on is still worked out from the whole slate, then the lowest part is set on the floor. */
    ids?: string[];
    /** For this call only. */
    space?: Partial<Space3d>;
    /** With the lines that end at a bare point, for a view: they have no `ends`. No file has them. */
    free?: boolean;
}
export interface CheckOptions {
    for: SolidPurpose;
    format?: SolidFormat;
    /** The DXF meant, as in WriteOptions: a workshop's holds the pockets too. */
    purpose?: WriteOptions["purpose"];
}
/** Lengths in the slate's unit and volume in its cube (mm and mm³ with none set). With no real size: slate units. */
export interface CheckedPart {
    id: string;
    name: string;
    /** Of what is left of it: a hole over its whole end or a pocket over its whole top makes it smaller than its outline. */
    size: {
        x: number;
        y: number;
        z: number;
    };
    base: number;
    thickness: number;
    volume: number;
    auto: AutoFlags;
    /** outline: the note's outline pulled up. */
    shape: "outline" | "cylinder" | "box";
    /** Its drawing shows a body, but it keeps its outline: why, and what makes it stand. */
    stands?: {
        shape: "cylinder" | "box";
        message: string;
        operations: SlateOperation[];
    };
}
/** A format no file can be made in as the slate is, and the first reason why. */
export interface FileStop {
    format: SolidFormat;
    code: StopCode;
    noteIds: string[];
    /** For people: which note and what to do. */
    message: string;
}
export interface CheckResult {
    /** No issue is a stop. */
    ok: boolean;
    size: RealSize | null;
    parts: CheckedPart[];
    /** How many separate pieces the solids make once those that touch or overlap are taken together. */
    bodies: number;
    issues: Issue[];
    /** Whatever the check was for: every format that would be refused, in the order formats are offered, so a page says so before the download. */
    cannot: FileStop[];
}
export interface MeshOptions {
    /** How far a flat facet may be from a curve, at real size. Default 0.02; with no real size, 0.1 slate unit. */
    toleranceMm?: number;
    /** Needed only by a model that needsKernel(). */
    kernel?: Kernel;
}
/**
 * One layer of a slate (solidLayers): a frame with everything that stands on it. Everything else is the ground layer,
 * whose id is '#ground' (no note can be called that).
 */
export interface SolidLayer {
    /** The frame's Solid id. */
    id: string;
    name: string;
    solidIds: string[];
    /** Every note in it: solids, holes and flat notes. */
    noteIds: string[];
    /** How far it moves when the layers are fully apart (spread 1); a part of it for a spread between. Slate units, Z up. */
    apart: [number, number, number];
}
/** A closed mesh in slate units, triangles counter-clockwise seen from outside. */
export interface SolidMesh {
    id: string;
    name: string;
    color: Rgba;
    /** x, y, z of each vertex; vertices are shared, so every edge is in exactly two triangles, once each way. */
    positions: Float64Array;
    indices: Uint32Array;
    /** Pairs of vertex numbers: the edges to draw as lines (where faces meet at an angle). */
    edges: Uint32Array;
    /** Where the triangles of the top faces are in `indices`: the first index and how many (both multiples of 3). */
    top: [start: number, count: number];
}
export interface WriteOptions {
    format: SolidFormat;
    /** DXF: 'service' (default) puts the outline and the through holes on one layer; 'workshop' adds pocket layers. */
    purpose?: "service" | "workshop";
    /** DXF: inches in place of mm. */
    inch?: boolean;
    /** GLB: the lines between notes. Default true. */
    lines?: boolean;
    /** The slate's name: the file's title and the start of its name. */
    name: string;
    /** ISO time put in the file. Absent: a fixed one, so the same slate gives the same file. */
    savedAt?: string;
    kernel?: Kernel;
}
export interface SolidFile {
    bytes: Uint8Array;
    mimeType: string;
    /** Without a dot. */
    extension: string;
    size: RealSize | null;
    bodies: number;
    warnings: Issue[];
}
/** What a writer in write/ returns; write/index.ts adds the rest. */
export interface WrittenBytes {
    bytes: Uint8Array;
    /** Separate bodies in the file. */
    bodies: number;
    warnings: Issue[];
}
export type SolidWriter = (model: SolidModel, options: WriteOptions) => Promise<WrittenBytes>;
export type PictureView = "corner" | "top" | "front" | "side";
export interface PictureOptions {
    view: PictureView;
    /** Default 1200 x 900. */
    width?: number;
    height?: number;
    kernel?: Kernel;
    /** Layers apart, 0 to 1, as SolidView.setLayers has it. */
    spread?: number;
    /** This camera position instead of `view`: what the 3D view shows for the same shot. */
    shot?: SolidShot;
}
export interface SolidPicture {
    png: Uint8Array;
    width: number;
    height: number;
}
/** A closed mesh as the kernel takes and gives it. */
export interface KernelMesh {
    positions: Float64Array;
    indices: Uint32Array;
}
/**
 * The mesh kernel (manifold), hidden behind plain arrays: every object it makes inside a call is freed before the call
 * returns. A call throws when the kernel's status is not NoError.
 */
export interface Kernel {
    union(meshes: KernelMesh[]): KernelMesh;
    subtract(from: KernelMesh, cut: KernelMesh[]): KernelMesh;
    /** Objects made and not yet freed: 0 between calls. */
    live(): number;
}
/** One solid ready to draw. */
export interface ViewPart {
    id: string;
    noteIds: string[];
    groupId?: string;
    name: string;
    color: Rgba;
    surface?: SurfaceKind;
    base: number;
    thickness: number;
    auto: AutoFlags;
    restsOn?: string;
    over?: string;
    /** It stands as a body. outline: the note's own outline, without its holes, from the part's origin; flat: how thick that would be. */
    body?: Pick<SolidBody, "kind" | "chosen" | "flat" | "form" | "area" | "share"> & {
        outline: P[][];
    };
    /** Its drawing shows a body, and it keeps its outline: why, and the `solidForm` that makes it stand. */
    keeps?: Solid["keeps"];
    /** Where the mesh's own 0, 0, 0 stands. A move changes only this. */
    origin: [number, number, number];
    /** Names the mesh: the same words, the same mesh. */
    shape: string;
    /** Absent when this part's `shape` is the one in the build before. */
    mesh?: {
        positions: Float32Array;
        indices: Uint32Array;
        edges: Uint32Array;
        top: [start: number, count: number];
    };
}
export interface SolidBuild {
    /** Counts up with each build of an engine: an answer older than one already drawn is dropped. */
    rev: number;
    /** Every part that is new or differs from the build before (all of them the first time, and with no `changed`). */
    parts: ViewPart[];
    /** Ids of the parts that are gone. */
    removed: string[];
    cuts: Cut[];
    flats: Flat[];
    lines: SolidLine[];
    /** solidLayers(model): the view stacks these when it takes the slate's layers apart. */
    layers?: SolidLayer[];
    issues: Issue[];
    space: SolidModel["space"];
    bounds: Bounds3;
}
/** What check, write and picture take beside their own options: the slate, and resolveSolids' options. */
export type SolidRequest<Options> = {
    slate: StoredSlate;
} & ResolveOptions & Options;
export interface SolidEngine {
    /** changed: the notes that may differ since the last build; absent, all of them. */
    build(request: {
        slate: StoredSlate;
        changed?: string[]; /** Fewer sides to a curve: for a small screen, or one drawn without a graphics card. */
        coarse?: boolean;
    }): Promise<SolidBuild>;
    check(request: SolidRequest<CheckOptions>): Promise<CheckResult>;
    /** Rejects with a SolidRefusal. */
    write(request: SolidRequest<Omit<WriteOptions, "kernel">>): Promise<SolidFile>;
    picture(request: SolidRequest<Omit<PictureOptions, "kernel">>): Promise<SolidPicture>;
    destroy(): void;
}
/** A 2D viewBox in slate units, y down, as the canvas has it. */
export interface ViewBox {
    x: number;
    y: number;
    width: number;
    height: number;
}
export type ViewName = "top" | "front" | "side" | "corner";
export type ViewProblem = 
/** No WebGL2, or the context was lost twice (once, while presenting): show the software-drawn picture, or the flat step. */
"no_webgl" | "context_lost"
/** Frames are slow: labels and pixel ratio were lowered. */
 | "slow"
/** Past the number of solids that labels and edges are drawn for. */
 | "too_many"
/** The engine's worker or kernel did not load. */
 | "load_failed";
/** A waiting agent suggestion: the slate as it would be if kept, and the notes the suggestion adds or changes. */
export interface SolidGhost {
    id: string;
    label?: string;
    slate: StoredSlate;
    noteIds: string[];
}
/** Another person or agent in the room. x and y are slate units, y down, as presence sends them. */
export interface SolidPeer {
    id: string;
    name: string;
    color: string;
    agent?: boolean;
    view?: "2d" | "3d";
    cursor?: {
        x: number;
        y: number;
    };
    /** What they are dragging now, before it is saved. thickness: a hole's depth too. dx and dy: how far it
     *  has moved, to the right and up. base: how high the first of them stands; the others go up or down with it. */
    drag?: {
        ids: string[];
        thickness?: number;
        base?: number;
        dx?: number;
        dy?: number;
    };
}
export interface SolidViewOptions {
    /** Read again at each refresh(), so give a getter, or an object that is kept up to date. */
    slate: StoredSlate;
    engine: SolidEngine;
    readOnly: boolean;
    phone: boolean;
    /** The 2D view the first frame matches before it tilts; absent: fit. */
    startView?: ViewBox;
    /**
     * For a presentation: hidden until the first shot(), takes no input, shows nothing of an editor, and is calm (a shot is
     * a cut) when this says so, whatever the device asks for. Read again at each shot.
     */
    presenting?: {
        calm: boolean;
        /** For pictures only (an export, a test): a browser that draws in software will do, however slow. */
        still?: boolean;
        /** Notes whose heights are numbers: they stand as their exact parts, whatever form they have. Absent: none. Read at each build. */
        exact?: readonly string[];
        /**
         * For a film: so many pixels to one of the page's, whatever screen the page is on, and never fewer or a smaller shadow because the
         * machine is slow: nobody watches it being made. The page asks for each picture (frame).
         */
        film?: number;
    };
    ghosts?: SolidGhost[];
    /**
     * Lines to work against: a grid on the floor, two walls behind what is on the slate with heights in its own unit, and a
     * sign that says which way x, y and z go. Absent: none. A presentation never has any, nor has a picture or a file.
     */
    grid?: boolean;
    onSelect(ids: string[]): void;
    /** gesture: false for a one-off change; true while a drag's change is the last of a held gesture. */
    onEdit(plan: SlateOperationPlan, how: {
        gesture: boolean;
    }): void;
    onOpenIn2D(noteId: string): void;
    onProblem(code: ViewProblem): void;
    /** This person's pointer on whatever is under it, in slate units, y down, as presence sends it; null when it leaves. */
    onPointer?(at: {
        x: number;
        y: number;
    } | null): void;
    /** What this person is dragging now, for presence; null when they let go. */
    onDrag?(drag: SolidPeer["drag"] | null): void;
    /** Absent: a suggestion's tag has no Keep and Discard. */
    onGhost?(id: string, answer: "keep" | "discard"): void;
}
/** One camera position while presenting. rise 0 is the flat drawing seen from above, as the 2D canvas shows it; 1 is full height. */
export interface SolidShot {
    /** z: how high over the slate the middle of the picture is, for a camera that looks along it or up at it. */
    frame: ViewBox & {
        z?: number;
    };
    /** Degrees around the slate, and up from straight down (0) past level (90) to straight up from below (180). */
    turn?: number;
    tilt?: number;
    rise?: number;
    /** 0 = no perspective, 1 = strong; up to 4 where a tall picture is seen from where a wide one is. */
    lens?: number;
    /** 0 to 1, as setLayers has it. */
    spread?: number;
    look?: string;
    /** false: nothing casts a shadow, on the floor or on another note, whatever the look. */
    shadow?: boolean;
    /** Instead of the look's own light. */
    light?: SolidLight;
    /** What is round the slate, instead of the slate's own background going on for ever. */
    space?: SolidSpace;
}
export interface SolidLight {
    /** Where it comes from, in degrees round the slate: 0 its right side, 90 its top, 180 its left. */
    from?: number;
    /** How high it stands: 90 straight over the slate, 25 as low as it goes. */
    high?: number;
    /** 0 soft and with no shadow, 1 as the look has it, 2 hard. */
    strength?: number;
    /** -1 cool, 0 white, 1 warm. The place of a lit note's words keeps its color. */
    warmth?: number;
}
export interface SolidSpace {
    /** Colors as in CSS: overhead, and under the horizon (absent: the same). */
    top: string;
    low?: string;
    /** How much of the slate's own ground lies under the notes, 0 to 1. */
    floor?: number;
    /** Small stars that go round with the scene, a paper's fine grain, or the lines of a drafting board on the ground. */
    pattern?: "stars" | "grain" | "grid";
}
/** A camera that is free, light and space to set, and moving them by hand. */
export interface SolidScenes {
    /** The picture as it is now, to begin a drag from. */
    now(): SolidShot;
    /** Follows a hand: the camera, the light and the space are there at the next frame. Nothing is drawn again and nothing is sent but a few numbers. End with a shot(); where a hand stops is the page's to say. */
    hand(to: SolidShot): void;
    /** For a page that plays by a clock of its own (shot's `clock`): what comes inside a shot, and light that is seen. null: there is none to be had. */
    timed(): Promise<SolidTimed | null>;
}
/** One light that is seen, at one moment. place: x, y and height, in the slate's units; strength: 0 to 1 and a little over. glow: a ball of light, r wide. shaft: light that falls, `long` down from its place. beam: one that sweeps over the slate, turned so many degrees, `long` away, `fall` down on the way, `wide` at its end. */
export interface SolidLamp {
    kind: "glow" | "shaft" | "beam";
    place: readonly number[];
    strength: number;
    r?: number;
    long?: number;
    wide?: number;
    fall?: number;
    turn?: number; /** What stands in front of a glow hides it. */
    behind?: boolean;
}
/** What a shot's cast says of `comes` and `quiet` is played from the moment there is one. */
export interface SolidTimed {
    /** The lights of the moment, asked for at each frame. */
    lights(now: () => readonly SolidLamp[]): void;
    /** Called after each frame has its camera: for what the page draws over it. */
    onFrame(call: () => void): void;
    /** Where a place on the slate is on the screen now, in pixels. */
    at(x: number, y: number, z?: number): {
        x: number;
        y: number;
    };
    /** How high the top of a note is now, in the slate's units; 0: there is no such note. */
    top(noteId: string): number;
}
/** What is not there when a shot sets out: from when on it comes, and how long that takes, in ms after the shot set out. */
export interface SolidComing {
    ids: string[];
    at: number;
    ms: number; /** stand: it gets up as it comes. light: it is there, and comes into the light. move: it is there, `by` so far (x, y) from its place, and goes there. */
    how?: "stand" | "light" | "move";
    by?: readonly number[];
}
/** Who is in the light while presenting. Used by the next shot(), and kept until it is set again. */
export interface SolidCast {
    /** Notes in the light. Absent: all. */
    lit?: string[];
    /** Not drawn at all (the step's hidden notes, and captions the page draws itself). */
    hidden?: string[];
    /** Never rise: style art that lies on the ground. */
    flat?: string[];
    /** Rise only a little (12%). */
    low?: string[];
    /** Extra height in slate units, by note. */
    up?: Record<string, number>;
    /** Links the light runs along, one list per hop, in order. It runs a link's own way, or on from where it is; "<" before an id: against it. */
    hops?: string[][];
    /** Notes that hinge up on their bottom edge. */
    stand?: string[];
    /** The heights are numbers: nothing is `low` or `up`, and at every moment of a move all notes, hidden ones too, have the same share of their own. */
    exact?: boolean;
    /** By a page's own clock (SolidTimed): what comes inside this shot. */
    comes?: SolidComing[];
    /** Notes whose words the page writes itself: not drawn. */
    quiet?: string[];
}
/** Room to leave at the sides of the screen, in pixels. */
export interface Margins {
    top: number;
    right: number;
    bottom: number;
    left: number;
}
export interface SolidView {
    /** noteIds: the notes that may differ; absent, all. */
    refresh(noteIds?: string[]): void;
    setPeers(users: SolidPeer[]): void;
    setGhosts(list: SolidGhost[]): void;
    /** Show this selection, made elsewhere (2D, chat, undo). Does not call onSelect. */
    select(ids: string[]): void;
    view(name: ViewName): void;
    fit(): void;
    /** The lines to work against (SolidViewOptions.grid), on or off. Nothing while presenting. */
    setGrid(on: boolean): void;
    /** How much of its foot a card of the page's covers, in pixels: what is chosen comes out from under it. */
    setCover(bottom: number): void;
    /** Layers apart, a way of looking: spread 0 is as drawn, 1 is stacked with clear air between. Ids are layers' ids. */
    setLayers(o: {
        spread: number;
        hidden?: string[];
        faded?: string[];
    }): void;
    /** Presenting: frame a place on the slate from an angle. Resolves when it has settled; a newer call takes over from where the last one is. feel: smooth (when not said), soft (sets out quickly, lands slowly), swoop (goes back on the way and comes in again). */
    /** clock: for a page that plays by a time of its own, how many ms this move has been on its way, read at each frame; the page asks for the frames (invalidate), and any moment of a move is the same picture however it is come to. sway: laid on the camera at each frame, also when the move is over: degrees round and up, and how much nearer (a power of e). */
    shot(to: SolidShot, how?: {
        ms?: number;
        feel?: "smooth" | "soft" | "swoop";
        clock?: () => number;
        sway?: () => readonly number[];
    }): Promise<void>;
    /** Presenting by a clock: one more frame. */
    invalidate(): void;
    /** Presenting by a clock: this very moment, drawn now, on or off the screen. The canvas can be read until the page's turn ends. Null: nothing is there to draw. */
    frame(): HTMLCanvasElement | null;
    /** Presenting: who is lit, hidden, flat and floating. Moves with the next shot. */
    cast(to: SolidCast): void;
    /** Builds pictures, shaders and the shadow map for this shot out of sight. false: it cannot be shown; stay flat. */
    prepare(to: SolidShot, cast: SolidCast): Promise<boolean>;
    /** The frame that holds these notes, with their height and angle, inside the margins. Right once a prepare() has been answered. Also exported as a pure function. */
    frameFor(to: Omit<SolidShot, "frame">, cast: SolidCast, margins: Margins): ViewBox & {
        z?: number;
    };
    /** Presenting: what moves a scene by hand, fetched when asked for. null: there is none to be had. */
    scenes(): Promise<SolidScenes | null>;
    /** The picture on screen now, for a still. */
    snapshot(width: number, height: number): Promise<Blob>;
    /** The 2D view that shows what the 3D view shows, for going back. */
    frame2d(): ViewBox;
    destroy(): void;
}
