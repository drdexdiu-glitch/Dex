import { NextRequest, NextResponse } from 'next/server'
import { getGhlConfig, testConnection, getContacts, GhlError } from '@/lib/ghl'

/**
 * GET /api/ghl              -> tests the GoHighLevel connection
 * GET /api/ghl?action=contacts&limit=20 -> returns contacts from your location
 */
export async function GET(request: NextRequest) {
  const action = request.nextUrl.searchParams.get('action') ?? 'test'

  try {
    const config = getGhlConfig()

    if (action === 'contacts') {
      const limit = Number(request.nextUrl.searchParams.get('limit') ?? '20')
      const contacts = await getContacts(config, Number.isFinite(limit) ? limit : 20)
      return NextResponse.json({ connected: true, count: contacts.length, contacts })
    }

    const location = await testConnection(config)
    return NextResponse.json({
      connected: true,
      location,
      message: `Connected to GoHighLevel location "${location.name ?? location.locationId}".`,
    })
  } catch (err) {
    if (err instanceof GhlError) {
      // 400 for "not configured", otherwise pass through the upstream status.
      const status = err.status ?? 400
      return NextResponse.json({ connected: false, error: err.message }, { status })
    }
    return NextResponse.json(
      { connected: false, error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
