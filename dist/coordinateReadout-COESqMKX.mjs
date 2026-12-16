import { d as n } from "./slateboxjs.mjs";
function s(o) {
n("COORD_DEBUG: Starting coordinate display creation");
const t = document.createElement("div");
t.id = "slate-coordinates", t.style.cssText = `
    position: absolute;
    top: 10px;
    left: 10px;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 8px 12px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 12px;
    pointer-events: none;
    z-index: 1000;
    min-width: 150px;
  `, o.element.style.position = o.element.style.position || "relative", o.element.appendChild(t), n("COORD_DEBUG: Coordinate display element created and added to DOM"), n("COORD_DEBUG: Element style:", t.style.cssText), n("COORD_DEBUG: Parent element:", o.element), t.textContent = "x: 0, y: 0, zoom: 1.00";
const e = () => a(o);
o._coordReadout = e, e(), !o._destroyed && (n("COORD_DEBUG: Starting coordinate polling"), o._coordinateIntervalId = setInterval(() => {
o._destroyed || e();
}, 200));
}
function a(o) {
const t = o.element.querySelector("#slate-coordinates");
if (!t) {
n("COORD_DEBUG: No coordinate display element found in DOM");
return;
}
try {
let e = { x: 0, y: 0 }, i = 1;
if (o.panZoom && o.panZoom.isInitialized())
e = o.getPan(), i = o.getZoom(), n("COORD_DEBUG: Got values from panZoom - pan:", e, "zoom:", i);
else {
const d = o.canvas.viewbox();
e = { x: d.x, y: d.y }, i = (o.element.getBoundingClientRect().width || d.width) / d.width || 1, n("COORD_DEBUG: Got fallback values from viewBox - pan:", e, "zoom:", i);
}
const r = `x: ${Math.round(e.x)}, y: ${Math.round(e.y)}, zoom: ${i.toFixed(2)}`;
t.textContent = r, Math.random() < 0.1 && n("COORD_DEBUG: Updated coordinates to:", r);
} catch (e) {
console.error("COORD_DEBUG: Error updating coordinates:", e), t.textContent = "x: ?, y: ?, zoom: ?";
}
}
export {
s as showCoordinates
};
//# sourceMappingURL=coordinateReadout-COESqMKX.mjs.map
