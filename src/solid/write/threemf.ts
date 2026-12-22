import { plainName, xmlText } from "../escape";
import type { SolidWriter } from "../types";
import { numberText } from "../units";
import { meshBounds, mustBeClosed, partsOf, scaleOf, settle } from "./parts";
import { zip } from "./zip";

const TYPES = `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`;
const RELS = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`;

const hex = (value: number) => Math.round(Math.max(0, Math.min(1, value)) * 255).toString(16).toUpperCase().padStart(2, "0");

/**
 * 3MF, millimeters: each part an object and a build item of its own, each with its own color group. Under one parent
 * object OrcaSlicer drops the parts' colors, and it knows a color group by the letters "m:colorgroup".
 */
export const write3mf: SolidWriter = async (model, { kernel, name, savedAt }) => {
  const { parts, bodies, warnings } = partsOf(model, { kernel }), { min } = meshBounds(parts), scale = scaleOf(model);
  const objects: string[] = [], items: string[] = [];
  parts.forEach((part, i) => {
    const { positions, indices } = settle(part, (value, axis) => Math.round((value - min[axis]) * scale * 1e6) / 1e6);
    mustBeClosed({ positions, indices }, part, part, scale);
    const id = 2 * i + 2, vertices: string[] = [], triangles: string[] = [];
    for (let v = 0; v < positions.length; v += 3) vertices.push(`<vertex x="${numberText(positions[v])}" y="${numberText(positions[v + 1])}" z="${numberText(positions[v + 2])}"/>`);
    for (let t = 0; t < indices.length; t += 3) triangles.push(`<triangle v1="${indices[t]}" v2="${indices[t + 1]}" v3="${indices[t + 2]}"/>`);
    objects.push(`<m:colorgroup id="${id - 1}"><m:color color="#${part.color.slice(0, 3).map(hex).join("")}FF"/></m:colorgroup>`,
      `<object id="${id}" type="model" name="${xmlText(part.name)}" pid="${id - 1}" pindex="0"><mesh><vertices>${vertices.join("")}</vertices><triangles>${triangles.join("")}</triangles></mesh></object>`);
    items.push(`<item objectid="${id}"/>`);
  });
  const time = new Date(savedAt ?? NaN);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02">
<metadata name="Title">${xmlText(plainName(name, "Slate"))}</metadata><metadata name="Application">Slatebox</metadata>${Number.isNaN(time.getTime()) ? "" : `<metadata name="CreationDate">${time.toISOString().slice(0, 10)}</metadata>`}
<resources>
${objects.join("\n")}
</resources>
<build>${items.join("")}</build>
</model>
`;
  const text = new TextEncoder();
  return { bytes: zip([["[Content_Types].xml", text.encode(TYPES)], ["_rels/.rels", text.encode(RELS)], ["3D/3dmodel.model", text.encode(xml)]], { savedAt }), bodies, warnings };
};
