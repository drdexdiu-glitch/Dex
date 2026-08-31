/**
 * GoHighLevel (LeadConnector) API client.
 *
 * Auth uses a Private Integration Token. Create one in GoHighLevel under
 * Settings -> Private Integrations, grant it the scopes you need (at least
 * `contacts.readonly`), and copy the token. Your Location ID lives under
 * Settings -> Business Profile.
 *
 * Configure via environment variables (see .env.example):
 *   GHL_API_TOKEN   - the Private Integration Token (Bearer token)
 *   GHL_LOCATION_ID - the sub-account / location the token operates on
 */

const GHL_BASE_URL = 'https://services.leadconnectorhq.com'
// GoHighLevel pins its v2 API behind a required date-stamped Version header.
const GHL_API_VERSION = '2021-07-28'

export interface GhlConfig {
  token: string
  locationId: string
}

export interface GhlContact {
  id: string
  firstName?: string
  lastName?: string
  name?: string
  email?: string
  phone?: string
  tags?: string[]
  dateAdded?: string
}

export class GhlError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message)
    this.name = 'GhlError'
  }
}

/**
 * Reads GHL credentials from the environment. Throws a descriptive GhlError
 * when either value is missing so the calling route can surface a clear
 * "not configured yet" message instead of a generic 500.
 */
export function getGhlConfig(): GhlConfig {
  const token = process.env.GHL_API_TOKEN
  const locationId = process.env.GHL_LOCATION_ID

  const missing: string[] = []
  if (!token) missing.push('GHL_API_TOKEN')
  if (!locationId) missing.push('GHL_LOCATION_ID')

  if (missing.length > 0) {
    throw new GhlError(
      `GoHighLevel is not configured. Set ${missing.join(' and ')} in your .env file.`
    )
  }

  return { token: token!, locationId: locationId! }
}

async function ghlFetch<T>(
  config: GhlConfig,
  path: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(GHL_BASE_URL + path)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  let res: Response
  try {
    res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${config.token}`,
        Version: GHL_API_VERSION,
        Accept: 'application/json',
      },
      cache: 'no-store',
    })
  } catch (err) {
    throw new GhlError(
      `Could not reach GoHighLevel: ${err instanceof Error ? err.message : String(err)}`
    )
  }

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    const hint =
      res.status === 401
        ? ' (check that GHL_API_TOKEN is valid and has the right scopes)'
        : res.status === 403
          ? ' (the token is missing a required scope for this endpoint)'
          : ''
    throw new GhlError(
      `GoHighLevel API error ${res.status}${hint}: ${body.slice(0, 300)}`,
      res.status
    )
  }

  return res.json() as Promise<T>
}

/**
 * Verifies the credentials by fetching the location. Returns the location's
 * name on success; throws GhlError on any failure.
 */
export async function testConnection(config: GhlConfig): Promise<{ locationId: string; name?: string }> {
  const data = await ghlFetch<{ location?: { id: string; name?: string } }>(
    config,
    `/locations/${config.locationId}`
  )
  return {
    locationId: data.location?.id ?? config.locationId,
    name: data.location?.name,
  }
}

/**
 * Fetches contacts for the configured location. `limit` is capped by GHL
 * (max 100 per page); this returns the first page only.
 */
export async function getContacts(config: GhlConfig, limit = 20): Promise<GhlContact[]> {
  const data = await ghlFetch<{ contacts?: GhlContact[] }>(config, '/contacts/', {
    locationId: config.locationId,
    limit: String(Math.min(Math.max(limit, 1), 100)),
  })
  return data.contacts ?? []
}
