/**
 * Put an interactive rotate knob on the group-selection outline. Dragging it rotates every selected node about the
 * group centre: each member's centre is revolved around the group centre and the same delta is added to the member's
 * own rotationAngle, so the whole selection turns rigidly (Miro group rotate). A double click sets it to 0 degrees.
 */
export declare function addGroupRotateHandle(slate: any, g: any, groupBBox: {
    x: number;
    y: number;
    width: number;
    height: number;
}): void;
