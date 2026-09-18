import { SourceRevenue } from '@/types/sales'
import { assignColors } from '@/lib/sales-colors'

interface Props {
  data: SourceRevenue[]
  total: number
}

const CENTER = 100
const OUTER = 82
const INNER = 54

function polar(angleDeg: number, r: number): [number, number] {
  const a = ((angleDeg - 90) * Math.PI) / 180
  return [CENTER + r * Math.cos(a), CENTER + r * Math.sin(a)]
}

/** Ring-slice path from `start`→`end` degrees between the inner and outer radii. */
function arc(start: number, end: number): string {
  const [ox1, oy1] = polar(start, OUTER)
  const [ox2, oy2] = polar(end, OUTER)
  const [ix2, iy2] = polar(end, INNER)
  const [ix1, iy1] = polar(start, INNER)
  const large = end - start > 180 ? 1 : 0
  return [
    `M ${ox1} ${oy1}`,
    `A ${OUTER} ${OUTER} 0 ${large} 1 ${ox2} ${oy2}`,
    `L ${ix2} ${iy2}`,
    `A ${INNER} ${INNER} 0 ${large} 0 ${ix1} ${iy1}`,
    'Z',
  ].join(' ')
}

const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US')

/**
 * Revenue-by-source donut. Direct value labels + a legend carry identity, so
 * the palette's below-3:1 fills never rely on color alone (relief rule).
 */
export default function DonutChart({ data, total }: Props) {
  const colors = assignColors(data.map((d) => d.source))
  const grand = data.reduce((s, d) => s + d.cashCollected, 0)

  let cursor = 0
  const segments = data
    .filter((d) => d.cashCollected > 0)
    .map((d) => {
      const frac = grand === 0 ? 0 : d.cashCollected / grand
      const start = cursor * 360
      cursor += frac
      const end = cursor * 360
      // A 2px surface gap between fills; skip the gap on a full-circle single slice.
      const gap = end - start >= 359.9 ? 0 : 1.2
      return { ...d, start, end: Math.max(start, end - gap), frac, color: colors[d.source] }
    })

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <div className="relative shrink-0">
        <svg viewBox="0 0 200 200" className="h-52 w-52" role="img" aria-label="Revenue by source">
          {segments.length === 0 ? (
            <circle cx={CENTER} cy={CENTER} r={(OUTER + INNER) / 2} fill="none" stroke="#e5e7eb" strokeWidth={OUTER - INNER} />
          ) : (
            segments.map((s) => (
              <path key={s.source} d={arc(s.start, s.end)} fill={s.color}>
                <title>{`${s.source}: ${money(s.cashCollected)} (${(s.frac * 100).toFixed(1)}%)`}</title>
              </path>
            ))
          )}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] uppercase tracking-wider text-gray-400">Total</span>
          <span className="text-xl font-bold tabular-nums text-gray-900">{money(total)}</span>
        </div>
      </div>

      <ul className="w-full space-y-1.5 text-sm">
        {data.map((d) => (
          <li key={d.source} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: colors[d.source] }}
              aria-hidden
            />
            <span className="min-w-0 flex-1 truncate text-gray-600">{d.source}</span>
            <span className="tabular-nums font-medium text-gray-900">{money(d.cashCollected)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
