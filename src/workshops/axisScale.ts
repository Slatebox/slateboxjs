// An axis's numbers (timeline, estimate, spectrum): where a value sits along it, the value a point means, snapping and
// how a value is written. Pure and tiny, so the grader (quiz.ts), the rules (axis.ts) and the kit share one copy.
//
// Units: a 'year' axis holds years (2012), a 'month' axis whole months counted from year 0 (2019 * 12 + 1 is Feb 2019),
// a 'day' axis whole days from 1970-01-01, a 'number' or 'percent' axis plain numbers. A log axis holds numbers > 0
// and spaces them by log10, so 1.5 billion to 175 billion is as far as 1 to 117.
export type AxisScale = 'linear' | 'log'
export type AxisUnit = 'year' | 'month' | 'day' | 'number' | 'percent'
export type AxisFormat = 'percent' | 'count' | 'money' | 'plain'

/** The fields of an axis that its numbers need (Workshop.axis carries these and more). */
export interface AxisNumbers { scale: AxisScale; min: number; max: number; unit: AxisUnit; format?: AxisFormat; currency?: string }

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Where `value` sits along the axis, 0 (its min) to 1 (its max); outside 0..1 when the value is off the axis. */
export function axisFraction(axis: AxisNumbers, value: number): number {
  if (axis.scale === 'log') return (Math.log10(value) - Math.log10(axis.min)) / (Math.log10(axis.max) - Math.log10(axis.min))
  return (value - axis.min) / (axis.max - axis.min)
}

/** The value at fraction `f` of the axis (clamped to its ends). */
export function axisValueAt(axis: AxisNumbers, f: number): number {
  const t = Math.min(1, Math.max(0, f))
  if (axis.scale === 'log') return 10 ** (Math.log10(axis.min) + t * (Math.log10(axis.max) - Math.log10(axis.min)))
  return axis.min + t * (axis.max - axis.min)
}

/**
 * `value` snapped to the axis's step and kept on the axis. A linear axis snaps to whole steps from its min; a log axis
 * to `step` significant digits' worth (step 0.1 keeps 1.5e9 but turns 1.537e9 into 1.5e9: two significant figures),
 * because a fixed step means nothing across six decades.
 */
export function axisSnapValue(axis: AxisNumbers, value: number, step?: number): number {
  let v = Math.min(axis.max, Math.max(axis.min, value))
  if (step && step > 0) {
    if (axis.scale === 'log') {
      const mag = 10 ** Math.floor(Math.log10(v))
      v = Math.round(v / mag / step) * step * mag
    } else {
      v = axis.min + Math.round((v - axis.min) / step) * step
    }
    v = Math.min(axis.max, Math.max(axis.min, v))
  }
  // Floating dust off (0.30000000000000004 -> 0.3).
  return Number(v.toPrecision(12))
}

function compact(n: number): string {
  const a = Math.abs(n)
  const cut = (x: number, s: string) => (Number((x).toPrecision(3)) + s)
  if (a >= 1e12) return cut(n / 1e12, ' trillion')
  if (a >= 1e9) return cut(n / 1e9, ' billion')
  if (a >= 1e6) return cut(n / 1e6, ' million')
  if (a >= 1e4) return Math.round(n).toLocaleString('en-US')
  return String(Number(n.toPrecision(4)))
}

/** A value as the axis writes it: "2012", "Feb 2019", "2021-03-04", "15.3%", "175 billion", "$40,000". */
export function axisValueText(axis: AxisNumbers, value: number): string {
  if (axis.unit === 'year') return String(Math.round(value))
  if (axis.unit === 'month') {
    const m = Math.round(value)
    return MONTHS[((m % 12) + 12) % 12] + ' ' + Math.floor(m / 12)
  }
  if (axis.unit === 'day') return new Date(Math.round(value) * 86400000).toISOString().slice(0, 10)
  if (axis.unit === 'percent' || axis.format === 'percent') return (value > 0 && axis.min < 0 ? '+' : '') + Number(value.toPrecision(4)) + '%'
  if (axis.format === 'money') return (value < 0 ? '-' : '') + (axis.currency ?? '$') + compact(Math.abs(value))
  return compact(value)
}

/** How far apart two values are, in the axis's own sense: decades on a log axis, units otherwise. */
export function axisDistance(axis: Pick<AxisNumbers, 'scale'>, a: number, b: number): number {
  return axis.scale === 'log' ? Math.abs(Math.log10(a) - Math.log10(b)) : Math.abs(a - b)
}
