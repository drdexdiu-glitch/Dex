import { NextRequest, NextResponse } from 'next/server'
import { getAllClients, createClient } from '@/lib/client-db'

export function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get('status') ?? undefined
  const clients = getAllClients(status)
  return NextResponse.json(clients)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const client = createClient(body)
  return NextResponse.json(client, { status: 201 })
}
