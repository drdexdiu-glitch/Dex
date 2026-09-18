import { NextRequest, NextResponse } from 'next/server'
import { ingestCalls } from '@/lib/sales-db'
import { SalesCallInput } from '@/types/sales'

const REQUIRED: (keyof SalesCallInput)[] = [
  'external_id',
  'created_at',
  'scheduled_at',
  'outcome',
]

/**
 * CRM ingestion endpoint. A connector POSTs normalized call records here; rows
 * are upserted on (connector, external_id) so re-syncing a window is idempotent.
 *
 * Body: { connector?: string, calls: SalesCallInput[] }
 */
export async function POST(request: NextRequest) {
  let body: { connector?: string; calls?: SalesCallInput[] }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid JSON body' }, { status: 400 })
  }

  const calls = body.calls
  if (!Array.isArray(calls) || calls.length === 0) {
    return NextResponse.json({ error: 'body.calls must be a non-empty array' }, { status: 400 })
  }

  for (let i = 0; i < calls.length; i++) {
    const call = calls[i]
    for (const field of REQUIRED) {
      if (call[field] === undefined || call[field] === null || call[field] === '') {
        return NextResponse.json(
          { error: `calls[${i}] is missing required field "${field}"` },
          { status: 400 },
        )
      }
    }
  }

  const written = ingestCalls(calls, body.connector ?? 'manual')
  return NextResponse.json({ ingested: written }, { status: 201 })
}
