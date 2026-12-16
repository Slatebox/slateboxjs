// What only a drawn business board needs: the edits a canvas change carries, the gauge and header
// words, and the parts as slate notes. Lazy, with the kits; the rules stay in the model entry.
import type { NodeJSON } from '../core/Serialization'
import type { PartPlace, Workshop, WorkshopEdit, WorkshopNoteStyle } from '../workshops/model'
import { appearanceEditsBetween, appearanceLook, cardEdge, lessonLook, DEFAULT_CARD_LOOK, PLAIN_CARD_FILL, roundedBox } from '../workshops/model'
import { dayWords, launchLinkRefusal, lineWord, scheduleLaunch, startHandleCard, withPlanStart } from '../workshops/launchPlan'
import { dateName, offsetOf } from '../workshops/calendar'
import { pipelineForecast } from '../workshops/pipeline'
import { budgetOver, withBudgetTotal } from '../workshops/budget'
import { money, moneyExact } from '../workshops/numbers'
import { fitName } from '../workshops/laneHeader'
/**
 * The edits that turn `before` into `after` on a launch plan, pipeline or budget: what a canvas
 * change carries (change.edits) so a server applies it with applyWorkshopEdits to the board as it
 * stands there, and two people changing different tasks or deals both keep their change.
 */
export function workshopEditsBetween(before: Workshop, after: Workshop): WorkshopEdit[] {
  // A plan's first day moved: set_plan_start (every task keeping its dates), then whatever else changed from there.
  if (before.clock && after.clock && before.clock.origin !== after.clock.origin) {
    const moved = withPlanStart(before, offsetOf(before.clock.origin, after.clock.origin))
    return [{ kind: 'set_plan_start', start: after.clock.origin }, ...workshopEditsBetween(moved, after)]
  }
  // A budget's total moved at one edge of the envelope: set_budget_total, then whatever money moved besides.
  if (before.budget && after.budget && before.budget.total !== after.budget.total) {
    const alloc = (board: Workshop) => JSON.stringify(board.lanes.map(lane => lane.allocation))
    const tried = (['end', 'start'] as const).map(edge => ({ edge, made: withBudgetTotal(before, after.budget!.total, edge) }))
      .filter((item): item is { edge: 'end' | 'start'; made: Workshop } => typeof item.made !== 'string')
    const best = tried.find(item => alloc(item.made) === alloc(after)) ?? tried[0]
    if (best) return [{ kind: 'set_budget_total', amount: after.budget.total, ...(best.edge === 'start' && { edge: 'start' as const }) }, ...workshopEditsBetween(best.made, after)]
  }
  const edits: WorkshopEdit[] = []
  if (before.hiring && after.hiring && before.hiring.weeks !== after.hiring.weeks) edits.push({ kind: 'set_plan_weeks', weeks: after.hiring.weeks })
  const was = new Map(before.cards.map(card => [card.id, card]))
  for (const card of after.cards) {
    const old = was.get(card.id)
    const ref = { id: card.id }
    if (!old) {
      edits.push({ kind: 'add_card', lane: { id: card.laneId }, label: card.label,
        ...(card.duration !== undefined && { duration: card.duration }), ...(card.lag && { lag: card.lag }),
        ...(card.dependsOn && { waitsOn: card.dependsOn.map(id => ({ id })) }), ...(card.amount !== undefined && { amount: card.amount }) })
      continue
    }
    if (old.label !== card.label) edits.push({ kind: 'rename_card', card: ref, label: card.label })
    const count = edits.length
    for (const id of old.dependsOn ?? []) if (!card.dependsOn?.includes(id)) edits.push({ kind: 'unlink_tasks', card: ref, waitsOn: { id } })
    for (const id of card.dependsOn ?? []) if (!old.dependsOn?.includes(id)) edits.push({ kind: 'link_tasks', card: ref, waitsOn: { id } })
    if (old.laneId !== card.laneId) edits.push({ kind: 'move_card', card: ref, lane: { id: card.laneId } })
    // A link keeps the task's start by changing its lag, so after one the task's days are set as they are wanted.
    if (edits.length > count && card.duration !== undefined && edits.slice(count).some(edit => edit.kind !== 'move_card') ||
      old.duration !== card.duration || (old.lag ?? 0) !== (card.lag ?? 0)) edits.push({ kind: 'set_task', card: ref, duration: card.duration!, lag: card.lag ?? 0 })
    if (card.amount !== undefined && old.amount !== card.amount) edits.push({ kind: 'set_amount', card: ref, amount: card.amount })
  }
  for (const card of before.cards) if (!after.cards.some(item => item.id === card.id)) edits.push({ kind: 'remove_card', card: { id: card.id } })
  if (after.launch && before.launch?.day !== after.launch.day) edits.push({ kind: 'set_launch_day', day: after.launch.day })
  if (after.hiring?.funding && before.hiring?.funding?.day !== after.hiring.funding.day) edits.push({ kind: 'set_funding', day: after.hiring.funding.day })
  if (after.forecast && before.forecast?.target !== after.forecast.target) edits.push({ kind: 'set_target', amount: after.forecast.target })
  // Money moves from the teams that gave it to the teams that got it.
  const change = after.lanes.map(lane => ({ id: lane.id, by: (lane.allocation ?? 0) - (before.lanes.find(item => item.id === lane.id)?.allocation ?? 0) }))
  const givers = change.filter(item => item.by < 0), takers = change.filter(item => item.by > 0)
  for (const taker of takers) {
    for (const giver of givers) {
      const amount = Math.min(taker.by, -giver.by)
      if (amount <= 0) continue
      edits.push({ kind: 'shift_budget', from: { id: giver.id }, to: { id: taker.id }, amount })
      taker.by -= amount
      giver.by += amount
    }
  }
  for (const lane of after.lanes) {
    const old = before.lanes.find(item => item.id === lane.id)
    if (old && old.label !== lane.label) edits.push({ kind: 'rename_lane', lane: { id: lane.id }, label: lane.label })
    if (old && old.capacity !== lane.capacity) edits.push({ kind: 'set_lane_capacity', lane: { id: lane.id }, capacity: lane.capacity ?? null })
  }
  if (before.title !== after.title) edits.push({ kind: 'rename_workshop', title: after.title })
  // The board's look (appearance.ts).
  edits.push(...appearanceEditsBetween(before, after))
  return edits
}

/** "Forecast $205k of $250k". */
export function pipelineGauge(board: Workshop): string {
  const currency = board.forecast?.currency
  return `Forecast ${money(pipelineForecast(board), currency)} of ${money(board.forecast?.target ?? 0, currency)}`
}


/**
 * "$1.2M · balanced": the envelope always adds up, and that is the point. A team over its money (a line item moved
 * there anyway) is said instead: "$1.2M · 1 team over budget".
 */
export function budgetHeader(board: Workshop): string {
  const over = board.lanes.filter(lane => budgetOver(board, lane.id) > 0).length
  return `${moneyExact(board.budget?.total ?? 0, board.budget?.currency)} · ` + (over ? `${over} ${over === 1 ? 'team' : 'teams'} over budget` : 'balanced')
}


/** The tasks `cardId` may be dropped on to wait on them: not itself, not what it waits on, nothing that waits on it. */
export function launchLinkTargets(board: Workshop, cardId: string): string[] {
  return board.cards.filter(card => launchLinkRefusal(board, cardId, card.id) === null).map(card => card.id)
}

/** The largest size from `size` down to 11 at which `text` fits the box (an estimate; the engine wraps by measuring). */
function fitText(text: string, size: number, width: number, height: number) {
  for (let candidate = size; candidate > 11; candidate--) {
    const perLine = Math.max(1, Math.floor(width / (candidate * 0.55)))
    const lines = text.split('\n').reduce((count, line) => count + Math.max(1, Math.ceil(line.length / perLine)), 0)
    if (lines * candidate * 1.3 <= height) return candidate
  }
  return Math.min(size, 11)
}

/**
 * A marker's outline (owner, 2026-12-16: "a rounded rect with a small caret at the bottom instead of a triangle"): a
 * rounded card filling its box, a small caret centred on its foot pointing down. The caret's point is the middle of the
 * box's foot, where the triangle's tip was, so where a marker stands and the value it reads are unchanged.
 */
export function markerPath(w: number, h: number): string {
  // The caret 6 to 12 tall and a little wider than tall; the card's corners up to 10, never into the caret.
  const c = Math.max(6, Math.min(12, Math.round(h * 0.12))), k = Math.min(Math.round(c * 1.1), w >> 2), b = h - c, m = w / 2
  const r = Math.max(0, Math.floor(Math.min(10, w / 6, b / 3, m - k)))
  return `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${b - r} Q ${w} ${b} ${w - r} ${b} H ${m + k} L ${m} ${h} L ${m - k} ${b} H ${r} Q 0 ${b} 0 ${b - r} V ${r} Q 0 0 ${r} 0 Z`
}
/** The parts as slate notes at `origin`: handles are see-through and borderless, the rest drawn in the host's note style. */
export function partNotes(parts: PartPlace[], board: Workshop, origin: { x: number; y: number }, style: WorkshopNoteStyle): NodeJSON[] {
  const ink = style.textColor ?? '#18302d', line = style.borderColor ?? '#667872'
  const size = style.fontSize ?? 14
  return parts.map(drawn => {
    const shaped = appearanceLook(board.appearance, drawn.name, drawn)
    // Learn mode: headers in the course's display face and the era's ink, counters as accent pills (lessonLook).
    const look = style.lesson ? lessonLook(board.appearance, drawn.name, { ...drawn, ...shaped }, drawn.text ?? '') : shaped
    const part = { ...drawn, ...look, height: look.height ?? drawn.height }
    // Learn mode: a counter's pill is as wide as its words, not a bar across its column (it keeps its right edge when its
    // kit says it stands on the right).
    if (look !== shaped && part.name.startsWith('caption-') && look.lineWidth === 1.5) {
      const w = Math.min(part.width, Math.ceil(String(part.text).length * (part.fontSize ?? size) * 0.6) + 32)
      if (part.textXAlign === 'right') part.x += part.width - w
      Object.assign(part, { width: w, textXAlign: undefined, vectorPath: roundedBox(w, part.height, part.height / 2) })
    }
    const header = Boolean(style.lesson && style.headerFontFamily && part.name.startsWith('lane-'))
    // a kit's header reads from the left in learn mode, as the board's title above it does
    if (header) part.textXAlign = 'left'
    const handle = part.name.startsWith('handle-')
    // A card the kit leaves plain (no edge of its own, no picture) is drawn as the slate's own notes are (style.card),
    // else in the host's colors, else in the card look (DEFAULT_CARD_LOOK: the sticky paper, dark words, rounded
    // corners, a soft shadow); always with an edge, a deeper shade of its fill unless the slate's notes name one. A kit's
    // own fills (a role, a quadrant's pick) keep their color and gain the edge; a kit that draws its own edge (a launch
    // plan's bars, a grid sheet's tiles) is drawn as it says. A board made before the card look (style.plainCards) is
    // drawn as it was.
    const card = !style.plainCards && part.name.startsWith('card-') && drawn.line === undefined && !part.image
    let effect: string | undefined
    if (card) {
      const host = style.card
      const own = part.fill && part.fill !== PLAIN_CARD_FILL ? part.fill : undefined
      const fill = own ?? host?.backgroundColor ?? style.backgroundColor ?? DEFAULT_CARD_LOOK.backgroundColor
      const edge = own ? cardEdge(fill) : host ? host.borderColor ?? cardEdge(fill) : style.borderColor ?? cardEdge(fill)
      const corner = host?.cornerRadius ?? style.cornerRadius ?? DEFAULT_CARD_LOOK.cornerRadius
      Object.assign(part, { fill, line: part.line ?? edge ?? DEFAULT_CARD_LOOK.borderColor,
        lineWidth: part.lineWidth ?? host?.borderWidth ?? style.borderWidth ?? DEFAULT_CARD_LOOK.borderWidth,
        ink: part.ink ?? (own ? undefined : host?.textColor) ?? style.textColor ?? DEFAULT_CARD_LOOK.textColor,
        vectorPath: part.marker ? markerPath(part.width, part.height) : part.vectorPath ?? (corner > 0 ? roundedBox(part.width, part.height, corner) : undefined) })
      // The slate's notes' effect (none when they have none); with no notes to follow, the card look's shadow.
      effect = host ? host.effect : DEFAULT_CARD_LOOK.effect
    }
    const words = part.text ?? ''
    // A lane's name never runs out of its box (a control stands beside it): a long one ends in an ellipsis, and the note's
    // name keeps all of it for a screen reader and a tooltip.
    const fitted = part.name.startsWith('lane-') ? fitName(words, part.fontSize ?? size, part.width - 12, part.height - 6) : null
    const text = fitted?.text ?? words
    return { options: { id: part.name, text, name: board.cards.find(card => 'card-' + card.id === part.name)?.label ?? words,
      xPos: origin.x + part.x, yPos: origin.y + part.y, width: part.width, height: part.height, shapeHint: 'rectangle',
      vectorPath: part.marker ? markerPath(part.width, part.height) : part.vectorPath ?? `M 0 0 H ${part.width} V ${part.height} H 0 Z`,
      // A tile's picture (a grid sheet's image, QR code or sticker), with the picture's own size so it is drawn true.
      ...(part.image && { image: part.image, imageOrigWidth: part.imageOrigWidth ?? part.width, imageOrigHeight: part.imageOrigHeight ?? part.height }),
      ...(part.borderStyle && { borderStyle: part.borderStyle }), ...(part.textXAlign && { textXAlign: part.textXAlign }), ...(part.textYAlign && { textYAlign: part.textYAlign }),
      backgroundColor: handle ? 'transparent' : part.fill ?? style.backgroundColor ?? '#fffdf6', foregroundColor: part.ink ?? ink,
      borderColor: part.line ?? line, borderWidth: handle ? 0 : part.lineWidth ?? 1,
      ...(header ? { fontFamily: style.headerFontFamily } : (card && style.card?.fontFamily) || style.fontFamily ? { fontFamily: (card && style.card?.fontFamily) || style.fontFamily } : {}),
      ...(part.weight && { fontWeight: part.weight }), ...(effect && { filters: { vect: effect } }),
      // A marker is a card with a caret in a box a finger can hold: the whole box takes the pointer (native.ts hitBox).
      ...(part.marker && { hitBox: true }),
      fontSize: fitted?.fontSize ?? fitText(text, part.fontSize ?? size, part.width - 12, part.height - 6) }, relationships: { associations: [] } }
  })
}

/** What a screen reader calls a grip: launch day, a task's start or length, or the divider after a team. */
export function handleLabel(model: Workshop, part: string): string | null {
  const key = part.slice('handle-'.length)
  const from = startHandleCard(part), task = from !== null && model.cards.find(item => item.id === from)
  if (task) return `${task.label} start, ${dayWords(model, scheduleLaunch(model).get(task.id)!.from)}. Left and Right move it; the end stays.`
  // A dated plan says the line's name and date ("Go-live, Fri 18 Dec"); a plan in day numbers, its day.
  if (model.budget && (key === '_first' || key === '_last')) {
    const team = key === '_first' ? model.lanes[0] : model.lanes.at(-1)!
    return `Budget ${key === '_first' ? 'start' : 'end'}, total ${moneyExact(model.budget.total, model.budget.currency)}. ${key === '_first' ? 'Left' : 'Right'} grows it, ${key === '_first' ? 'Right' : 'Left'} shrinks it, by ${money(model.budget.step, model.budget.currency)}; ${team.label} gains or gives first.`
  }
  if (key === '_first' && model.clock) return `First day, ${dateName(model.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`
  if (key === '_last' && model.hiring && model.clock) return `Last week, to ${dateName(model.clock.origin, model.hiring.weeks * 7 - 1)} (${model.hiring.weeks} weeks). Left and Right move it a week.`
  if (key === 'funding' && model.hiring?.funding && model.clock) return `Funding round, ${dateName(model.clock.origin, model.hiring.funding.day)}. Left and Right move it a week.`
  if (key === 'launch') return model.clock ? `${lineWord(model).charAt(0).toUpperCase() + lineWord(model).slice(1)}, ${dayWords(model, model.launch!.day)}. Left and Right move it.`
    : `Launch day, day ${model.launch?.day}. Left and Right move it.`
  const card = model.cards.find(item => item.id === key)
  if (card) return `${card.label} length, ${card.duration} days. Left and Right change it.`
  const at = model.lanes.findIndex(item => item.id === key)
  return at >= 0 && model.lanes[at + 1] ? `Divider between ${model.lanes[at].label} and ${model.lanes[at + 1].label}. Left and Right move money.` : null
}
