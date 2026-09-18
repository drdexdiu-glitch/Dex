'use client'

import { useEffect, useState } from 'react'
import { DashboardMetrics, PERIOD_LABELS, PeriodKey } from '@/types/sales'
import { assignColors } from '@/lib/sales-colors'

const PERIODS: PeriodKey[] = ['today', 'this_week', 'this_month', 'last_month']
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

export default function SourcePerformance() {
  const [period, setPeriod] = useState<PeriodKey>('last_month')
  const [data, setData] = useState<DashboardMetrics | null>(null)

  useEffect(() => {
    fetch(`/api/sales/metrics?period=${period}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then(setData)
  }, [period])

  const rows = data?.revenueBySource ?? []
  const colors = assignColors(rows.map((r) => r.source))
  const totalCash = rows.reduce((s, r) => s + r.cashCollected, 0)

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Source Performance</h1>
          <p className="mt-1 text-sm text-gray-500">
            Revenue and conversion broken out by booking source.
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

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3 font-semibold">Source</th>
              <th className="px-4 py-3 text-right font-semibold">Cash</th>
              <th className="px-4 py-3 text-right font-semibold">% of Total</th>
              <th className="px-4 py-3 text-right font-semibold">Calls</th>
              <th className="px-4 py-3 text-right font-semibold">Closes</th>
              <th className="px-4 py-3 text-right font-semibold">Close Rate</th>
              <th className="px-4 py-3 text-right font-semibold">Cash / Call</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  No data for this period.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.source} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: colors[r.source] }}
                        aria-hidden
                      />
                      <span className="font-medium text-gray-900">{r.source}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums font-medium text-gray-900">
                    {money(r.cashCollected)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-gray-500">
                    {totalCash === 0 ? '—' : `${((r.cashCollected / totalCash) * 100).toFixed(1)}%`}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-gray-600">{r.calls}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-gray-600">{r.closes}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-gray-600">
                    {r.calls === 0 ? '—' : `${((r.closes / r.calls) * 100).toFixed(1)}%`}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-gray-600">
                    {r.calls === 0 ? '—' : money(r.cashCollected / r.calls)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="border-t border-gray-200 bg-gray-50 font-semibold text-gray-900">
                <td className="px-4 py-3">Total</td>
                <td className="px-4 py-3 text-right tabular-nums">{money(totalCash)}</td>
                <td className="px-4 py-3 text-right tabular-nums">100%</td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {rows.reduce((s, r) => s + r.calls, 0)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {rows.reduce((s, r) => s + r.closes, 0)}
                </td>
                <td className="px-4 py-3 text-right" />
                <td className="px-4 py-3 text-right" />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  )
}
