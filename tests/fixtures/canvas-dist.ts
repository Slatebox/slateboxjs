// slateboxjs/canvas as it is published (the committed dist/canvas.mjs and its chunks), drawing an editable slate: what
// the built entry fetches first and what it fetches on first use (tests/e2e/canvas-dist.spec.ts).
import sample from './sample-slate.json'

const { Slate } = await import(/* @vite-ignore */ new URLSearchParams(location.search).get('src') || '/dist/canvas.mjs')
const slate = new Slate(document.getElementById('slate')!, {
  name: 'Canvas entry (built)', enabled: true, showMultiSelect: false, showUndoRedo: false, showZoom: false,
  viewPort: { showCoordinates: false }, panZoom: { enabled: false },
} as any)
;(window as any).slate = slate
slate.loadJSON(sample as any, false, true).then(() => {
  document.body.dataset.drawn = 'true'
})
