/** Nothing now: the room's code waits for the first init(). */
export declare function roomNow(_target: {
    prototype: object;
}): void;
/** null once the room's methods are on the class; else the fetch that puts them there (again after a failed try). */
export declare function roomReady(target: {
    prototype: object;
}): Promise<void> | null;
