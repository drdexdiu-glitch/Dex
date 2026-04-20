import { NextRequest, NextResponse } from 'next/server'
import { getEntryById, updateEntry, deleteEntry } from '@/lib/db'
import { EntryInput } from '@/types'

type Params = { params: { id: string } }

export function GET(_req: NextRequest, { params }: Params) {
  const entry = getEntryById(Number(params.id))
  if (!entry) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(entry)
}

export async function PUT(request: NextRequest, { params }: Params) {
  const body: Partial<EntryInput> = await request.json()
  const entry = updateEntry(Number(params.id), {
    ...body,
    title: body.title?.trim(),
    content: body.content?.trim(),
    tags: Array.isArray(body.tags) ? body.tags.filter(Boolean) : undefined,
  })
  if (!entry) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(entry)
}

export function DELETE(_req: NextRequest, { params }: Params) {
  const deleted = deleteEntry(Number(params.id))
  if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ success: true })
}
