import Link from 'next/link'
import { getAllClients, getClientCheckins, generateInsights, getClientDexaScans } from '@/lib/client-db'
import { PHASE_COLORS, PHASE_LABELS, STATUS_COLORS } from '@/types/clients'

export default function ClientsPage() {
  const clients = getAllClients()

  const clientData = clients.map((client) => {
    const checkins = getClientCheckins(client.id)
    const dexaScans = getClientDexaScans(client.id)
    const insights = generateInsights(client, checkins, dexaScans[0])
    const latest = checkins[0]
    const alerts = insights.filter(i => i.type === 'alert').length
    const warnings = insights.filter(i => i.type === 'warning').length
    const weeksSinceStart = Math.floor(
      (Date.now() - new Date(client.start_date).getTime()) / (7 * 24 * 60 * 60 * 1000)
    )
    return { client, latest, alerts, warnings, weeksSinceStart, checkins }
  })

  const activeCount = clients.filter(c => c.status === 'active').length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Client Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">{activeCount} active client{activeCount !== 1 ? 's' : ''} · Men&apos;s Division</p>
        </div>
        <div className="flex gap-2">
          <Link href="/sop" className="text-sm border border-gray-300 text-gray-600 px-4 py-2 rounded-md hover:border-gray-400 transition-colors">
            View SOP
          </Link>
          <Link href="/clients/new" className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-gray-700 transition-colors">
            + Add Client
          </Link>
        </div>
      </div>

      {/* Status summary bar */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Active', count: clients.filter(c => c.status === 'active').length, color: 'text-green-700 bg-green-50 border-green-200' },
          { label: 'Need Attention', count: clientData.filter(d => d.alerts > 0 || d.warnings > 0).length, color: 'text-amber-700 bg-amber-50 border-amber-200' },
          { label: 'On Track', count: clientData.filter(d => d.alerts === 0 && d.warnings === 0 && d.checkins.length > 0).length, color: 'text-blue-700 bg-blue-50 border-blue-200' },
        ].map(stat => (
          <div key={stat.label} className={`border rounded-lg p-3 ${stat.color}`}>
            <p className="text-2xl font-bold">{stat.count}</p>
            <p className="text-xs font-medium mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {clients.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">💪</p>
          <p className="font-medium text-gray-600">No clients yet</p>
          <p className="text-sm mt-1">Add your first men&apos;s division client to get started.</p>
          <Link href="/clients/new" className="mt-4 inline-block text-sm text-gray-900 underline">
            Add first client
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {clientData.map(({ client, latest, alerts, warnings, weeksSinceStart }) => {
            const statusDot = alerts > 0 ? 'bg-red-500' : warnings > 0 ? 'bg-amber-400' : latest ? 'bg-green-500' : 'bg-gray-300'
            return (
              <Link key={client.id} href={`/clients/${client.id}`} className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-400 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1 ${statusDot}`} title={alerts > 0 ? 'Needs intervention' : warnings > 0 ? 'Needs attention' : 'On track'} />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">{client.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[client.status]}`}>{client.status}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{client.email} · Week {weeksSinceStart + 1}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PHASE_COLORS[client.phase]}`}>
                      {PHASE_LABELS[client.phase]}
                    </span>
                    {alerts > 0 && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">
                        {alerts} alert{alerts > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>

                {latest && (
                  <div className="mt-3 grid grid-cols-4 gap-3 pl-5">
                    {[
                      { label: 'Weight', value: latest.weight_avg ? `${latest.weight_avg.toFixed(1)} lbs` : '—' },
                      { label: 'Training', value: latest.training_adherence != null ? `${latest.training_adherence}%` : '—', color: (latest.training_adherence ?? 100) < 70 ? 'text-red-600' : 'text-gray-900' },
                      { label: 'Nutrition', value: latest.nutrition_adherence != null ? `${latest.nutrition_adherence}%` : '—', color: (latest.nutrition_adherence ?? 100) < 70 ? 'text-red-600' : 'text-gray-900' },
                      { label: 'Energy', value: latest.energy_score != null ? `${latest.energy_score}/10` : '—', color: (latest.energy_score ?? 10) < 5 ? 'text-red-600' : 'text-gray-900' },
                    ].map(m => (
                      <div key={m.label}>
                        <p className="text-xs text-gray-400">{m.label}</p>
                        <p className={`text-sm font-semibold ${m.color ?? 'text-gray-900'}`}>{m.value}</p>
                      </div>
                    ))}
                  </div>
                )}
                {!latest && (
                  <p className="text-xs text-gray-400 mt-2 pl-5">No check-ins yet — prompt first check-in</p>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
