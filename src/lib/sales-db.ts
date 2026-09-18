import Database from 'better-sqlite3'
import path from 'path'
import { SalesCall, SalesCallInput } from '@/types/sales'

const DB_PATH = path.join(process.cwd(), 'dex.db')

let db: Database.Database

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH)
    db.pragma('journal_mode = WAL')
    db.exec(`
      CREATE TABLE IF NOT EXISTS sales_calls (
        id              INTEGER PRIMARY KEY AUTOINCREMENT,
        external_id     TEXT NOT NULL,
        source          TEXT NOT NULL DEFAULT 'Unmatched or Unlinked Cash',
        setter          TEXT NOT NULL DEFAULT 'Unknown',
        closer          TEXT NOT NULL DEFAULT 'Unknown',
        created_at      TEXT NOT NULL,
        scheduled_at    TEXT NOT NULL,
        outcome         TEXT NOT NULL CHECK(outcome IN
                          ('closed','shown','no_show','cancelled','rescheduled','scheduled')),
        qualified       INTEGER NOT NULL DEFAULT 0,
        cash_collected  REAL NOT NULL DEFAULT 0,
        contract_signed INTEGER NOT NULL DEFAULT 0,
        connector       TEXT NOT NULL DEFAULT 'manual',
        UNIQUE(connector, external_id)
      );
      CREATE INDEX IF NOT EXISTS idx_sales_scheduled ON sales_calls(scheduled_at);
      CREATE INDEX IF NOT EXISTS idx_sales_created ON sales_calls(created_at);

      CREATE TABLE IF NOT EXISTS sales_connectors (
        id           TEXT PRIMARY KEY,
        name         TEXT NOT NULL,
        provider     TEXT NOT NULL,
        status       TEXT NOT NULL DEFAULT 'disconnected',
        last_sync_at TEXT
      );
    `)
  }
  return db
}

function parseCall(row: Record<string, unknown>): SalesCall {
  return {
    id: row.id as number,
    external_id: row.external_id as string,
    source: row.source as string,
    setter: row.setter as string,
    closer: row.closer as string,
    created_at: row.created_at as string,
    scheduled_at: row.scheduled_at as string,
    outcome: row.outcome as SalesCall['outcome'],
    qualified: Boolean(row.qualified),
    cash_collected: row.cash_collected as number,
    contract_signed: Boolean(row.contract_signed),
    connector: row.connector as string,
  }
}

/**
 * Return every call whose scheduled date falls in [start, end).
 * Bounds are ISO strings; the half-open interval keeps period edges clean.
 */
export function getCallsInRange(startISO: string, endISO: string): SalesCall[] {
  const db = getDb()
  const rows = db
    .prepare(
      'SELECT * FROM sales_calls WHERE scheduled_at >= ? AND scheduled_at < ? ORDER BY scheduled_at',
    )
    .all(startISO, endISO) as Record<string, unknown>[]
  return rows.map(parseCall)
}

/** Count calls created (booked) in [start, end) — a separate lifecycle event. */
export function countCallsCreatedInRange(startISO: string, endISO: string): number {
  const db = getDb()
  const row = db
    .prepare('SELECT COUNT(*) AS n FROM sales_calls WHERE created_at >= ? AND created_at < ?')
    .get(startISO, endISO) as { n: number }
  return row.n
}

export function countAllCalls(): number {
  const db = getDb()
  return (db.prepare('SELECT COUNT(*) AS n FROM sales_calls').get() as { n: number }).n
}

/**
 * Upsert normalized call records. De-duplicates on (connector, external_id) so
 * a connector can safely re-sync the same window without creating duplicates.
 * Returns the number of rows written (inserted or updated).
 */
export function ingestCalls(calls: SalesCallInput[], connector = 'manual'): number {
  const db = getDb()
  const stmt = db.prepare(`
    INSERT INTO sales_calls
      (external_id, source, setter, closer, created_at, scheduled_at,
       outcome, qualified, cash_collected, contract_signed, connector)
    VALUES
      (@external_id, @source, @setter, @closer, @created_at, @scheduled_at,
       @outcome, @qualified, @cash_collected, @contract_signed, @connector)
    ON CONFLICT(connector, external_id) DO UPDATE SET
      source=excluded.source, setter=excluded.setter, closer=excluded.closer,
      created_at=excluded.created_at, scheduled_at=excluded.scheduled_at,
      outcome=excluded.outcome, qualified=excluded.qualified,
      cash_collected=excluded.cash_collected, contract_signed=excluded.contract_signed
  `)
  const tx = db.transaction((batch: SalesCallInput[]) => {
    for (const c of batch) {
      stmt.run({
        external_id: c.external_id,
        source: c.source || 'Unmatched or Unlinked Cash',
        setter: c.setter || 'Unknown',
        closer: c.closer || 'Unknown',
        created_at: c.created_at,
        scheduled_at: c.scheduled_at,
        outcome: c.outcome,
        qualified: c.qualified ? 1 : 0,
        cash_collected: c.cash_collected ?? 0,
        contract_signed: c.contract_signed ? 1 : 0,
        connector: c.connector || connector,
      })
    }
    return batch.length
  })
  return tx(calls)
}

export function clearCalls(): void {
  getDb().prepare('DELETE FROM sales_calls').run()
}

// --- Connectors -------------------------------------------------------------

export interface Connector {
  id: string
  name: string
  provider: string
  status: 'connected' | 'syncing' | 'disconnected'
  last_sync_at: string | null
}

const DEFAULT_CONNECTORS: Omit<Connector, 'status' | 'last_sync_at'>[] = [
  { id: 'hubspot', name: 'HubSpot', provider: 'hubspot' },
  { id: 'close', name: 'Close', provider: 'close' },
  { id: 'ghl', name: 'GoHighLevel', provider: 'gohighlevel' },
  { id: 'salesforce', name: 'Salesforce', provider: 'salesforce' },
]

export function getConnectors(): Connector[] {
  const db = getDb()
  const seed = db.prepare(
    'INSERT OR IGNORE INTO sales_connectors (id, name, provider, status) VALUES (?, ?, ?, ?)',
  )
  for (const c of DEFAULT_CONNECTORS) seed.run(c.id, c.name, c.provider, 'disconnected')
  return db.prepare('SELECT * FROM sales_connectors ORDER BY name').all() as Connector[]
}

export function setConnectorStatus(id: string, status: Connector['status']): void {
  const db = getDb()
  db.prepare(
    "UPDATE sales_connectors SET status = ?, last_sync_at = datetime('now') WHERE id = ?",
  ).run(status, id)
}
