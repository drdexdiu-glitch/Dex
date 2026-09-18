import { NextResponse } from 'next/server'
import { clearCalls, ingestCalls, setConnectorStatus } from '@/lib/sales-db'
import { generateDemoData } from '@/lib/sales-seed'

/**
 * Load a reproducible demo dataset. Clears existing calls first so repeated
 * seeding stays idempotent. Marks the HubSpot connector as "connected" so the
 * Integrations view reflects an active sync.
 */
export async function POST() {
  clearCalls()
  const demo = generateDemoData()
  const written = ingestCalls(demo, 'demo')
  setConnectorStatus('hubspot', 'connected')
  return NextResponse.json({ seeded: written }, { status: 201 })
}
