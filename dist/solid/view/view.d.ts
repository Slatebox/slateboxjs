import type { Margins, SolidCast, SolidGhost, SolidPeer, SolidShot, SolidView, SolidViewOptions, ViewBox, ViewName, ViewProblem } from "../types";
import { angleOf, axes, frameOf, lookAt, nearestTurn, project, unitsPerPixel, type CameraState, type Screen } from "./camera";
import { shapePathAt } from "../../core/ShapeRegistry";
import { shapeOf } from "./notes";
import { Atlas } from "./atlas";
import { Content } from "./content";
import { paintFlat, pictureUrls } from "./fills";
import { parseArtwork } from "../../operations/artwork-sanitize";
import { olderFill } from "../../operations/older-fill";
import { cssColor } from "./look";
import { Pace } from "./pace";
import { SolidScene } from "./scene";
/** What a presentation uses of the view (solid-stage.ts, a file of its own). */
export declare const KIT: {
    angleOf: typeof angleOf;
    axes: typeof axes;
    FLAT: CameraState;
    frameOf: typeof frameOf;
    lookAt: typeof lookAt;
    nearestTurn: typeof nearestTurn;
    project: typeof project;
    unitsPerPixel: typeof unitsPerPixel;
    ZOOM: {
        min: number;
        max: number;
    };
    Atlas: typeof Atlas;
    cssColor: typeof cssColor;
    olderFill: typeof olderFill;
    pictureUrls: typeof pictureUrls;
    paintFlat: typeof paintFlat;
    shapeOf: typeof shapeOf;
    shapePathAt: typeof shapePathAt;
    EVERYDAY: import("./scene").Answers;
    ROW: number;
    SHADOW_V: string;
    SHADOW_F: string;
    Pace: typeof Pace;
    parseArtwork: typeof parseArtwork;
};
/** What a presentation answers where there is no 3D to be had. */
export declare const NO_STAGE: {
    shot: () => Promise<void>;
    prepare: () => Promise<boolean>;
    snapshot: () => Promise<Blob>;
};
/** The angles of the buttons. Front and Side look a little down, so that the floor is still a floor. */
export declare const ANGLES: Record<ViewName, {
    turn: number;
    tilt: number;
}>;
/** Past so many solids, edges are left out, and words that are too small to read. */
export declare const MOST: {
    laptop: number;
    phone: number;
};
/** Two taps on a note are one that opens it: so long after each other at most, and so far apart. */
export declare const TWICE: {
    ms: number;
    px: number;
};
export declare class View implements SolidView {
    readonly options: SolidViewOptions;
    readonly root: HTMLDivElement;
    readonly back: HTMLDivElement;
    private readonly over;
    private readonly voice;
    readonly scene: SolidScene;
    readonly content: Content;
    private readonly mirror;
    private readonly handles;
    private readonly signs;
    private readonly peers;
    /** The lines a person works against. A presentation has none, whatever is asked for. */
    private readonly grid;
    private readonly ghostTags;
    private readonly undo;
    /** For a presentation: only shots move it, and nothing but them is heard. The stage does what is asked of it, once its file is here. */
    private readonly presenting;
    /** A film's pictures, counted: the time between two of them says nothing of how fast it plays, so no machine is slow for one. 0: not a film. */
    private film;
    private stage;
    private staged;
    private readonly calm;
    camera: CameraState;
    screen: Screen;
    private anim;
    private request;
    private last;
    gone: boolean;
    opened: boolean;
    private wantsPlace;
    private wantsPaint; /** When the wheel last turned, and when words and pictures were last drawn. */
    private wheeled;
    private painted;
    private lost;
    dead: boolean;
    private drag;
    private readonly touches;
    private pinch;
    private held;
    private pointer;
    private lastTap;
    private users;
    private asked;
    private told;
    private readonly moving;
    ratio: number;
    private slow;
    private coarse;
    private rested;
    private reach;
    /** The change shown on this screen until the build that holds it arrives. */
    private waiting;
    constructor(host: HTMLElement, options: SolidViewOptions);
    /** What does as a presentation asks, once its file is here. */
    private acting;
    readonly work: {
        main: string[] | "all" | null;
        ghosts: boolean;
        busy: boolean;
        began: number;
    };
    private built;
    /** What every build is asked for: a talk comes near, so its curves are as fine as they are anywhere. */
    private get coarser();
    refresh(noteIds?: string[]): void;
    setGhosts(list: SolidGhost[]): void;
    /** One build at a time, and changes that come while it runs are gathered into the next. */
    private run;
    /** Long work, with a turn for the page every few milliseconds: a tap is answered, and what moves goes on moving. */
    private inTurns;
    private size;
    problem(code: ViewProblem, again?: boolean): void;
    private afterBuild;
    /** The first note of glass, metal or the like fetches what draws them (solid-surfaces.ts); until it is there the note is as it was. */
    private shine;
    private shining;
    /** Whether a presentation has a slate to show. */
    filled: boolean;
    private measureReach;
    private past;
    /** What a hand has moved since is still inside, its lines too, or the camera would cut it open. In steps, since the shadows are drawn anew with each. */
    private reachOut;
    /** The slate's own background, and light or dark to go with it. */
    private dress;
    private lookName;
    private lookNow;
    /** What the page shows behind a slate that sets no background. */
    private pageColor;
    private margins;
    private still;
    /** A narrow screen has less room to turn a wide slate in. */
    private angle;
    /** Where the camera is going, or is. */
    private get goal();
    private opening;
    /** Its first picture is there, and it is about to rise: it does not stand still yet. */
    private rising;
    private trips;
    private open;
    /** On the way to another place; a newer call takes over from where this one is. */
    private go;
    view(name: ViewName): void;
    fit(): void;
    /** Its lines, walls and heights, on or off. */
    setGrid(on: boolean): void;
    private covered;
    setCover(bottom: number): void;
    /** Where layers were looked at from before they came apart, to go back to. */
    private angleBefore;
    frame2d(): ViewBox;
    setLayers({ spread, hidden, faded }: {
        spread: number;
        hidden?: string[];
        faded?: string[];
    }): void;
    shot(to: SolidShot, how?: Parameters<SolidView["shot"]>[1]): Promise<void>;
    cast(to: SolidCast): void;
    prepare(to: SolidShot, cast: SolidCast): Promise<boolean>;
    frameFor(to: Omit<SolidShot, "frame">, cast: SolidCast, margins: Margins): ViewBox;
    scenes(): Promise<import("./solid-scenes").Scenes | null>;
    snapshot(width: number, height: number): Promise<Blob>;
    /** Something changed: one frame. */
    invalidate(): void;
    /** Words or pictures may need drawing again, once things are still. */
    private repaint;
    frame(): HTMLCanvasElement | null;
    private tick;
    private paint;
    private draw;
    /** Slow frames while something moves: from then on fewer pixels in every move, twice at most, and a small shadow. */
    private watchSpeed;
    /** Before a frame: a slow machine draws fewer pixels of what moves, and all of them once it stands still. */
    private sharpen;
    private drawnAt;
    private resize;
    /** Which of its places each name has, kept while the picture moves. */
    private stood;
    /** A name's places on the screen, the best first: those on its own part that nothing hides, and of them the ones where it is not in front of another part or of words. */
    private spots;
    private overlay;
    select(ids: string[]): void;
    private choose;
    private get editable();
    /** The one part or hole the handles are for. A hole with nothing left of what it cuts has no depth to show. */
    private subject;
    private value;
    private under;
    private length;
    private showHandles;
    /** The one note whose height is read off the grid: what is raised, or what is chosen. */
    private measured;
    /** Beside the chosen thing, on the side that is clear of it; nowhere when the camera looks almost straight down. */
    private handlePlace;
    /** A step is 5 units, or 1 mm when there is a real size. */
    private step;
    /** An arrow is pressed. → false: it is not the arrow that was meant. */
    private grab;
    private limit;
    private dragValue;
    private preview;
    /** What was shown while it was only on this screen makes way for what is stored. */
    private letGo;
    private edit;
    private setSolid;
    private nudge;
    private typed;
    /** The notes that move with these: all that are chosen, and each one's group, but none that is locked. */
    private together;
    /** `solid`: the numbers of these notes and of others that go with it. */
    private movePlan;
    private snapped;
    private moveBy;
    /** Notes in the hand: so far over the floor, and how high those of them are that go up or down. */
    private show;
    /** The same while they are dragged, for everybody: with the first of them, or on top of the body it is brought onto. */
    private hold;
    /** Where a hand that holds notes has brought them. */
    private carry;
    private listen;
    private turned;
    /** The pointer, the wheel and the keys. */
    private hear;
    private measure;
    private spot;
    private sight;
    private capture;
    /** The place of the last turn, and how near it was looked at. */
    private about;
    /** Before turning, the target is put on what is in the middle of the screen, so the slate turns about what is looked at. It stays there from stroke to stroke, until somebody goes elsewhere or something is moved: a whole turn ends where it began. */
    private pivot;
    private reachMiddle;
    private stop;
    /** The last press was a finger's. */
    private finger;
    /** One more finger is down, wherever. → true: there are two, which move the slate and never a note: what the first one had begun is taken back. */
    private fingers;
    private down;
    private move;
    /** Takes notes in the hand. What it does with them is decided here, by how the slate is seen, and stays so until they are let go. */
    private lift;
    private up;
    private cancel;
    /** Gives up what is being dragged: everything is where it was. */
    private dropDrag;
    private tap;
    private spanOf;
    private pinchMove;
    /** As in 2D: scroll moves the slate; with Ctrl, Command or a pinch it comes nearer, about the pointer. */
    private wheel;
    private hovering;
    private invalidateHover;
    private undoHover;
    private point;
    private overNote;
    private hand;
    /** Others see this pointer where it is on the slate, whatever it is over. */
    private tellPointer;
    private key;
    private keepInSight;
    private describe;
    private announce;
    setPeers(users: SolidPeer[]): void;
    private dragged;
    /** What others are dragging now, shown as they drag it and in their color. → whether anything changed */
    private peerDrags;
    private tagGhosts;
    destroy(): void;
}
