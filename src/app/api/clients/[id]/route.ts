import { NextRequest, NextResponse } from 'next/server'
import { getClientById, updateClient, deleteClient } from '@/lib/client-db'

export function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const client = getClientById(Number(params.id))
  if (!client) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(client)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const client = updateClient(Number(params.id), body)
  if (!client) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(client)
}

export function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  const ok = deleteClient(Number(params.id))
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Not found' }, { status: 404 })
}
