/** Anything at a place on the screen, in the page and in the names' own tree. */
const PLACED = `.sbv-at{position:absolute;left:0;top:0;will-change:transform}
.sbv-hide{visibility:hidden!important}
`;
/** The names that stand up (signs.ts), in a tree of their own; its colors and its letters are the view's. */
export const SIGNS = `${PLACED}.sbv-sign{display:flex;align-items:center;gap:6px;box-sizing:border-box;height:24px;max-width:190px;padding:0 9px 0 8px;border-radius:12px;background:var(--sbv-paper);box-shadow:var(--sbv-shadow);white-space:nowrap}
:host([data-phone]) .sbv-sign{height:19px;font-size:10.5px;gap:5px;padding:0 7px 0 6px}
.sbv-sign i{flex:none;width:8px;height:8px;border-radius:3px;box-shadow:inset 0 0 0 1px var(--sbv-line)}
.sbv-sign b{font-weight:560;overflow:hidden;text-overflow:ellipsis}
.sbv-sign::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:var(--sbv-stem,8px);background:var(--sbv-soft);opacity:.55}
.sbv-sign[data-under]::after{top:auto;bottom:100%}
.sbv-sign[data-chosen]{background:var(--sbv-accent);color:var(--sbv-on-accent)}
`;
/** The view's own styles: what lies over the drawing. One <style> in the view's root, every name starting sbv-. */
export const CSS = `
.sbv{position:relative;width:100%;height:100%;overflow:hidden;outline:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
--sbv-paper:#fff;--sbv-ink:#182033;--sbv-soft:#5a6579;--sbv-line:rgba(24,32,51,.14);--sbv-shadow:0 1px 2px rgba(20,28,48,.12),0 6px 18px rgba(20,28,48,.12);--sbv-accent:#2f6fed;--sbv-on-accent:#fff;
font:500 12px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--sbv-ink)}
.sbv[data-dark]{--sbv-paper:#1b2130;--sbv-ink:#eef2fa;--sbv-soft:#a4b0c6;--sbv-line:rgba(226,234,255,.18);--sbv-shadow:0 1px 2px rgba(0,0,0,.4),0 8px 22px rgba(0,0,0,.42);--sbv-accent:#7fb0ff;--sbv-on-accent:#0c1526}
.sbv>canvas,.sbv-back,.sbv-over{position:absolute;inset:0;width:100%;height:100%}
.sbv>canvas{display:block}
.sbv-back{pointer-events:none;opacity:0}
.sbv-over{overflow:hidden;pointer-events:none;contain:strict}
.sbv:focus-visible::after{content:"";position:absolute;inset:0;border:2px solid var(--sbv-accent);pointer-events:none}
.sbv[data-hand=grab]{cursor:grab}.sbv[data-hand=grabbing]{cursor:grabbing}.sbv[data-hand=pointer]{cursor:pointer}.sbv[data-hand=move]{cursor:move}
${PLACED}.sbv-spine{width:0;border-left:1.5px solid var(--sbv-accent)}
.sbv-plumb{width:0;border-left:1.5px dashed var(--sbv-accent)}
.sbv-plumb::after{content:"";position:absolute;left:-5.25px;bottom:-1px;width:9px;height:2px;border-radius:1px;background:var(--sbv-accent)}
.sbv-handles[data-bare]>:not(.sbv-number,.sbv-plumb){visibility:hidden}
.sbv-tick{height:0;border-top:1.5px dashed var(--sbv-accent);opacity:.65}
.sbv-knob{all:unset;pointer-events:auto;position:absolute;left:0;top:0;box-sizing:border-box;width:28px;height:28px;border-radius:50%;background:var(--sbv-paper);color:var(--sbv-accent);box-shadow:var(--sbv-shadow),inset 0 0 0 1.5px var(--sbv-accent);display:grid;place-items:center;cursor:ns-resize;touch-action:none;transition:background-color .12s,color .12s}
.sbv-knob::before{content:"";position:absolute;inset:-7px;border-radius:50%}
.sbv-knob:hover,.sbv-knob[data-held]{background:var(--sbv-accent);color:var(--sbv-on-accent)}
.sbv-knob:focus-visible{outline:2px solid var(--sbv-accent);outline-offset:3px}
.sbv-knob svg{width:14px;height:14px;display:block}
.sbv-number{all:unset;pointer-events:auto;position:absolute;left:0;top:0;box-sizing:border-box;height:26px;line-height:26px;padding:0 10px;border-radius:13px;background:var(--sbv-paper);color:var(--sbv-ink);box-shadow:var(--sbv-shadow);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:text}
.sbv-number:hover{box-shadow:var(--sbv-shadow),inset 0 0 0 1.5px var(--sbv-line)}
.sbv-number:focus-visible{outline:2px solid var(--sbv-accent);outline-offset:2px}
.sbv-number[data-bad]{box-shadow:inset 0 0 0 2px #d6455d}
input.sbv-number{width:92px;user-select:text;-webkit-user-select:text;box-shadow:var(--sbv-shadow),inset 0 0 0 2px var(--sbv-accent)}
.sbv-peer svg{position:absolute;left:0;top:0;overflow:visible;filter:drop-shadow(0 1px 2px rgba(0,0,0,.28))}
.sbv-peer span{position:absolute;left:15px;top:15px;display:flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:4px 10px 10px 10px;color:#fff;font-weight:600;font-size:11px;white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.22)}
.sbv-peer em{font-style:normal;font-size:9px;letter-spacing:.02em;padding:0 4px;border-radius:5px;background:rgba(255,255,255,.26);line-height:13px}
.sbv-ghost{display:flex;align-items:center;gap:4px;height:28px;padding:0 4px 0 10px;border-radius:14px;background:var(--sbv-paper);box-shadow:var(--sbv-shadow),inset 0 0 0 1.5px var(--sbv-ghost,#6d28d9);white-space:nowrap}
.sbv-ghost b{font-weight:600;max-width:220px;overflow:hidden;text-overflow:ellipsis;padding-right:6px}
.sbv-ghost button{all:unset;pointer-events:auto;box-sizing:border-box;height:20px;line-height:20px;padding:0 9px;border-radius:10px;font-weight:600;cursor:pointer}
.sbv-ghost button::before{content:"";position:absolute;top:-8px;bottom:-8px;width:44px}
.sbv-ghost button:first-of-type{background:var(--sbv-ghost,#6d28d9);color:#fff}
.sbv-ghost button:last-of-type{color:var(--sbv-soft)}
.sbv-ghost button:hover{filter:brightness(1.12)}
.sbv-ghost button:focus-visible{outline:2px solid var(--sbv-accent);outline-offset:2px}
.sbv-say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;

/** An element at a place on the screen. */
export function put(el: HTMLElement, x: number, y: number) {
  el.style.transform = `translate(${Math.round(x * 2) / 2}px, ${Math.round(y * 2) / 2}px)`;
}
export function make<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, parent?: ParentNode): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  el.className = className;
  parent?.append(el);
  return el;
}
