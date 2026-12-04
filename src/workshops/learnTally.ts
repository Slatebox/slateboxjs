// A tally's round 2 parts (tally.ts declares them): an axis board's class spread (a distribution) and a tally rule's
// body with its `as`. They load with the rulebook (learnModel.ts's chunk), never with the model a plain slate loads.
import { readTallyShow, tallyAses, type TallyAs, type TallyShow, type WorkshopDistributionTally } from './tally'

export function readDistribution(raw: Record<string, unknown>): WorkshopDistributionTally {
  const extra = Object.keys(raw).find(key => !['as', 'bins', 'n', 'median', 'viewer'].includes(key))
  if (extra) throw new Error('A distribution does not take ' + extra + '.')
  if (!Array.isArray(raw.bins) || raw.bins.length < 2 || raw.bins.length > 40) throw new Error('A distribution has 2 to 40 bins.')
  const whole = (n: unknown) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 1e9 ? n : (() => { throw new Error('A distribution counts whole numbers.') })())
  const bins = (raw.bins as unknown[]).map(whole)
  const n = whole(raw.n)
  if (bins.reduce((sum, b) => sum + b, 0) > n) throw new Error('A distribution’s bins hold at most everyone who answered.')
  const out: WorkshopDistributionTally = { as: 'distribution', bins, n }
  if (raw.median !== undefined) {
    if (typeof raw.median !== 'number' || !Number.isFinite(raw.median)) throw new Error('A distribution’s median is a number.')
    out.median = raw.median
  }
  if (raw.viewer !== undefined && raw.viewer !== 'host') throw new Error('A tally’s viewer is the host or left out.')
  if (raw.viewer === 'host') out.viewer = 'host'
  return out
}

/**
 * A tally rule's body: when it shows, and what (counts, the default, or a distribution on an axis board). Rank, heat
 * and edges are named and refused until their boards land.
 */
export function readTallyBody(rule: Record<string, unknown>, family: 'lanes' | 'axis'): { show: TallyShow; as?: TallyAs } {
  const show = readTallyShow(rule.show)
  if (rule.as === undefined || rule.as === 'counts') return rule.as === 'counts' ? { show, as: 'counts' } : { show }
  if (!tallyAses.includes(rule.as as TallyAs)) throw new Error('A tally shows counts or a distribution.')
  if (rule.as === 'distribution') {
    if (family !== 'axis') throw new Error('A distribution is drawn under a line: it is for a timeline, an estimate or a spectrum.')
    return { show, as: 'distribution' }
  }
  throw new Error('A tally as ' + rule.as + ' is not available yet.')
}

export function tallyRuleSentence(rule: { show: TallyShow; as?: TallyAs }): string {
  if (rule.as === 'distribution') {
    if (rule.show === 'always') return 'Under the line, everyone’s answers show as a spread.'
    if (rule.show === 'host') return 'Only the host sees everyone’s answers as a spread under the line.'
    return 'Under the line, everyone’s answers show as a spread, once you have answered.'
  }
  if (rule.show === 'always') return 'Each column shows what share of everyone chose it.'
  if (rule.show === 'host') return 'Only the host sees what share of everyone chose each column.'
  return 'Each column shows what share of everyone chose it, once you have answered.'
}
