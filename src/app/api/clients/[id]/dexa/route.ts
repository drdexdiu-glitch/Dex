import { NextRequest, NextResponse } from 'next/server'
import { getClientDexaScans, createDexaScan, upsertHRZones, getHRZones } from '@/lib/client-db'

export function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const type = req.nextUrl.searchParams.get('type')
  if (type === 'hr') {
    const zones = getHRZones(Number(params.id))
    return NextResponse.json(zones ?? null)
  }
  const scans = getClientDexaScans(Number(params.id))
  return NextResponse.json(scans)
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const clientId = Number(params.id)
  if (body.type === 'hr') {
    const zones = upsertHRZones(clientId, body.max_hr, body.resting_hr)
    return NextResponse.json(zones, { status: 201 })
  }
  const scan = createDexaScan({ ...body, client_id: clientId })
  return NextResponse.json(scan, { status: 201 })
}
