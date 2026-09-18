'use client'

import { useEffect, useState } from 'react'
import type { Connector } from '@/lib/sales-db'

const STATUS_STYLE: Record<Connector['status'], string> = {
  connected: 'bg-emerald-50 text-emerald-700',
  syncing: 'bg-amber-50 text-amber-700',
  disconnected: 'bg-gray-100 text-gray-500',
}

export default function Integrations() {
  const [connectors, setConnectors] = useState<Connector[]>([])
  const [seeding, setSeeding] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  const refresh = () =>
    fetch('/api/sales/connectors', { cache: 'no-store' }).then((r) => r.json()).then(setConnectors)

  useEffect(() => {
    refresh()
  }, [])

  const toggle = async (c: Connector) => {
    const status = c.status === 'connected' ? 'disconnected' : 'connected'
    const res = await fetch('/api/sales/connectors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: c.id, status }),
    })
    setConnectors(await res.json())
  }

  const seed = async () => {
    setSeeding(true)
    setMsg(null)
    const res = await fetch('/api/sales/seed', { method: 'POST' })
    const body = await res.json()
    setMsg(`Loaded ${body.seeded} demo calls.`)
    await refresh()
    setSeeding(false)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Integrations</h1>
        <p className="mt-1 text-sm text-gray-500">
          Connect a CRM to sync calls, payments, and pipeline into a single clean dataset.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {connectors.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">{c.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${STATUS_STYLE[c.status]}`}
                >
                  {c.status}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-gray-400">
                {c.last_sync_at ? `Last sync ${new Date(c.last_sync_at).toLocaleString()}` : 'Never synced'}
              </p>
            </div>
            <button
              onClick={() => toggle(c)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                c.status === 'connected'
                  ? 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {c.status === 'connected' ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>

      {/* Demo + API reference */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-gray-900">Load demo data</h2>
        <p className="mt-1 text-sm text-gray-500">
          No CRM handy? Load a reproducible demo dataset spanning the last three months.
        </p>
        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={seed}
            disabled={seeding}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-60"
          >
            {seeding ? 'Loading…' : 'Load demo data'}
          </button>
          {msg && <span className="text-sm text-emerald-600">{msg}</span>}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="font-semibold text-gray-900">Push data via API</h2>
        <p className="mt-1 text-sm text-gray-500">
          Any CRM or middleware can POST normalized call records. Rows upsert on{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-xs">(connector, external_id)</code>, so
          re-syncing a window is safe.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-gray-900 p-4 text-xs leading-relaxed text-gray-100">
          <code>{`POST /api/sales/ingest
{
  "connector": "hubspot",
  "calls": [
    {
      "external_id": "deal_10432",
      "source": "Phone Setter",
      "setter": "Ava",
      "closer": "Dylan",
      "created_at": "2026-08-03T14:00:00Z",
      "scheduled_at": "2026-08-05T18:00:00Z",
      "outcome": "closed",
      "qualified": true,
      "cash_collected": 6000,
      "contract_signed": true
    }
  ]
}`}</code>
        </pre>
      </div>
    </div>
  )
}
