import { CallOutcome, SalesCallInput } from '@/types/sales'

// ---------------------------------------------------------------------------
// Demo data generator. Simulates a normalized CRM export so the dashboard has
// something to render before a real connector is wired up. Deterministic given
// a seed so the numbers are stable across reloads.
// ---------------------------------------------------------------------------

const SOURCES: { name: string; weight: number }[] = [
  { name: 'Direct', weight: 30 },
  { name: 'slack_payment_notification', weight: 25 },
  { name: 'Other', weight: 24 },
  { name: 'Phone Setter', weight: 17 },
  { name: 'DM Setter', weight: 2 },
  { name: 'Unmatched or Unlinked Cash', weight: 2 },
]

const SETTERS = ['Ava', 'Marcus', 'Priya', 'Diego', 'Chen', 'Sofia']
const CLOSERS = ['Dylan', 'Jordan', 'Riley', 'Sam', 'Taylor']

// Outcome mix, tuned so a ~525-call month lands near the reference dashboard
// (≈71% show, ≈58% close-of-shows, ≈16% no-show).
const OUTCOME_MIX: { outcome: CallOutcome; p: number }[] = [
  { outcome: 'closed', p: 0.41 },
  { outcome: 'shown', p: 0.3 },
  { outcome: 'no_show', p: 0.16 },
  { outcome: 'rescheduled', p: 0.08 },
  { outcome: 'cancelled', p: 0.05 },
]

/** Small seeded PRNG (mulberry32) — keeps the demo dataset reproducible. */
function makeRng(seed: number): () => number {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function weightedPick<T extends { weight: number }>(items: T[], rng: () => number): T {
  const total = items.reduce((s, i) => s + i.weight, 0)
  let roll = rng() * total
  for (const item of items) {
    roll -= item.weight
    if (roll <= 0) return item
  }
  return items[items.length - 1]
}

function pickOutcome(rng: () => number): CallOutcome {
  let roll = rng()
  for (const o of OUTCOME_MIX) {
    roll -= o.p
    if (roll <= 0) return o.outcome
  }
  return 'scheduled'
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)]
}

/** Generate calls for one month. `daysInMonth` bounds the scheduled dates. */
function generateMonth(
  year: number,
  month: number, // 0-indexed
  countTarget: number,
  rng: () => number,
  idPrefix: string,
): SalesCallInput[] {
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const calls: SalesCallInput[] = []

  for (let i = 0; i < countTarget; i++) {
    const day = 1 + Math.floor(rng() * daysInMonth)
    const hour = 8 + Math.floor(rng() * 10)
    const scheduled = new Date(Date.UTC(year, month, day, hour, 0, 0))

    // Booked 0–5 days before the call (short cycle → ~0.7 day average).
    const leadDays = rng() < 0.6 ? 0 : Math.floor(rng() * 5)
    const created = new Date(scheduled)
    created.setUTCDate(created.getUTCDate() - leadDays)

    const outcome = pickOutcome(rng)
    const source = weightedPick(SOURCES, rng).name

    let cash = 0
    if (outcome === 'closed') {
      // Deal sizes cluster around a few offer price points.
      const tier = rng()
      cash = tier < 0.5 ? 3500 : tier < 0.85 ? 6000 : 12000
      cash += Math.floor(rng() * 1000)
    }

    calls.push({
      external_id: `${idPrefix}-${i}`,
      source,
      setter: pick(SETTERS, rng),
      closer: pick(CLOSERS, rng),
      created_at: created.toISOString(),
      scheduled_at: scheduled.toISOString(),
      outcome,
      qualified: outcome === 'closed' || outcome === 'shown' ? rng() < 0.65 : false,
      cash_collected: cash,
      contract_signed: outcome === 'closed' && rng() < 0.15,
    })
  }
  return calls
}

/**
 * Build a demo dataset spanning the three months ending with `now`'s month, so
 * every period tab (today / week / this & last month) has data to show.
 */
export function generateDemoData(now = new Date()): SalesCallInput[] {
  const rng = makeRng(20260815)
  const y = now.getUTCFullYear()
  const m = now.getUTCMonth()

  return [
    ...generateMonth(y, m - 2, 480, rng, 'demo-m2'),
    ...generateMonth(y, m - 1, 525, rng, 'demo-m1'),
    ...generateMonth(y, m, 260, rng, 'demo-m0'),
  ]
}
