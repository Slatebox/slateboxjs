import type { ImageCrop } from "./types";
/** A crop in progress: what a host's own controls call. Distances are in slate units, angles in degrees. */
export interface CropSession {
    readonly id: string;
    /** The crop as it would be kept now, and how much larger the picture is than when it just fills the frame. */
    crop(): ImageCrop;
    zoom(): number;
    zoomTo(times: number): void;
    moveBy(x: number, y: number): void;
    turnTo(degrees: number): void;
    flip(across: boolean): void;
    /** Hear each change of the picture; returns a function that stops it. */
    onChange(listener: () => void): () => void;
    keep(): void;
    cancel(): void;
}
export declare function startCrop(first: any, ended: () => void): CropSession;
