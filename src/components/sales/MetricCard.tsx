import { Metric } from '@/types/sales'

interface Props {
  label: string
  metric: Metric
  comparisonLabel: string
  tooltip?: string
}

/** A KPI tile: headline value + period-over-period delta pill. */
export default function MetricCard({ label, metric, comparisonLabel, tooltip }: Props) {
  const { deltaPct, higherIsBetter } = metric
  const hasDelta = deltaPct !== null
  const up = (deltaPct ?? 0) >= 0
  // A "good" move is up when higher-is-better, else down.
  const good = hasDelta && (up === higherIsBetter)

  const tone = !hasDelta
    ? 'bg-gray-50 text-gray-500'
    : good
      ? 'bg-emerald-50 text-emerald-700'
      : 'bg-rose-50 text-rose-700'

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <p
        className="text-[11px] font-semibold uppercase tracking-wider text-gray-500"
        title={tooltip}
      >
        {label}
      </p>
      <p className="mt-2 text-2xl font-bold tabular-nums text-gray-900">{metric.value}</p>
      <div className="mt-2 flex items-center gap-1.5">
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${tone}`}
        >
          {hasDelta ? (
            <>
              <span aria-hidden>{up ? '▲' : '▼'}</span>
              {Math.abs(deltaPct as number).toFixed(1)}%
            </>
          ) : (
            'n/a'
          )}
        </span>
        <span className="text-[11px] text-gray-400">{comparisonLabel}</span>
      </div>
    </div>
  )
}
