import { NextRequest, NextResponse } from 'next/server'
import { getClientCheckins, createCheckin } from '@/lib/client-db'

export function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const checkins = getClientCheckins(Number(params.id))
  return NextResponse.json(checkins)
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const checkin = createCheckin({ ...body, client_id: Number(params.id) })
  return NextResponse.json(checkin, { status: 201 })
}
