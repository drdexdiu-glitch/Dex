import Database from 'better-sqlite3'
import path from 'path'
import {
  Client, ClientInput,
  ClientCheckin, ClientCheckinInput,
  DexaScan, DexaScanInput,
  HRZones,
  CoachingInsight,
} from '@/types/clients'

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
      );

      CREATE TABLE IF NOT EXISTS clients (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        name             TEXT NOT NULL,
        email            TEXT NOT NULL,
        phone            TEXT,
        age              INTEGER NOT NULL,
        height_inches    INTEGER NOT NULL,
        start_date       TEXT NOT NULL DEFAULT (date('now')),
        phase            TEXT NOT NULL DEFAULT 'foundation'
                           CHECK(phase IN ('foundation','optimization','autopilot','maintenance')),
        calorie_target   INTEGER,
        protein_target   INTEGER,
        training_days    INTEGER NOT NULL DEFAULT 3,
        notes            TEXT,
        status           TEXT NOT NULL DEFAULT 'active'
                           CHECK(status IN ('active','paused','completed')),
        created_at       TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at       TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS client_checkins (
        id                    INTEGER PRIMARY KEY AUTOINCREMENT,
        client_id             INTEGER NOT NULL REFERENCES clients(id),
        week_date             TEXT NOT NULL,
        weight_avg            REAL,
        training_adherence    INTEGER,
        nutrition_adherence   INTEGER,
        energy_score          INTEGER,
        stress_score          INTEGER,
        sleep_hours           REAL,
        biggest_win           TEXT,
        biggest_challenge     TEXT,
        coach_notes           TEXT,
        created_at            TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS client_dexa (
        id                      INTEGER PRIMARY KEY AUTOINCREMENT,
        client_id               INTEGER NOT NULL REFERENCES clients(id),
        scan_date               TEXT NOT NULL,
        total_body_fat_pct      REAL,
        lean_mass_lbs           REAL,
        fat_mass_lbs            REAL,
        visceral_fat_mass_g     REAL,
        android_fat_pct         REAL,
        gynoid_fat_pct          REAL,
        trunk_fat_pct           REAL,
        arm_lean_lbs            REAL,
        leg_lean_lbs            REAL,
        bone_density            REAL,
        resting_metabolic_rate  INTEGER,
        notes                   TEXT,
        created_at              TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS client_hr_zones (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        client_id    INTEGER NOT NULL REFERENCES clients(id),
        max_hr       INTEGER NOT NULL,
        resting_hr   INTEGER,
        zone1_min    INTEGER NOT NULL,
        zone1_max    INTEGER NOT NULL,
        zone2_min    INTEGER NOT NULL,
        zone2_max    INTEGER NOT NULL,
        zone3_min    INTEGER NOT NULL,
        zone3_max    INTEGER NOT NULL,
        zone4_min    INTEGER NOT NULL,
        zone4_max    INTEGER NOT NULL,
        zone5_min    INTEGER NOT NULL,
        zone5_max    INTEGER NOT NULL,
        updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `)
  }
  return db
}

/* ─── Clients ─── */

export function getAllClients(status?: string): Client[] {
  const db = getDb()
  const query = status
    ? 'SELECT * FROM clients WHERE status = ? ORDER BY updated_at DESC'
    : 'SELECT * FROM clients ORDER BY updated_at DESC'
  const rows = status
    ? db.prepare(query).all(status)
    : db.prepare(query).all()
  return rows as Client[]
}

export function getClientById(id: number): Client | undefined {
  const db = getDb()
  return db.prepare('SELECT * FROM clients WHERE id = ?').get(id) as Client | undefined
}

export function createClient(input: ClientInput): Client {
  const db = getDb()
  const result = db.prepare(`
    INSERT INTO clients (name, email, phone, age, height_inches, start_date, phase,
      calorie_target, protein_target, training_days, notes, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    input.name, input.email, input.phone ?? null, input.age, input.height_inches,
    input.start_date ?? new Date().toISOString().split('T')[0],
    input.phase ?? 'foundation', input.calorie_target ?? null, input.protein_target ?? null,
    input.training_days ?? 3, input.notes ?? null, input.status ?? 'active'
  )
  return getClientById(result.lastInsertRowid as number)!
}

export function updateClient(id: number, input: Partial<ClientInput>): Client | undefined {
  const db = getDb()
  const existing = getClientById(id)
  if (!existing) return undefined
  const merged = { ...existing, ...input }
  db.prepare(`
    UPDATE clients SET name=?, email=?, phone=?, age=?, height_inches=?, start_date=?,
      phase=?, calorie_target=?, protein_target=?, training_days=?, notes=?, status=?,
      updated_at=datetime('now')
    WHERE id=?
  `).run(
    merged.name, merged.email, merged.phone ?? null, merged.age, merged.height_inches,
    merged.start_date, merged.phase, merged.calorie_target ?? null, merged.protein_target ?? null,
    merged.training_days, merged.notes ?? null, merged.status, id
  )
  return getClientById(id)
}

export function deleteClient(id: number): boolean {
  const db = getDb()
  const result = db.prepare('DELETE FROM clients WHERE id = ?').run(id)
  return result.changes > 0
}

/* ─── Check-ins ─── */

export function getClientCheckins(clientId: number): ClientCheckin[] {
  const db = getDb()
  return db.prepare(
    'SELECT * FROM client_checkins WHERE client_id = ? ORDER BY week_date DESC'
  ).all(clientId) as ClientCheckin[]
}

export function createCheckin(input: ClientCheckinInput): ClientCheckin {
  const db = getDb()
  const result = db.prepare(`
    INSERT INTO client_checkins (client_id, week_date, weight_avg, training_adherence,
      nutrition_adherence, energy_score, stress_score, sleep_hours,
      biggest_win, biggest_challenge, coach_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    input.client_id, input.week_date, input.weight_avg ?? null,
    input.training_adherence ?? null, input.nutrition_adherence ?? null,
    input.energy_score ?? null, input.stress_score ?? null, input.sleep_hours ?? null,
    input.biggest_win ?? null, input.biggest_challenge ?? null, input.coach_notes ?? null
  )
  const id = result.lastInsertRowid as number
  return db.prepare('SELECT * FROM client_checkins WHERE id = ?').get(id) as ClientCheckin
}

export function updateCheckinNotes(checkinId: number, notes: string): void {
  const db = getDb()
  db.prepare('UPDATE client_checkins SET coach_notes = ? WHERE id = ?').run(notes, checkinId)
}

/* ─── DEXA Scans ─── */

export function getClientDexaScans(clientId: number): DexaScan[] {
  const db = getDb()
  return db.prepare(
    'SELECT * FROM client_dexa WHERE client_id = ? ORDER BY scan_date DESC'
  ).all(clientId) as DexaScan[]
}

export function createDexaScan(input: DexaScanInput): DexaScan {
  const db = getDb()
  const result = db.prepare(`
    INSERT INTO client_dexa (client_id, scan_date, total_body_fat_pct, lean_mass_lbs,
      fat_mass_lbs, visceral_fat_mass_g, android_fat_pct, gynoid_fat_pct,
      trunk_fat_pct, arm_lean_lbs, leg_lean_lbs, bone_density, resting_metabolic_rate, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    input.client_id, input.scan_date,
    input.total_body_fat_pct ?? null, input.lean_mass_lbs ?? null,
    input.fat_mass_lbs ?? null, input.visceral_fat_mass_g ?? null,
    input.android_fat_pct ?? null, input.gynoid_fat_pct ?? null,
    input.trunk_fat_pct ?? null, input.arm_lean_lbs ?? null,
    input.leg_lean_lbs ?? null, input.bone_density ?? null,
    input.resting_metabolic_rate ?? null, input.notes ?? null
  )
  const id = result.lastInsertRowid as number
  return db.prepare('SELECT * FROM client_dexa WHERE id = ?').get(id) as DexaScan
}

/* ─── HR Zones ─── */

export function calculateHRZones(maxHr: number, restingHr?: number): Omit<HRZones, 'id' | 'client_id' | 'updated_at'> {
  // Karvonen method if resting HR provided, else simple percentage
  const calc = (pct: number) => {
    if (restingHr) {
      return Math.round(restingHr + (maxHr - restingHr) * pct)
    }
    return Math.round(maxHr * pct)
  }
  return {
    max_hr: maxHr,
    resting_hr: restingHr,
    zone1_min: calc(0.50), zone1_max: calc(0.60),
    zone2_min: calc(0.60), zone2_max: calc(0.70),
    zone3_min: calc(0.70), zone3_max: calc(0.80),
    zone4_min: calc(0.80), zone4_max: calc(0.90),
    zone5_min: calc(0.90), zone5_max: maxHr,
  }
}

export function upsertHRZones(clientId: number, maxHr: number, restingHr?: number): HRZones {
  const db = getDb()
  const zones = calculateHRZones(maxHr, restingHr)
  const existing = db.prepare('SELECT * FROM client_hr_zones WHERE client_id = ?').get(clientId)
  if (existing) {
    db.prepare(`
      UPDATE client_hr_zones SET max_hr=?, resting_hr=?, zone1_min=?, zone1_max=?,
        zone2_min=?, zone2_max=?, zone3_min=?, zone3_max=?, zone4_min=?, zone4_max=?,
        zone5_min=?, zone5_max=?, updated_at=datetime('now')
      WHERE client_id=?
    `).run(
      zones.max_hr, zones.resting_hr ?? null,
      zones.zone1_min, zones.zone1_max, zones.zone2_min, zones.zone2_max,
      zones.zone3_min, zones.zone3_max, zones.zone4_min, zones.zone4_max,
      zones.zone5_min, zones.zone5_max, clientId
    )
  } else {
    db.prepare(`
      INSERT INTO client_hr_zones (client_id, max_hr, resting_hr, zone1_min, zone1_max,
        zone2_min, zone2_max, zone3_min, zone3_max, zone4_min, zone4_max, zone5_min, zone5_max)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      clientId, zones.max_hr, zones.resting_hr ?? null,
      zones.zone1_min, zones.zone1_max, zones.zone2_min, zones.zone2_max,
      zones.zone3_min, zones.zone3_max, zones.zone4_min, zones.zone4_max,
      zones.zone5_min, zones.zone5_max
    )
  }
  return db.prepare('SELECT * FROM client_hr_zones WHERE client_id = ?').get(clientId) as HRZones
}

export function getHRZones(clientId: number): HRZones | undefined {
  const db = getDb()
  return db.prepare('SELECT * FROM client_hr_zones WHERE client_id = ?').get(clientId) as HRZones | undefined
}

/* ─── Coaching Insights (algorithmic engine) ─── */

export function generateInsights(
  client: Client,
  checkins: ClientCheckin[],
  latestDexa: DexaScan | undefined
): CoachingInsight[] {
  const insights: CoachingInsight[] = []
  const recent = checkins.slice(0, 4)

  if (recent.length === 0) {
    insights.push({ type: 'info', title: 'No check-ins yet', detail: 'Submit the first weekly check-in to unlock coaching insights.' })
    return insights
  }

  const latest = recent[0]

  // Weight trend
  if (recent.length >= 2 && recent[0].weight_avg && recent[1].weight_avg) {
    const weeklyChange = recent[0].weight_avg - recent[1].weight_avg
    const pctChange = weeklyChange / recent[1].weight_avg * 100
    if (pctChange < -1.5) {
      insights.push({ type: 'warning', title: 'Weight loss too fast', detail: `Down ${Math.abs(weeklyChange).toFixed(1)} lbs this week (>${Math.abs(pctChange).toFixed(1)}% bodyweight). Increase calories 150–200 to protect muscle.`, action: `Bump calories to ${(client.calorie_target ?? 2200) + 175}` })
    } else if (pctChange >= -1.0 && pctChange <= -0.25) {
      insights.push({ type: 'success', title: 'Weight loss on track', detail: `Down ${Math.abs(weeklyChange).toFixed(1)} lbs — ideal rate (0.25–1% per week). Hold the current plan.` })
    } else if (pctChange > 0 && (latest.nutrition_adherence ?? 100) > 85) {
      insights.push({ type: 'alert', title: 'Weight trending up despite good adherence', detail: 'May be stress-driven water retention. Check stress score — if >7, hold for another week before adjusting calories.' })
    }
  }

  // Adherence flags
  if ((latest.training_adherence ?? 100) < 70) {
    insights.push({ type: 'alert', title: 'Training adherence low', detail: `Only ${latest.training_adherence}% this week. Find the scheduling conflict — shorten sessions or shift time slots.`, action: 'Review and redesign training schedule' })
  }
  if ((latest.nutrition_adherence ?? 100) < 70) {
    insights.push({ type: 'alert', title: 'Nutrition adherence low', detail: `${latest.nutrition_adherence}% adherence — identify the single biggest failure point this week and solve only that.`, action: 'Audit their weekly food log' })
  }

  // Energy / stress
  if ((latest.energy_score ?? 10) < 5) {
    insights.push({ type: 'warning', title: 'Low energy flagged', detail: `Energy score: ${latest.energy_score}/10. Check: calories sufficient? Sleep over 7h? Stress manageable?`, action: 'Review calories, sleep hours, and stress in check-in' })
  }
  if ((latest.stress_score ?? 0) > 7) {
    insights.push({ type: 'warning', title: 'High stress detected', detail: `Stress score: ${latest.stress_score}/10. Reduce training intensity temporarily. Protect sleep. May need a diet break if this persists 2+ weeks.` })
  }

  // Sleep
  if (latest.sleep_hours && latest.sleep_hours < 6.5) {
    insights.push({ type: 'alert', title: 'Sleep critically low', detail: `Averaging ${latest.sleep_hours}h sleep. Fat loss is nearly impossible under chronic sleep deprivation. This is the #1 priority this week.`, action: 'Set a mandatory 10:30pm lights-out rule' })
  }

  // DEXA-specific insights
  if (latestDexa) {
    if (latestDexa.visceral_fat_mass_g && latestDexa.visceral_fat_mass_g > 100) {
      insights.push({ type: 'alert', title: 'Elevated visceral fat (DEXA)', detail: `Visceral fat at ${latestDexa.visceral_fat_mass_g}g — above 100g health threshold. Prioritize Zone 2 cardio 3–4×/week and stress reduction.` })
    }
    if (latestDexa.total_body_fat_pct) {
      const bf = latestDexa.total_body_fat_pct
      if (bf > 25) {
        insights.push({ type: 'info', title: 'Higher fat mass — faster loss possible', detail: `At ${bf.toFixed(1)}% body fat, a 500-calorie deficit is sustainable. Don't go too conservative.` })
      } else if (bf < 12) {
        insights.push({ type: 'warning', title: 'Low body fat — protect muscle carefully', detail: `At ${bf.toFixed(1)}% body fat, aggressive cutting risks muscle loss. Keep deficit conservative (200–300 cal) and protein high.` })
      }
    }
  }

  // Plateau detection (4 weeks flat with high adherence)
  if (recent.length >= 4) {
    const weights = recent.map(c => c.weight_avg).filter(Boolean) as number[]
    if (weights.length >= 4) {
      const range = Math.max(...weights) - Math.min(...weights)
      const avgAdherence = recent.reduce((s, c) => s + (c.nutrition_adherence ?? 0), 0) / recent.length
      if (range < 1.5 && avgAdherence > 80) {
        insights.push({ type: 'warning', title: 'Potential plateau (4 weeks)', detail: `Weight variance only ${range.toFixed(1)} lbs over 4 weeks with ${avgAdherence.toFixed(0)}% avg nutrition adherence. Consider: reduce calories 150–200, add Zone 2, or prescribe a 1-week diet break.` })
      }
    }
  }

  // Positive momentum
  const avgEnergy = recent.reduce((s, c) => s + (c.energy_score ?? 0), 0) / recent.length
  if (avgEnergy >= 7 && (latest.training_adherence ?? 0) >= 90 && (latest.nutrition_adherence ?? 0) >= 85) {
    insights.push({ type: 'success', title: 'Client is locked in', detail: 'High energy + 90%+ training + 85%+ nutrition. This is peak execution. Consider progressing to next phase or adding a new challenge.' })
  }

  return insights
}

/* ─── DEXA personalisation helpers ─── */

export function dexaPersonalization(client: Client, dexa: DexaScan) {
  const lbm = dexa.lean_mass_lbs ?? 0
  return {
    proteinTarget: Math.round(lbm * 1.0),
    proteinTargetConservative: Math.round(lbm * 0.8),
    calorieMaintenanceEstimate: dexa.resting_metabolic_rate
      ? Math.round(dexa.resting_metabolic_rate * 1.55)
      : Math.round((client.height_inches * 12.7 - client.age * 6.8 + lbm * 9.1 + 66) * 1.55),
    fatLossCalorieTarget: dexa.resting_metabolic_rate
      ? Math.round(dexa.resting_metabolic_rate * 1.55 - 400)
      : null,
    visceralFatStatus: !dexa.visceral_fat_mass_g ? 'unknown'
      : dexa.visceral_fat_mass_g < 50 ? 'optimal'
      : dexa.visceral_fat_mass_g < 100 ? 'acceptable'
      : 'elevated',
    recommendedZone2Sessions: !dexa.visceral_fat_mass_g ? 2
      : dexa.visceral_fat_mass_g > 100 ? 4
      : dexa.visceral_fat_mass_g > 50 ? 3 : 2,
    muscleImbalanceNote: (dexa.arm_lean_lbs && dexa.leg_lean_lbs)
      ? dexa.leg_lean_lbs / dexa.arm_lean_lbs < 3.5
        ? 'Leg mass relatively low vs arms — prioritize compound lower body work'
        : 'Arm/leg muscle balance looks good'
      : null,
  }
}
