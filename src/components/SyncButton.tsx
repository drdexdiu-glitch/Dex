'use client'

import { useState } from 'react'

export default function SyncButton() {
  const [status, setStatus] = useState<'idle' | 'syncing' | 'done' | 'error'>('idle')

  async function handleSync() {
    setStatus('syncing')
    try {
      const res = await fetch('/api/sync', { method: 'POST' })
      if (!res.ok) throw new Error()
      setStatus('done')
      setTimeout(() => setStatus('idle'), 3000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <button
      onClick={handleSync}
      disabled={status === 'syncing'}
      className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 transition-colors"
    >
      {status === 'syncing' && <span className="animate-spin">⟳</span>}
      {status === 'done' && <span className="text-green-600">✓</span>}
      {status === 'error' && <span className="text-red-600">✗</span>}
      {status === 'idle' && <span>⟳</span>}
      {status === 'syncing' ? 'Syncing…' : status === 'done' ? 'Synced to Claude!' : status === 'error' ? 'Sync failed' : 'Sync to Claude'}
    </button>
  )
}
