import { safeId } from "../escape";
import type { SolidWriter } from "../types";
import { numberText } from "../units";
import { linear, madeOf, meshBounds, mustBeClosed, partsOf, scaleOf, settle, shade, yUp } from "./parts";
import { zip } from "./zip";

/** USDZ: meters, Y up, one mesh and one material per part, as text in a zip that keeps it unpacked at a multiple of 64. */
export const writeUsdz: SolidWriter = async (model, { kernel, savedAt }) => {
  const { parts, bodies, warnings } = partsOf(model, { kernel }), { min, max } = meshBounds(parts), scale = scaleOf(model) / 1000;
  const zero = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, min[2]], used = new Set(["materials"]), prims: string[] = [], materials: string[] = [];
  const tuple = (values: number[], decimals: number) => `(${values.map((value) => numberText(value, decimals)).join(", ")})`;
  for (const part of parts) {
    const id = safeId(part.name, used), mesh = settle(part, (value, axis) => Math.fround((value - zero[axis]) * scale)), { positions, indices } = mesh;
    mustBeClosed(mesh, part, part, scale);
    const { normals, corners } = shade(mesh), places: string[] = [], facing: string[] = [], box = meshBounds([mesh]);
    for (let v = 0; v < positions.length; v += 3) places.push(tuple(yUp(positions.subarray(v, v + 3)), 9));
    for (let n = 0; n < normals.length; n += 3) facing.push(tuple(yUp(normals.slice(n, n + 3)), 5));
    // Turned to Y up, the far side is the near one: -y.
    const [low, high] = [yUp([box.min[0], box.max[1], box.min[2]]), yUp([box.max[0], box.min[1], box.max[2]])];
    prims.push(`    def Mesh "${id}" (
        prepend apiSchemas = ["MaterialBindingAPI"]
    )
    {
        uniform token subdivisionScheme = "none"
        float3[] extent = [${tuple(low, 9)}, ${tuple(high, 9)}]
        int[] faceVertexCounts = [${Array(indices.length / 3).fill(3).join(",")}]
        int[] faceVertexIndices = [${indices.join(",")}]
        point3f[] points = [${places.join(",")}]
        normal3f[] normals = [${Array.from(corners, (n) => facing[n]).join(",")}] (
            interpolation = "faceVarying"
        )
        rel material:binding = </Slate/Materials/${id}>
    }`);
    const [metallic, roughness, clear] = madeOf(part.surface), color = tuple(part.color.slice(0, 3).map(linear), 6);
    materials.push(`        def Material "${id}"
        {
            token outputs:surface.connect = </Slate/Materials/${id}/Surface.outputs:surface>
            def Shader "Surface"
            {
                uniform token info:id = "UsdPreviewSurface"
                color3f inputs:diffuseColor = ${color}${part.surface === "glow" ? `\n                color3f inputs:emissiveColor = ${color}` : ""}
                float inputs:metallic = ${metallic}
                float inputs:roughness = ${roughness}
                float inputs:opacity = ${numberText(part.color[3] * clear)}
                token outputs:surface
            }
        }`);
  }
  const usda = `#usda 1.0
(
    defaultPrim = "Slate"
    metersPerUnit = 1
    upAxis = "Y"
)

def Xform "Slate" (
    kind = "component"
)
{
${prims.join("\n")}
    def Scope "Materials"
    {
${materials.join("\n")}
    }
}
`;
  return { bytes: zip([["slate.usda", new TextEncoder().encode(usda)]], { aligned: true, savedAt }), bodies, warnings };
};
