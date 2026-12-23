import { type NoteLook } from "./notes";
/** Pictures by address, loaded once. One its host will not share is null: the note's own color shows. */
export declare class Pictures {
    private readonly loaded;
    private known;
    private waiting;
    constructor(loaded: () => void);
    get(url: string): HTMLImageElement | null;
    /** Part of a picture's mark: it is painted again when it has loaded. */
    ready: (url: string) => boolean;
    /** Resolves when none of those asked for is still on its way. */
    settled(): Promise<void>;
    private told;
    clear(): void;
}
type Pen = CanvasRenderingContext2D;
/** The address of a note's drawing as a picture on its own: nothing in it can run or fetch. null when it cannot be read. */
export declare function artworkUrl(note: NoteLook): string | null;
/** Every picture a note needs. */
export declare function pictureUrls(note: NoteLook): string[];
/** The whole of a solid's top, corner to corner: the part's own outline cuts it. `under` is its plain color. */
export declare function paintTop(pen: Pen, note: NoteLook, pictures: Pictures, under: string): void;
/** A note that is not a solid, as the canvas draws it but for its words. */
export declare function paintFlat(pen: Pen, note: NoteLook, pictures: Pictures): void;
/** A smart component, which is changed in 2D. */
export declare function paintBoard(pen: Pen, w: number, h: number, title: string, dark: boolean): void;
export {};
