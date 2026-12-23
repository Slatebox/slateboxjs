/** Other people and agents: each one's pointer stands on whatever solid is under it. */
import type { SolidPeer } from "../types";
import type { V3 } from "./camera";
export declare class Peers {
    private readonly host;
    private readonly onSurface;
    private readonly drawn;
    constructor(host: HTMLElement, onSurface: (x: number, y: number) => V3);
    set(users: SolidPeer[], jump: boolean): void;
    /** Where each pointer belongs, worked out again when something under it may have moved. */
    settle(): void;
    private make;
    /** → whether any pointer is still on its way */
    draw(project: (p: V3) => {
        x: number;
        y: number;
    }, elapsed: number, screen: {
        width: number;
        height: number;
    }): boolean;
}
