// ---------------------------------------------------------------------------
// Sales dashboard domain model
//
// The atomic record is a *call* (a booked sales appointment) pulled from the
// connected CRM. Every headline metric on the dashboard is derived from these
// rows — nothing is stored pre-aggregated, so the numbers can never drift out
// of sync with the underlying data.
// ---------------------------------------------------------------------------

/** Final disposition of a booked call. Mutually exclusive. */
export type CallOutcome =
  | 'closed' // showed up and bought
  | 'shown' // showed up, did not buy
  | 'no_show' // never joined
  | 'cancelled' // cancelled ahead of time
  | 'rescheduled' // moved to a later date
  | 'scheduled' // still upcoming / no outcome yet

export const OUTCOME_LABELS: Record<CallOutcome, string> = {
  closed: 'Closed',
  shown: 'Showed',
  no_show: 'No Show',
  cancelled: 'Cancelled',
  rescheduled: 'Rescheduled',
  scheduled: 'Scheduled',
}

/** A normalized call record. This is the shape the CRM connectors emit. */
export interface SalesCall {
  id: number
  /** Stable id from the source CRM, used to de-duplicate on re-ingest. */
  external_id: string
  /** Booking source — the "grouped by" dimension for revenue attribution. */
  source: string
  /** Person who booked the call. */
  setter: string
  /** Rep who ran the call. */
  closer: string
  /** ISO timestamp the call record was created (i.e. booked). */
  created_at: string
  /** ISO timestamp the call is/was scheduled for. Drives period bucketing. */
  scheduled_at: string
  outcome: CallOutcome
  /** Whether the prospect was qualified on the call. */
  qualified: boolean
  /** Cash collected on the call (0 when no payment). */
  cash_collected: number
  /** Whether a contract was signed. */
  contract_signed: boolean
  /** Which connector this row came from. */
  connector: string
}

/** The wire shape accepted by POST /api/sales/ingest (id/connector assigned server-side). */
export interface SalesCallInput {
  external_id: string
  source: string
  setter: string
  closer: string
  created_at: string
  scheduled_at: string
  outcome: CallOutcome
  qualified?: boolean
  cash_collected?: number
  contract_signed?: boolean
  connector?: string
}

// --- Time periods -----------------------------------------------------------

export type PeriodKey = 'today' | 'this_week' | 'this_month' | 'last_month'

export const PERIOD_LABELS: Record<PeriodKey, string> = {
  today: 'Today',
  this_week: 'This Week',
  this_month: 'This Month',
  last_month: 'Last Month',
}

// --- Computed metrics -------------------------------------------------------

/** A single headline metric with a period-over-period comparison. */
export interface Metric {
  /** Formatted for display (e.g. "$944,048", "71.2%", "0.7 days"). */
  value: string
  /** Raw numeric value for the current period. */
  raw: number
  /** Percentage change vs. the previous comparable period (null when N/A). */
  deltaPct: number | null
  /** Whether an increase is a good thing (drives green/red coloring). */
  higherIsBetter: boolean
}

export type MetricKey =
  | 'cashCollected'
  | 'contractsSigned'
  | 'qualifiedRate'
  | 'salesCycle'
  | 'showRate'
  | 'callsOnCalendar'
  | 'cashPerCall'
  | 'cashPerShow'
  | 'cancellations'
  | 'noShows'
  | 'closeRate'
  | 'shows'
  | 'closes'
  | 'reschedules'
  | 'callsCreated'
  | 'rescheduleRate'
  | 'callToClose'
  | 'noShowRate'
  | 'cancellationRate'

export interface SourceRevenue {
  source: string
  cashCollected: number
  calls: number
  closes: number
}

export interface DashboardMetrics {
  period: PeriodKey
  periodLabel: string
  /** Human-readable current range, e.g. "August 2026". */
  rangeLabel: string
  updatedAt: string
  metrics: Record<MetricKey, Metric>
  revenueBySource: SourceRevenue[]
  totalCalls: number
}
