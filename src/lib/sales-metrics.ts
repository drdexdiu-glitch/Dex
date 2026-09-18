import {
  DashboardMetrics,
  Metric,
  MetricKey,
  PERIOD_LABELS,
  PeriodKey,
  SalesCall,
  SourceRevenue,
} from '@/types/sales'
import { countCallsCreatedInRange, getCallsInRange } from './sales-db'

// ---------------------------------------------------------------------------
// Period math. All boundaries are computed in UTC and returned as ISO strings
// so they line up with the ISO timestamps stored on each call. Each period
// also yields the immediately preceding comparable window for deltas.
// ---------------------------------------------------------------------------

interface Range {
  start: Date
  end: Date
  prevStart: Date
  prevEnd: Date
  rangeLabel: string
}

function startOfDay(d: Date): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()))
}

function startOfWeek(d: Date): Date {
  const day = startOfDay(d)
  // Shift so Monday is the first day of the week.
  const dow = (day.getUTCDay() + 6) % 7
  day.setUTCDate(day.getUTCDate() - dow)
  return day
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d)
  r.setUTCDate(r.getUTCDate() + n)
  return r
}

function startOfMonth(d: Date): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1))
}

function addMonths(d: Date, n: number): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1))
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function resolveRange(period: PeriodKey, now: Date): Range {
  switch (period) {
    case 'today': {
      const start = startOfDay(now)
      const end = addDays(start, 1)
      return {
        start,
        end,
        prevStart: addDays(start, -1),
        prevEnd: start,
        rangeLabel: `${MONTHS[start.getUTCMonth()]} ${start.getUTCDate()}, ${start.getUTCFullYear()}`,
      }
    }
    case 'this_week': {
      const start = startOfWeek(now)
      const end = addDays(start, 7)
      return {
        start,
        end,
        prevStart: addDays(start, -7),
        prevEnd: start,
        rangeLabel: `Week of ${MONTHS[start.getUTCMonth()]} ${start.getUTCDate()}`,
      }
    }
    case 'this_month': {
      const start = startOfMonth(now)
      const end = addMonths(start, 1)
      return {
        start,
        end,
        prevStart: addMonths(start, -1),
        prevEnd: start,
        rangeLabel: `${MONTHS[start.getUTCMonth()]} ${start.getUTCFullYear()}`,
      }
    }
    case 'last_month':
    default: {
      const thisMonth = startOfMonth(now)
      const start = addMonths(thisMonth, -1)
      const end = thisMonth
      return {
        start,
        end,
        prevStart: addMonths(thisMonth, -2),
        prevEnd: start,
        rangeLabel: `${MONTHS[start.getUTCMonth()]} ${start.getUTCFullYear()}`,
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Raw counts + derived rates for a single window.
// ---------------------------------------------------------------------------

interface Totals {
  callsOnCalendar: number
  callsCreated: number
  shows: number
  closes: number
  noShows: number
  cancellations: number
  reschedules: number
  qualified: number
  cashCollected: number
  contractsSigned: number
  salesCycleDays: number
}

function pct(part: number, whole: number): number {
  return whole === 0 ? 0 : (part / whole) * 100
}

function safeDiv(a: number, b: number): number {
  return b === 0 ? 0 : a / b
}

function computeTotals(calls: SalesCall[], callsCreated: number): Totals {
  let shows = 0
  let closes = 0
  let noShows = 0
  let cancellations = 0
  let reschedules = 0
  let qualified = 0
  let cashCollected = 0
  let contractsSigned = 0
  let cycleSum = 0
  let cycleCount = 0

  for (const c of calls) {
    if (c.outcome === 'closed' || c.outcome === 'shown') shows++
    if (c.outcome === 'closed') {
      closes++
      const booked = new Date(c.created_at).getTime()
      const ran = new Date(c.scheduled_at).getTime()
      if (ran >= booked) {
        cycleSum += (ran - booked) / 86_400_000
        cycleCount++
      }
    }
    if (c.outcome === 'no_show') noShows++
    if (c.outcome === 'cancelled') cancellations++
    if (c.outcome === 'rescheduled') reschedules++
    if (c.qualified) qualified++
    cashCollected += c.cash_collected
    if (c.contract_signed) contractsSigned++
  }

  return {
    callsOnCalendar: calls.length,
    callsCreated,
    shows,
    closes,
    noShows,
    cancellations,
    reschedules,
    qualified,
    cashCollected,
    contractsSigned,
    salesCycleDays: safeDiv(cycleSum, cycleCount),
  }
}

// --- Formatters -------------------------------------------------------------

const money = (n: number) =>
  '$' + Math.round(n).toLocaleString('en-US')
const percent = (n: number) => `${n.toFixed(1)}%`
const days = (n: number) => `${n.toFixed(1)} days`
const count = (n: number) => Math.round(n).toLocaleString('en-US')

function metric(
  raw: number,
  prev: number,
  format: (n: number) => string,
  higherIsBetter = true,
): Metric {
  const deltaPct = prev === 0 ? null : ((raw - prev) / Math.abs(prev)) * 100
  return { value: format(raw), raw, deltaPct, higherIsBetter }
}

/** Every headline metric, current vs. previous, expressed as a display value. */
function buildMetrics(cur: Totals, prev: Totals): Record<MetricKey, Metric> {
  const rate = (t: Totals, part: number) => pct(part, t.callsOnCalendar)
  return {
    cashCollected: metric(cur.cashCollected, prev.cashCollected, money),
    contractsSigned: metric(cur.contractsSigned, prev.contractsSigned, count),
    qualifiedRate: metric(pct(cur.qualified, cur.shows), pct(prev.qualified, prev.shows), percent),
    salesCycle: metric(cur.salesCycleDays, prev.salesCycleDays, days, false),
    showRate: metric(rate(cur, cur.shows), rate(prev, prev.shows), percent),
    callsOnCalendar: metric(cur.callsOnCalendar, prev.callsOnCalendar, count),
    cashPerCall: metric(
      safeDiv(cur.cashCollected, cur.callsOnCalendar),
      safeDiv(prev.cashCollected, prev.callsOnCalendar),
      money,
    ),
    cashPerShow: metric(
      safeDiv(cur.cashCollected, cur.shows),
      safeDiv(prev.cashCollected, prev.shows),
      money,
    ),
    cancellations: metric(cur.cancellations, prev.cancellations, count, false),
    noShows: metric(cur.noShows, prev.noShows, count, false),
    closeRate: metric(pct(cur.closes, cur.shows), pct(prev.closes, prev.shows), percent),
    shows: metric(cur.shows, prev.shows, count),
    closes: metric(cur.closes, prev.closes, count),
    reschedules: metric(cur.reschedules, prev.reschedules, count, false),
    callsCreated: metric(cur.callsCreated, prev.callsCreated, count),
    rescheduleRate: metric(rate(cur, cur.reschedules), rate(prev, prev.reschedules), percent, false),
    callToClose: metric(rate(cur, cur.closes), rate(prev, prev.closes), percent),
    noShowRate: metric(rate(cur, cur.noShows), rate(prev, prev.noShows), percent, false),
    cancellationRate: metric(rate(cur, cur.cancellations), rate(prev, prev.cancellations), percent, false),
  }
}

function revenueBySource(calls: SalesCall[]): SourceRevenue[] {
  const map = new Map<string, SourceRevenue>()
  for (const c of calls) {
    const row = map.get(c.source) ?? { source: c.source, cashCollected: 0, calls: 0, closes: 0 }
    row.cashCollected += c.cash_collected
    row.calls++
    if (c.outcome === 'closed') row.closes++
    map.set(c.source, row)
  }
  return Array.from(map.values()).sort((a, b) => b.cashCollected - a.cashCollected)
}

/** Assemble the full dashboard payload for a period. `now` is injectable for tests. */
export function computeDashboard(period: PeriodKey, now = new Date()): DashboardMetrics {
  const r = resolveRange(period, now)
  const curCalls = getCallsInRange(r.start.toISOString(), r.end.toISOString())
  const prevCalls = getCallsInRange(r.prevStart.toISOString(), r.prevEnd.toISOString())

  const cur = computeTotals(
    curCalls,
    countCallsCreatedInRange(r.start.toISOString(), r.end.toISOString()),
  )
  const prev = computeTotals(
    prevCalls,
    countCallsCreatedInRange(r.prevStart.toISOString(), r.prevEnd.toISOString()),
  )

  return {
    period,
    periodLabel: PERIOD_LABELS[period],
    rangeLabel: r.rangeLabel,
    updatedAt: new Date().toISOString(),
    metrics: buildMetrics(cur, prev),
    revenueBySource: revenueBySource(curCalls),
    totalCalls: curCalls.length,
  }
}
