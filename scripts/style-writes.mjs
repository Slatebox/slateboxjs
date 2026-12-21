// Lists every place the source writes a value a browser may load something for (a paint, a filter, a cursor, a sheet, an
// address, markup) that is not a literal, as "file: name = value" (tests/unit/style-writes.test.ts keeps the list).
// (svg.js's own attr, fill and stroke pass through src/core/svgjsIds.ts and are not listed.)
//   node scripts/style-writes.mjs        the engine's src, as JSON
//   node scripts/style-writes.mjs -      one file's source from standard input
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseAst, transformWithEsbuild } from "vite";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "../src");
const LOADS = /^(fill|stroke|filter|mask|clip|marker|cursor|style|href|src|background|border-?image|list|content|shape)/i;
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
  entry.isDirectory() ? files(join(dir, entry.name)) : /(?<!\.d)\.(ts|tsx|js)$/.test(entry.name) ? [join(dir, entry.name)] : []);

/** `name = value` for each write in one file's source. */
async function writes(source, name = 'x.tsx') {
  const { code } = await transformWithEsbuild(source, name, { loader: name.endsWith(".ts") ? "ts" : "tsx", target: "esnext", sourcemap: false, jsx: "transform", tsconfigRaw: {} });
  const out = [];
  const text = (node) => code.slice(node.start, node.end).replace(/\s+/g, " ").slice(0, 90);
  const fixed = (node) => node.type === "Literal" || (node.type === "TemplateLiteral" && !node.expressions.length)
    || (node.type === "ConditionalExpression" && fixed(node.consequent) && fixed(node.alternate));
  const add = (what, value) => { if (value && !fixed(value)) out.push(`${what} = ${text(value)}`); };
  const visit = (node) => {
    if (node.type === "CallExpression") {
      const args = node.arguments, method = node.callee.property?.name ?? "";
      if (/^(setAttribute|setAttributeNS|setProperty)$/.test(method)) {
        const at = method === "setAttributeNS" ? 1 : 0, key = args[at];
        if (key && (key.type !== "Literal" || LOADS.test(key.value.replace(/^xlink:/, "")))) add(text(key), args[at + 1]);
      }
      if (/^(insertRule|createContextualFragment|write|replaceSync|parseFromString)$/.test(method)) add(method, args[0]);
      if (method === "insertAdjacentHTML") add(method, args[1]);
      // Object.assign(el.style, { ... }) and React.createElement(tag, { style: { ... }, src })
      const styled = method === "assign" && /style\b/.test(args[0] ? text(args[0]) : "") ? args[1] : null;
      const props = method === "createElement" && args[1]?.type === "ObjectExpression" ? args[1].properties : [];
      if (styled && styled.type !== "ObjectExpression") add("style", styled);
      for (const { key, value, type } of [...(styled?.properties ?? []), ...props]) {
        const named = type === "Property" ? key.name ?? String(key.value) : "";
        if (named === "style" && value.type === "ObjectExpression") for (const inner of value.properties) { if (inner.type !== "Property" || LOADS.test(inner.key.name ?? inner.key.value)) add(inner.key?.name ?? "style", inner.value ?? inner); }
        else if (LOADS.test(named) || named === "dangerouslySetInnerHTML") add(named, value);
      }
    }
    if (node.type === "AssignmentExpression" && node.left.type === "MemberExpression") {
      const { object, property, computed } = node.left;
      const key = computed ? text(property) : property.name, owner = text(object), styled = /\bstyle$/.test(owner);
      if (/^(innerHTML|outerHTML|cssText|srcdoc)$/.test(key) || (/^(src|href)$/.test(key) && !styled) || (styled && (computed || LOADS.test(key)))) add(key, node.right);
      if (key === "textContent" && /style|sheet/i.test(owner)) add("sheet", node.right);
    }
    for (const value of Object.values(node)) for (const child of Array.isArray(value) ? value : [value]) if (typeof child?.type === "string") visit(child);
  };
  visit(parseAst(code));
  return out;
}

const found = new Set();
if (process.argv[2] === "-") for (const line of await writes(readFileSync(0, "utf8"))) found.add(line);
else for (const file of files(SRC)) for (const line of await writes(readFileSync(file, "utf8"), file)) found.add(`${relative(SRC, file)}: ${line}`);
console.log(JSON.stringify([...found]));
