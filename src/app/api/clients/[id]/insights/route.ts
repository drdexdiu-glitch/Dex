import { NextRequest, NextResponse } from 'next/server'
import { getClientById, getClientCheckins, getClientDexaScans, generateInsights } from '@/lib/client-db'

export function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id)
  const client = getClientById(id)
  if (!client) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const checkins = getClientCheckins(id)
  const dexaScans = getClientDexaScans(id)
  const insights = generateInsights(client, checkins, dexaScans[0])
  return NextResponse.json(insights)
}
