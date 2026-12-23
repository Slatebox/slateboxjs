/**
 * How much work one call may take, so that a slate is refused with a reason and never stalls. Work is counted in sides
 * looked at and not in time (30 to 100 million go in a second), so the same slate gets the same answer on every machine.
 */
/** Thrown inside only: this would take too long. */
export declare const TOO_MUCH: unique symbol;
export declare const work: {
    left: number;
};
export declare function spend(sides: number): void;
/** What `task` gives with a fresh allowance, or null when that is not enough. */
export declare function within<T>(most: number, task: () => T): T | null;
/** The same, with at most half of what is left: no one shape takes what the others need. */
export declare function sharing<T>(task: () => T): T | null;
