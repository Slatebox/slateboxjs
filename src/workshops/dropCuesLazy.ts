// The drop cues (dropCues.ts: where a card in hand may go, and their drawing) are a chunk of their own, fetched the
// first time a card of a board may be picked: a pointer over one of its cards or a press on it, or the keyboard's focus
// on it. The model a plain slate loads carries only this handle, so a slate with no smart board never fetches them. A
// hover or a press fetches the chunk before the tap or drag that picks the card up, so the cues show at once; when a
// pick comes first (the keyboard), the board paints them again the moment the chunk arrives.
import type { CardCuesHost } from './dropCues'

type DropCuesModule = typeof import('./dropCues')
type CardCues = ReturnType<DropCuesModule['createCardCues']>

let loading: Promise<DropCuesModule> | null = null
let loaded: DropCuesModule | null = null

/** Fetch the drop cues now (once per page), so the first pick draws without waiting. */
export function preloadDropCues(): Promise<DropCuesModule> {
  if (!loading) {
    loading = import('./dropCues').then(module => (loaded = module), error => {
      loading = null
      throw error
    })
  }
  return loading
}

/** A board's drop cues behind the lazy chunk: now() once it has arrived (null before), whenReady() to run then. */
export function lazyCardCues(host: CardCuesHost) {
  let cues: CardCues | null = null
  let gone = false
  let waiting: (() => void) | null = null
  return {
    now: () => cues ?? (loaded && !gone ? (cues = loaded.createCardCues(host)) : null),
    /** Run `then` once the chunk has arrived (the latest asked for only; never after the board went). */
    whenReady(then: () => void) {
      const first = !waiting
      waiting = then
      if (!first) return
      preloadDropCues().then(() => {
        const run = waiting
        waiting = null
        if (!gone) run?.()
      }, error => {
        waiting = null
        console.warn('WORKSHOP: the drop cues could not load', error)
      })
    },
    clear() {
      waiting = null
      cues?.clear()
    },
    destroy() {
      gone = true
      waiting = null
      cues?.destroy()
    },
  }
}
