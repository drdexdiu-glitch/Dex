'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'

export default function CheckinPage() {
  const router = useRouter()
  const params = useParams()
  const clientId = params.id as string

  const today = new Date()
  const sunday = new Date(today)
  sunday.setDate(today.getDate() - today.getDay())
  const defaultDate = sunday.toISOString().split('T')[0]

  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    week_date: defaultDate,
    weight_avg: '', training_adherence: '', nutrition_adherence: '',
    energy_score: '', stress_score: '', sleep_hours: '',
    biggest_win: '', biggest_challenge: '', coach_notes: '',
  })

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await fetch(`/api/clients/${clientId}/checkins`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        week_date: form.week_date,
        weight_avg: form.weight_avg ? parseFloat(form.weight_avg) : undefined,
        training_adherence: form.training_adherence ? parseInt(form.training_adherence) : undefined,
        nutrition_adherence: form.nutrition_adherence ? parseInt(form.nutrition_adherence) : undefined,
        energy_score: form.energy_score ? parseInt(form.energy_score) : undefined,
        stress_score: form.stress_score ? parseInt(form.stress_score) : undefined,
        sleep_hours: form.sleep_hours ? parseFloat(form.sleep_hours) : undefined,
        biggest_win: form.biggest_win || undefined,
        biggest_challenge: form.biggest_challenge || undefined,
        coach_notes: form.coach_notes || undefined,
      }),
    })
    router.push(`/clients/${clientId}`)
    router.refresh()
  }

  return (
    <div>
      <div className="mb-6">
        <a href={`/clients/${clientId}`} className="text-sm text-gray-400 hover:text-gray-600">← Back to client</a>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Weekly Check-In</h1>
        <p className="text-sm text-gray-500">Record the client&apos;s weekly metrics and insights.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Week Of</h2>
          <input type="date" value={form.week_date} onChange={e => set('week_date', e.target.value)} className="input" />
        </div>

        {/* Metrics */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Metrics</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Weekly Average Weight (lbs)">
              <input type="number" step="0.1" min="50" max="500" value={form.weight_avg} onChange={e => set('weight_avg', e.target.value)} placeholder="182.4" className="input" />
            </Field>
            <Field label="Sleep (avg hours/night)">
              <input type="number" step="0.5" min="0" max="12" value={form.sleep_hours} onChange={e => set('sleep_hours', e.target.value)} placeholder="7.0" className="input" />
            </Field>
          </div>
        </div>

        {/* Adherence */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Adherence (%)</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Training Adherence" hint="Days completed / days planned × 100">
              <input type="number" min="0" max="100" value={form.training_adherence} onChange={e => set('training_adherence', e.target.value)} placeholder="75" className="input" />
            </Field>
            <Field label="Nutrition Adherence" hint="Days on target / 7 × 100">
              <input type="number" min="0" max="100" value={form.nutrition_adherence} onChange={e => set('nutrition_adherence', e.target.value)} placeholder="80" className="input" />
            </Field>
          </div>
        </div>

        {/* Scores */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Scores (1–10)</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Energy Score" hint="1 = exhausted, 10 = incredible">
              <input type="number" min="1" max="10" value={form.energy_score} onChange={e => set('energy_score', e.target.value)} placeholder="7" className="input" />
            </Field>
            <Field label="Stress Score" hint="1 = calm, 10 = overwhelmed">
              <input type="number" min="1" max="10" value={form.stress_score} onChange={e => set('stress_score', e.target.value)} placeholder="5" className="input" />
            </Field>
          </div>
        </div>

        {/* Qualitative */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Qualitative Feedback</h2>
          <div className="space-y-4">
            <Field label="Biggest Win This Week">
              <textarea value={form.biggest_win} onChange={e => set('biggest_win', e.target.value)} rows={2} placeholder="What went well?" className="input w-full" />
            </Field>
            <Field label="Biggest Challenge">
              <textarea value={form.biggest_challenge} onChange={e => set('biggest_challenge', e.target.value)} rows={2} placeholder="What made it hard?" className="input w-full" />
            </Field>
            <Field label="Coach Notes & Next Steps">
              <textarea value={form.coach_notes} onChange={e => set('coach_notes', e.target.value)} rows={3} placeholder="Adjustments, encouragement, action items..." className="input w-full" />
            </Field>
          </div>
        </div>

        <button type="submit" disabled={saving} className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-700 disabled:opacity-50 transition-colors">
          {saving ? 'Saving...' : 'Save Check-In'}
        </button>
      </form>

      <style jsx>{`
        .input { width: 100%; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 12px; font-size: 14px; outline: none; background: white; }
        .input:focus { border-color: #111827; }
      `}</style>
    </div>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      {hint && <p className="text-xs text-gray-400 mb-1">{hint}</p>}
      {children}
    </div>
  )
}
