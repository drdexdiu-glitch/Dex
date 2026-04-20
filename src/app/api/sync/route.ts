import { NextResponse } from 'next/server'
import { syncClaudeMd } from '@/lib/claude-sync'

export function POST() {
  syncClaudeMd()
  return NextResponse.json({ success: true })
}
