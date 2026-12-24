export interface Sign {
    id: string;
    name: string;
    color: string;
    x: number;
    y: number;
    depth: number;
    chosen: boolean;
    /** It is there at every angle. */
    stays?: boolean;
    /** Its places, the best first (none: it is out of sight); left out, only x and y. Asked for only when it is its turn; `free` says whether the names before it leave one of them. */
    spots?: (free: (spot: Spot) => boolean) => Spot[];
}
/** under: the name hangs below the place. */
export interface Spot {
    x: number;
    y: number;
    under?: boolean;
}
export interface Placed extends Sign, Spot {
    left: number;
    top: number;
    width: number;
}
export declare const SIGN: {
    most: number;
    gap: number;
    lift: number;
};
/** Which names are shown and where, their middle over x and their foot at y. Pure. */
export declare function placeSigns(signs: Sign[], widthOf: (name: string) => number, screen: {
    width: number;
    height: number;
}, height?: number): Placed[];
export declare class Signs {
    private readonly height;
    private readonly shown;
    private readonly spare;
    private readonly widths;
    private readonly pen;
    private readonly host;
    constructor(host: HTMLElement, height: number);
    width: (name: string) => number;
    /** opacity: of the names that come and go with the angle; stay: of the others. */
    draw(signs: Sign[], opacity: number, stay: number, screen: {
        width: number;
        height: number;
    }): void;
    /** What is shown now. */
    names: () => string[];
}
