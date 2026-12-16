function a(o) {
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
  `, o.element.style.position = o.element.style.position || "relative", o.element.appendChild(t), t.style.cssText, o.element, t.textContent = "x: 0, y: 0, zoom: 1.00";
const e = () => d(o);
o._coordReadout = e, e(), !o._destroyed && (o._coordinateIntervalId = setInterval(() => {
o._destroyed || e();
}, 200));
}
function d(o) {
const t = o.element.querySelector("#slate-coordinates");
if (t)
try {
let e = { x: 0, y: 0 }, n = 1;
if (o.panZoom && o.panZoom.isInitialized())
e = o.getPan(), n = o.getZoom();
else {
const i = o.canvas.viewbox();
e = { x: i.x, y: i.y }, n = (o.element.getBoundingClientRect().width || i.width) / i.width || 1;
}
const r = `x: ${Math.round(e.x)}, y: ${Math.round(e.y)}, zoom: ${n.toFixed(2)}`;
t.textContent = r, Math.random() < 0.1;
} catch (e) {
console.error("COORD_DEBUG: Error updating coordinates:", e), t.textContent = "x: ?, y: ?, zoom: ?";
}
}
export {
a as showCoordinates
};
