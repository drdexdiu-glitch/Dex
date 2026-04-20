import { NextRequest, NextResponse } from 'next/server'
import { getAllEntries, createEntry } from '@/lib/db'
import { EntryInput } from '@/types'

export function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get('category') ?? undefined
  const entries = getAllEntries(category)
  return NextResponse.json(entries)
}

export async function POST(request: NextRequest) {
  const body: EntryInput = await request.json()

  if (!body.category || !body.title || !body.content) {
    return NextResponse.json({ error: 'category, title, and content are required' }, { status: 400 })
  }

  const entry = createEntry({
    category: body.category,
    title: body.title.trim(),
    content: body.content.trim(),
    tags: Array.isArray(body.tags) ? body.tags.filter(Boolean) : [],
  })
  return NextResponse.json(entry, { status: 201 })
}
