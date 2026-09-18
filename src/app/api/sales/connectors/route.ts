import { NextRequest, NextResponse } from 'next/server'
import { getConnectors, setConnectorStatus } from '@/lib/sales-db'

export function GET() {
  return NextResponse.json(getConnectors())
}

/** Toggle a connector's status. Body: { id, status }. */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  if (!body?.id || !body?.status) {
    return NextResponse.json({ error: 'id and status are required' }, { status: 400 })
  }
  if (!['connected', 'syncing', 'disconnected'].includes(body.status)) {
    return NextResponse.json({ error: 'invalid status' }, { status: 400 })
  }
  setConnectorStatus(body.id, body.status)
  return NextResponse.json(getConnectors())
}
