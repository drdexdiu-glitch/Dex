import Database from 'better-sqlite3'
import path from 'path'
import { Entry, EntryInput } from '@/types'

const DB_PATH = path.join(process.cwd(), 'dex.db')

let db: Database.Database

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH)
    db.exec(`
      CREATE TABLE IF NOT EXISTS entries (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        category    TEXT NOT NULL CHECK(category IN ('identity', 'goals', 'preferences')),
        title       TEXT NOT NULL,
        content     TEXT NOT NULL,
        tags        TEXT NOT NULL DEFAULT '[]',
        created_at  TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `)
  }
  return db
}

function parseEntry(row: Record<string, unknown>): Entry {
  return {
    ...(row as Omit<Entry, 'tags'>),
    tags: JSON.parse(row.tags as string),
  }
}

export function getAllEntries(category?: string): Entry[] {
  const db = getDb()
  if (category) {
    return (db.prepare('SELECT * FROM entries WHERE category = ? ORDER BY updated_at DESC').all(category) as Record<string, unknown>[]).map(parseEntry)
  }
  return (db.prepare('SELECT * FROM entries ORDER BY updated_at DESC').all() as Record<string, unknown>[]).map(parseEntry)
}

export function getEntryById(id: number): Entry | undefined {
  const db = getDb()
  const row = db.prepare('SELECT * FROM entries WHERE id = ?').get(id) as Record<string, unknown> | undefined
  return row ? parseEntry(row) : undefined
}

export function createEntry(input: EntryInput): Entry {
  const db = getDb()
  const result = db.prepare(
    'INSERT INTO entries (category, title, content, tags) VALUES (?, ?, ?, ?)'
  ).run(input.category, input.title, input.content, JSON.stringify(input.tags))
  return getEntryById(result.lastInsertRowid as number)!
}

export function updateEntry(id: number, input: Partial<EntryInput>): Entry | undefined {
  const db = getDb()
  const existing = getEntryById(id)
  if (!existing) return undefined

  const updated = { ...existing, ...input }
  db.prepare(
    'UPDATE entries SET category = ?, title = ?, content = ?, tags = ?, updated_at = datetime(\'now\') WHERE id = ?'
  ).run(updated.category, updated.title, updated.content, JSON.stringify(updated.tags), id)
  return getEntryById(id)
}

export function deleteEntry(id: number): boolean {
  const db = getDb()
  const result = db.prepare('DELETE FROM entries WHERE id = ?').run(id)
  return result.changes > 0
}
