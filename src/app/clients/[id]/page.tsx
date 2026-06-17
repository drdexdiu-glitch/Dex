import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getClientById, getClientCheckins, getClientDexaScans,
  generateInsights, getHRZones, dexaPersonalization,
} from '@/lib/client-db'
import { PHASE_LABELS, PHASE_COLORS, STATUS_COLORS, CoachingInsight } from '@/types/clients'

export default function ClientPage({ params }: { params: { id: string } }) {
  const id = Number(params.id)
  const client = getClientById(id)
  if (!client) notFound()

  const checkins = getClientCheckins(id)
  const dexaScans = getClientDexaScans(id)
  const hrZones = getHRZones(id)
  const insights = generateInsights(client, checkins, dexaScans[0])
  const latest = checkins[0]
  const latestDexa = dexaScans[0]
  const weeksSinceStart = Math.floor(
    (Date.now() - new Date(client.start_date).getTime()) / (7 * 24 * 60 * 60 * 1000)
  )
  const dexa = latestDexa ? dexaPersonalization(client, latestDexa) : null

  const heightFt = Math.floor(client.height_inches / 12)
  const heightIn = client.height_inches % 12

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <a href="/clients" className="text-sm text-gray-400 hover:text-gray-600">← All clients</a>
        <div className="flex items-start justify-between mt-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{client.name}</h1>
            <p className="text-sm text-gray-500">{client.email} · {heightFt}&apos;{heightIn}&quot; · Age {client.age} · Week {weeksSinceStart + 1}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[client.status]}`}>{client.status}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PHASE_COLORS[client.phase]}`}>{PHASE_LABELS[client.phase]}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 flex-wrap">
        <Link href={`/clients/${id}/checkin`} className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
          + Weekly Check-In
        </Link>
        <Link href={`/clients/${id}/dexa`} className="border border-gray-300 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg hover:border-gray-500 transition-colors">
          + DEXA Scan
        </Link>
        <Link href={`/clients/${id}/dexa?tab=hr`} className="border border-gray-300 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg hover:border-gray-500 transition-colors">
          Set HR Zones
        </Link>
      </div>

      {/* AI Coaching Insights */}
      {insights.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span>Coaching Insights</span>
            <span className="text-xs font-normal text-gray-400">Auto-generated from check-in data</span>
          </h2>
          <div className="space-y-2">
            {insights.map((insight, i) => <InsightCard key={i} insight={insight} />)}
          </div>
        </div>
      )}

      {/* Current Targets */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h2 className="text-sm font-bold text-gray-900 mb-4">Current Targets</h2>
        <div className="grid grid-cols-2 gap-4">
          <MetricBox label="Daily Calories" value={client.calorie_target ? `${client.calorie_target.toLocaleString()} cal` : 'Not set'} sub={dexa ? `DEXA recommended: ${dexa.fatLossCalorieTarget?.toLocaleString() ?? '—'} cal` : undefined} />
          <MetricBox label="Daily Protein" value={client.protein_target ? `${client.protein_target}g` : 'Not set'} sub={dexa ? `DEXA recommended: ${dexa.proteinTarget}g` : undefined} />
          <MetricBox label="Training Days" value={`${client.training_days}×/week`} />
          <MetricBox label="Program Week" value={`Week ${weeksSinceStart + 1}`} sub={`Started ${new Date(client.start_date).toLocaleDateString()}`} />
        </div>
      </div>

      {/* Latest Check-In */}
      {latest ? (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-900">Latest Check-In</h2>
            <span className="text-xs text-gray-400">{new Date(latest.week_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <ScoreBox label="Weight" value={latest.weight_avg ? `${latest.weight_avg.toFixed(1)} lbs` : '—'} />
            <ScoreBox label="Training" value={latest.training_adherence != null ? `${latest.training_adherence}%` : '—'} alert={(latest.training_adherence ?? 100) < 70} />
            <ScoreBox label="Nutrition" value={latest.nutrition_adherence != null ? `${latest.nutrition_adherence}%` : '—'} alert={(latest.nutrition_adherence ?? 100) < 70} />
            <ScoreBox label="Energy" value={latest.energy_score != null ? `${latest.energy_score}/10` : '—'} alert={(latest.energy_score ?? 10) < 5} />
            <ScoreBox label="Stress" value={latest.stress_score != null ? `${latest.stress_score}/10` : '—'} alert={(latest.stress_score ?? 0) > 7} />
            <ScoreBox label="Sleep" value={latest.sleep_hours != null ? `${latest.sleep_hours}h` : '—'} alert={(latest.sleep_hours ?? 8) < 6.5} />
          </div>
          {latest.biggest_win && (
            <div className="bg-green-50 rounded-lg p-3 mb-2">
              <p className="text-xs font-semibold text-green-700 mb-1">Biggest Win</p>
              <p className="text-sm text-green-800">{latest.biggest_win}</p>
            </div>
          )}
          {latest.biggest_challenge && (
            <div className="bg-amber-50 rounded-lg p-3 mb-2">
              <p className="text-xs font-semibold text-amber-700 mb-1">Biggest Challenge</p>
              <p className="text-sm text-amber-800">{latest.biggest_challenge}</p>
            </div>
          )}
          {latest.coach_notes && (
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-500 mb-1">Coach Notes</p>
              <p className="text-sm text-gray-700">{latest.coach_notes}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-6 text-center">
          <p className="text-gray-500 text-sm">No check-ins yet.</p>
          <Link href={`/clients/${id}/checkin`} className="mt-2 inline-block text-sm text-gray-900 underline">
            Submit first check-in
          </Link>
        </div>
      )}

      {/* DEXA Summary */}
      {latestDexa && (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-900">DEXA Scan</h2>
            <span className="text-xs text-gray-400">{new Date(latestDexa.scan_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <ScoreBox label="Body Fat %" value={latestDexa.total_body_fat_pct ? `${latestDexa.total_body_fat_pct.toFixed(1)}%` : '—'} />
            <ScoreBox label="Lean Mass" value={latestDexa.lean_mass_lbs ? `${latestDexa.lean_mass_lbs.toFixed(1)} lbs` : '—'} />
            <ScoreBox label="Fat Mass" value={latestDexa.fat_mass_lbs ? `${latestDexa.fat_mass_lbs.toFixed(1)} lbs` : '—'} />
            <ScoreBox label="Visceral Fat" value={latestDexa.visceral_fat_mass_g ? `${latestDexa.visceral_fat_mass_g.toFixed(0)}g` : '—'} alert={latestDexa.visceral_fat_mass_g != null && latestDexa.visceral_fat_mass_g > 100} />
            <ScoreBox label="Android Fat" value={latestDexa.android_fat_pct ? `${latestDexa.android_fat_pct.toFixed(1)}%` : '—'} />
            <ScoreBox label="Est. RMR" value={latestDexa.resting_metabolic_rate ? `${latestDexa.resting_metabolic_rate.toLocaleString()} cal` : '—'} />
          </div>
          {dexa && (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-blue-700 mb-2">DEXA-Personalized Recommendations</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-blue-800">
                <p>→ Protein target: <strong>{dexa.proteinTarget}g/day</strong> (based on lean mass)</p>
                <p>→ Zone 2 cardio: <strong>{dexa.recommendedZone2Sessions}×/week</strong></p>
                {dexa.visceralFatStatus !== 'unknown' && (
                  <p>→ Visceral fat status: <strong className={dexa.visceralFatStatus === 'elevated' ? 'text-red-600' : ''}>{dexa.visceralFatStatus}</strong></p>
                )}
                {dexa.muscleImbalanceNote && <p>→ {dexa.muscleImbalanceNote}</p>}
              </div>
            </div>
          )}
          <Link href={`/clients/${id}/dexa`} className="mt-3 inline-block text-xs text-gray-500 hover:text-gray-700 underline">
            View all DEXA scans →
          </Link>
        </div>
      )}

      {/* HR Zones */}
      {hrZones && (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-bold text-gray-900 mb-4">HR Training Zones</h2>
          <div className="space-y-2">
            {[
              { zone: 'Zone 1', label: 'Recovery / Light', range: `${hrZones.zone1_min}–${hrZones.zone1_max} bpm`, color: 'bg-gray-100', detail: 'Active recovery, easy walks' },
              { zone: 'Zone 2', label: 'Aerobic / Fat Burn', range: `${hrZones.zone2_min}–${hrZones.zone2_max} bpm`, color: 'bg-blue-100', detail: 'The money zone — 3–4×/week for fat loss' },
              { zone: 'Zone 3', label: 'Aerobic Threshold', range: `${hrZones.zone3_min}–${hrZones.zone3_max} bpm`, color: 'bg-green-100', detail: 'Moderate effort — sustainable for 30–60 min' },
              { zone: 'Zone 4', label: 'Threshold', range: `${hrZones.zone4_min}–${hrZones.zone4_max} bpm`, color: 'bg-orange-100', detail: 'Hard — short intervals only' },
              { zone: 'Zone 5', label: 'VO2 Max', range: `${hrZones.zone5_min}–${hrZones.zone5_max} bpm`, color: 'bg-red-100', detail: 'Max effort — 30–60 sec bursts' },
            ].map(z => (
              <div key={z.zone} className={`flex items-center gap-3 rounded-lg p-3 ${z.color}`}>
                <span className="text-xs font-bold text-gray-600 w-16 shrink-0">{z.zone}</span>
                <span className="text-xs font-semibold text-gray-800 w-24 shrink-0">{z.range}</span>
                <span className="text-xs text-gray-600 flex-1">{z.label} — {z.detail}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">Max HR: {hrZones.max_hr} bpm{hrZones.resting_hr ? ` · Resting: ${hrZones.resting_hr} bpm (Karvonen method)` : ' (percentage method)'}</p>
        </div>
      )}

      {/* Check-in history */}
      {checkins.length > 1 && (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-bold text-gray-900 mb-4">Check-In History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-gray-400 border-b border-gray-100">
                  <th className="text-left pb-2 font-medium">Week</th>
                  <th className="text-right pb-2 font-medium">Weight</th>
                  <th className="text-right pb-2 font-medium">Training</th>
                  <th className="text-right pb-2 font-medium">Nutrition</th>
                  <th className="text-right pb-2 font-medium">Energy</th>
                  <th className="text-right pb-2 font-medium">Sleep</th>
                </tr>
              </thead>
              <tbody>
                {checkins.map((c) => (
                  <tr key={c.id} className="border-b border-gray-50">
                    <td className="py-2 text-gray-600">{new Date(c.week_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                    <td className="py-2 text-right text-gray-800">{c.weight_avg ? `${c.weight_avg.toFixed(1)}` : '—'}</td>
                    <td className={`py-2 text-right ${(c.training_adherence ?? 100) < 70 ? 'text-red-600 font-semibold' : 'text-gray-800'}`}>{c.training_adherence != null ? `${c.training_adherence}%` : '—'}</td>
                    <td className={`py-2 text-right ${(c.nutrition_adherence ?? 100) < 70 ? 'text-red-600 font-semibold' : 'text-gray-800'}`}>{c.nutrition_adherence != null ? `${c.nutrition_adherence}%` : '—'}</td>
                    <td className={`py-2 text-right ${(c.energy_score ?? 10) < 5 ? 'text-red-600 font-semibold' : 'text-gray-800'}`}>{c.energy_score != null ? `${c.energy_score}/10` : '—'}</td>
                    <td className={`py-2 text-right ${(c.sleep_hours ?? 8) < 6.5 ? 'text-red-600 font-semibold' : 'text-gray-800'}`}>{c.sleep_hours != null ? `${c.sleep_hours}h` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Notes */}
      {client.notes && (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-bold text-gray-900 mb-2">Intake Notes</h2>
          <p className="text-sm text-gray-600 whitespace-pre-wrap">{client.notes}</p>
        </div>
      )}
    </div>
  )
}

/* ─── Sub-components ─── */

function InsightCard({ insight }: { insight: CoachingInsight }) {
  const styles: Record<string, string> = {
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    alert: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  }
  const icons: Record<string, string> = { success: '✓', warning: '⚠', alert: '!', info: 'i' }
  return (
    <div className={`border rounded-lg p-3 ${styles[insight.type]}`}>
      <div className="flex items-start gap-2">
        <span className="text-xs font-bold w-4 shrink-0 mt-0.5">{icons[insight.type]}</span>
        <div>
          <p className="text-xs font-semibold">{insight.title}</p>
          <p className="text-xs mt-0.5 opacity-80">{insight.detail}</p>
          {insight.action && <p className="text-xs mt-1 font-medium">→ {insight.action}</p>}
        </div>
      </div>
    </div>
  )
}

function MetricBox({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-base font-bold text-gray-900 mt-0.5">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  )
}

function ScoreBox({ label, value, alert = false }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className={`rounded-lg p-3 ${alert ? 'bg-red-50' : 'bg-gray-50'}`}>
      <p className="text-xs text-gray-400">{label}</p>
      <p className={`text-sm font-bold mt-0.5 ${alert ? 'text-red-600' : 'text-gray-900'}`}>{value}</p>
    </div>
  )
}
