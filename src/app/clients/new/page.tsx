'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewClientPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', age: '', height_feet: '', height_inches_extra: '',
    calorie_target: '', protein_target: '', training_days: '3', notes: '',
  })

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const heightInches = (parseInt(form.height_feet) * 12) + parseInt(form.height_inches_extra || '0')
    await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name, email: form.email, phone: form.phone || undefined,
        age: parseInt(form.age), height_inches: heightInches,
        calorie_target: form.calorie_target ? parseInt(form.calorie_target) : undefined,
        protein_target: form.protein_target ? parseInt(form.protein_target) : undefined,
        training_days: parseInt(form.training_days),
        notes: form.notes || undefined,
      }),
    })
    router.push('/clients')
    router.refresh()
  }

  // Live calorie estimate
  const estimatedCals = form.age && form.height_feet
    ? Math.round(((parseInt(form.height_feet) * 12 + parseInt(form.height_inches_extra || '0')) * 12.7 - parseInt(form.age) * 6.8 + 66) * 1.55 - 400)
    : null
  const estimatedProtein = form.calorie_target ? Math.round(parseInt(form.calorie_target) * 0.18 / 4) : null

  return (
    <div>
      <div className="mb-6">
        <a href="/clients" className="text-sm text-gray-400 hover:text-gray-600">← Back to clients</a>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Onboard New Client</h1>
        <p className="text-sm text-gray-500">Complete the intake to generate their personalized system.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic info */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Client Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Full Name *">
              <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="John Smith" className="input" />
            </Field>
            <Field label="Email *">
              <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="john@company.com" className="input" />
            </Field>
            <Field label="Phone">
              <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 555 000 0000" className="input" />
            </Field>
            <Field label="Age *">
              <input required type="number" min="18" max="80" value={form.age} onChange={e => set('age', e.target.value)} placeholder="42" className="input" />
            </Field>
            <Field label="Height *">
              <div className="flex gap-2">
                <input required type="number" min="4" max="7" value={form.height_feet} onChange={e => set('height_feet', e.target.value)} placeholder="5" className="input w-20" />
                <span className="self-center text-gray-400 text-sm">ft</span>
                <input type="number" min="0" max="11" value={form.height_inches_extra} onChange={e => set('height_inches_extra', e.target.value)} placeholder="10" className="input w-20" />
                <span className="self-center text-gray-400 text-sm">in</span>
              </div>
            </Field>
            <Field label="Training Days / Week *">
              <select value={form.training_days} onChange={e => set('training_days', e.target.value)} className="input">
                {[3, 4, 5].map(n => <option key={n} value={n}>{n} days</option>)}
              </select>
            </Field>
          </div>
        </div>

        {/* Targets */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-1 uppercase tracking-wider">Nutrition Targets</h2>
          {estimatedCals && (
            <p className="text-xs text-gray-400 mb-4">
              Estimated starting calorie target: <strong className="text-gray-700">{estimatedCals.toLocaleString()} cal</strong> (based on age/height). Override below or leave blank to set after first check-in.
            </p>
          )}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Daily Calorie Target">
              <input type="number" min="1200" max="5000" value={form.calorie_target} onChange={e => set('calorie_target', e.target.value)} placeholder={estimatedCals?.toString() ?? '2200'} className="input" />
            </Field>
            <Field label="Daily Protein Target (g)">
              <input type="number" min="50" max="400" value={form.protein_target} onChange={e => set('protein_target', e.target.value)} placeholder={estimatedProtein?.toString() ?? '160'} className="input" />
            </Field>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Intake Notes</h2>
          <textarea
            value={form.notes}
            onChange={e => set('notes', e.target.value)}
            placeholder="Schedule constraints, previous injuries, food preferences, past failures, goals..."
            rows={4}
            className="input w-full"
          />
        </div>

        <button type="submit" disabled={saving} className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-700 disabled:opacity-50 transition-colors">
          {saving ? 'Creating client...' : 'Create Client Profile'}
        </button>
      </form>

      <style jsx>{`
        .input { width: 100%; border: 1px solid #e5e7eb; border-radius: 8px; padding: 8px 12px; font-size: 14px; outline: none; background: white; }
        .input:focus { border-color: #111827; }
      `}</style>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      {children}
    </div>
  )
}
