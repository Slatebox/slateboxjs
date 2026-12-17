/**
 * Relationship.ts - Association interface and helpers
 *
 * Defines the data model for connections between nodes,
 * matching the v1 JSON association format.
 */
export interface Association {
    id: string;
    parentId: string;
    childId: string;
    lineColor: string;
    lineOpacity: number;
    lineEffect: string;
    /** "solid" (the default), "dashed" or "dotted". */
    lineDash?: "solid" | "dashed" | "dotted";
    /** Where the label sits along the line, from its start (0.05) to its end (0.95); the middle when unset. */
    labelPosition?: number;
    /** The label's size in px, 8 to 72; 13 when unset. */
    labelFontSize?: number;
    lineType: string;
    lineCurveType: "cubic" | "quadratic";
    lineCurviness: number;
    lineWidth: number;
    isStraightLine: boolean;
    showParentArrow: boolean;
    showChildArrow: boolean;
    sourcePoint?: {
        x: number;
        y: number;
    } | null;
    targetPoint?: {
        x: number;
        y: number;
    } | null;
    sourceAnchor?: {
        x: number;
        y: number;
    } | null;
    targetAnchor?: {
        x: number;
        y: number;
    } | null;
    label?: string;
}
/** Create a default association between two node IDs */
export declare function createDefaultAssociation(parentId: string, childId: string, overrides?: Partial<Association>): Association;
