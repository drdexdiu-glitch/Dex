'use client'

import { useCallback, useEffect, useState } from 'react'
import { DashboardMetrics, MetricKey, PERIOD_LABELS, PeriodKey } from '@/types/sales'
import MetricCard from '@/components/sales/MetricCard'
import DonutChart from '@/components/sales/DonutChart'

const PERIODS: PeriodKey[] = ['today', 'this_week', 'this_month', 'last_month']

// Display order + labels + formula tooltips, mirroring the reference dashboard.
const METRIC_DEFS: { key: MetricKey; label: string; tooltip: string }[] = [
  { key: 'cashCollected', label: 'Cash Collected', tooltip: 'Sum of cash collected across all calls in the period.' },
  { key: 'closes', label: 'Closes', tooltip: 'Calls that resulted in a purchase.' },
  { key: 'closeRate', label: 'Close Rate', tooltip: 'Closes ÷ shows.' },
  { key: 'shows', label: 'Shows', tooltip: 'Calls where the prospect showed up (closed or shown).' },
  { key: 'showRate', label: 'Show Rate', tooltip: 'Shows ÷ calls on calendar.' },
  { key: 'callsOnCalendar', label: 'Calls on Calendar', tooltip: 'Calls scheduled within the period.' },
  { key: 'callsCreated', label: 'Calls Created', tooltip: 'Calls booked within the period.' },
  { key: 'callToClose', label: 'Call to Close %', tooltip: 'Closes ÷ calls on calendar.' },
  { key: 'cashPerCall', label: 'Cash / Call', tooltip: 'Cash collected ÷ calls on calendar.' },
  { key: 'cashPerShow', label: 'Cash / Show', tooltip: 'Cash collected ÷ shows.' },
  { key: 'qualifiedRate', label: 'Qualified Rate', tooltip: 'Qualified prospects ÷ shows.' },
  { key: 'salesCycle', label: 'Sales Cycle', tooltip: 'Average days from booking to a closed call.' },
  { key: 'contractsSigned', label: 'Contracts Signed', tooltip: 'Calls with a signed contract.' },
  { key: 'reschedules', label: 'Reschedules', tooltip: 'Calls moved to a later date.' },
  { key: 'rescheduleRate', label: 'Reschedule Rate', tooltip: 'Reschedules ÷ calls on calendar.' },
  { key: 'noShows', label: 'No Shows', tooltip: 'Calls where the prospect never joined.' },
  { key: 'noShowRate', label: 'No Show Rate', tooltip: 'No shows ÷ calls on calendar.' },
  { key: 'cancellations', label: 'Cancellations', tooltip: 'Calls cancelled ahead of time.' },
  { key: 'cancellationRate', label: 'Cancellation Rate', tooltip: 'Cancellations ÷ calls on calendar.' },
]

export default function SalesDashboard() {
  const [period, setPeriod] = useState<PeriodKey>('last_month')
  const [data, setData] = useState<DashboardMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)

  const load = useCallback(async (p: PeriodKey) => {
    setLoading(true)
    const res = await fetch(`/api/sales/metrics?period=${p}`, { cache: 'no-store' })
    setData(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => {
    load(period)
  }, [period, load])

  const seed = async () => {
    setSeeding(true)
    await fetch('/api/sales/seed', { method: 'POST' })
    await load(period)
    setSeeding(false)
  }

  const empty = data !== null && data.totalCalls === 0 && data.metrics.callsCreated.raw === 0
  const comparison =
    period === 'last_month' || period === 'this_month'
      ? 'vs. prior month'
      : period === 'this_week'
        ? 'vs. prior week'
        : 'vs. prior day'

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            {data ? (
              <>
                <span className="font-medium text-indigo-600">{PERIOD_LABELS[period]}</span>
                {' · '}
                {data.rangeLabel}
                {' · '}Updated {new Date(data.updatedAt).toLocaleTimeString()}
              </>
            ) : (
              'Loading…'
            )}
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                period === p ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {PERIOD_LABELS[p]}
            </button>
          ))}
        </div>
      </div>

      {empty ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
          <p className="text-4xl">📊</p>
          <p className="mt-3 font-semibold text-gray-800">No CRM data yet</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-gray-500">
            Connect a CRM under <span className="font-medium">Integrations</span>, or load a
            reproducible demo dataset to explore the dashboard.
          </p>
          <button
            onClick={seed}
            disabled={seeding}
            className="mt-5 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {seeding ? 'Loading demo data…' : 'Load demo data'}
          </button>
        </div>
      ) : (
        <div className={loading ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
          {/* KPI grid */}
          <section className="mb-8">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Key Metrics
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {data &&
                METRIC_DEFS.map((def) => (
                  <MetricCard
                    key={def.key}
                    label={def.label}
                    metric={data.metrics[def.key]}
                    comparisonLabel={comparison}
                    tooltip={def.tooltip}
                  />
                ))}
            </div>
          </section>

          {/* Revenue by source */}
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="font-semibold text-gray-900">Revenue by Source</h2>
              <p className="text-xs text-gray-500">Grouped by booking source · {data?.periodLabel}</p>
            </div>
            {data && <DonutChart data={data.revenueBySource} total={data.metrics.cashCollected.raw} />}
          </section>
        </div>
      )}
    </div>
  )
}
