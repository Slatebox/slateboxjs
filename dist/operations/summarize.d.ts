export interface SlateSummary {
    name: string;
    description: string;
    nodeCount: number;
    nodes: Array<{
        id: string;
        text: string;
        shape: string;
        x: number;
        y: number;
        width: number;
        height: number;
        rotationAngle?: number;
        locked?: true;
        /** The template category the note names. */
        templateCategory?: string;
        /** The style-bar controls the note leaves off, when any. */
        hiddenControls?: string[];
        /** A freehand stroke: drawn with the pen or the highlighter (readSlate gives its points). */
        ink?: "pen" | "highlighter";
    }>;
    connections: Array<Record<string, any>>;
}
export declare function summarizeSlate(input: any): SlateSummary;
