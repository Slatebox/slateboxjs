/**
 * Attach an interactive rotate knob to the group-selection outline. Dragging it
 * rotates every selected node about the group centre: each member's centre is
 * revolved around the group centre and the same delta is added to the member's
 * own rotationAngle, so the whole selection turns rigidly (Miro group rotate).
 *
 * Angle math is done in SCREEN space (invariant to the uniform viewBox zoom/pan),
 * then the delta is applied in world space to positions + per-node angles.
 */
export declare function addGroupRotateHandle(slate: any, g: any, groupBBox: {
    x: number;
    y: number;
    width: number;
    height: number;
}): void;
