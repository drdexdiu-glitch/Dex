'use client'

import { useState } from 'react'
import { useRouter, useParams, useSearchParams } from 'next/navigation'

export default function DexaPage() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const clientId = params.id as string
  const defaultTab = searchParams.get('tab') === 'hr' ? 'hr' : 'dexa'

  const [tab, setTab] = useState<'dexa' | 'hr'>(defaultTab)
  const [saving, setSaving] = useState(false)

  const [dexaForm, setDexaForm] = useState({
    scan_date: new Date().toISOString().split('T')[0],
    total_body_fat_pct: '', lean_mass_lbs: '', fat_mass_lbs: '',
    visceral_fat_mass_g: '', android_fat_pct: '', gynoid_fat_pct: '',
    trunk_fat_pct: '', arm_lean_lbs: '', leg_lean_lbs: '',
    bone_density: '', resting_metabolic_rate: '', notes: '',
  })

  const [hrForm, setHrForm] = useState({ max_hr: '', resting_hr: '', age: '' })

  const setDexa = (k: string, v: string) => setDexaForm(f => ({ ...f, [k]: v }))
  const setHr = (k: string, v: string) => setHrForm(f => ({ ...f, [k]: v }))

  // Live HR zone preview
  const previewZones = () => {
    const max = parseInt(hrForm.max_hr) || (hrForm.age ? 220 - parseInt(hrForm.age) : 0)
    const rest = parseInt(hrForm.resting_hr) || undefined
    if (!max) return null
    const calc = (pct: number) => rest
      ? Math.round(rest + (max - rest) * pct)
      : Math.round(max * pct)
    return [
      { zone: 'Zone 1', range: `${calc(0.50)}–${calc(0.60)} bpm`, color: 'bg-gray-100', label: 'Recovery' },
      { zone: 'Zone 2', range: `${calc(0.60)}–${calc(0.70)} bpm`, color: 'bg-blue-100', label: 'Fat Burn — PRIMARY' },
      { zone: 'Zone 3', range: `${calc(0.70)}–${calc(0.80)} bpm`, color: 'bg-green-100', label: 'Aerobic Threshold' },
      { zone: 'Zone 4', range: `${calc(0.80)}–${calc(0.90)} bpm`, color: 'bg-orange-100', label: 'Threshold' },
      { zone: 'Zone 5', range: `${calc(0.90)}–${max} bpm`, color: 'bg-red-100', label: 'VO2 Max' },
    ]
  }

  async function saveDexaScan(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await fetch(`/api/clients/${clientId}/dexa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scan_date: dexaForm.scan_date,
        total_body_fat_pct: dexaForm.total_body_fat_pct ? parseFloat(dexaForm.total_body_fat_pct) : undefined,
        lean_mass_lbs: dexaForm.lean_mass_lbs ? parseFloat(dexaForm.lean_mass_lbs) : undefined,
        fat_mass_lbs: dexaForm.fat_mass_lbs ? parseFloat(dexaForm.fat_mass_lbs) : undefined,
        visceral_fat_mass_g: dexaForm.visceral_fat_mass_g ? parseFloat(dexaForm.visceral_fat_mass_g) : undefined,
        android_fat_pct: dexaForm.android_fat_pct ? parseFloat(dexaForm.android_fat_pct) : undefined,
        gynoid_fat_pct: dexaForm.gynoid_fat_pct ? parseFloat(dexaForm.gynoid_fat_pct) : undefined,
        trunk_fat_pct: dexaForm.trunk_fat_pct ? parseFloat(dexaForm.trunk_fat_pct) : undefined,
        arm_lean_lbs: dexaForm.arm_lean_lbs ? parseFloat(dexaForm.arm_lean_lbs) : undefined,
        leg_lean_lbs: dexaForm.leg_lean_lbs ? parseFloat(dexaForm.leg_lean_lbs) : undefined,
        bone_density: dexaForm.bone_density ? parseFloat(dexaForm.bone_density) : undefined,
        resting_metabolic_rate: dexaForm.resting_metabolic_rate ? parseInt(dexaForm.resting_metabolic_rate) : undefined,
        notes: dexaForm.notes || undefined,
      }),
    })
    router.push(`/clients/${clientId}`)
    router.refresh()
  }

  async function saveHRZones(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const maxHr = parseInt(hrForm.max_hr) || (hrForm.age ? 220 - parseInt(hrForm.age) : 0)
    if (!maxHr) { setSaving(false); return }
    await fetch(`/api/clients/${clientId}/dexa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'hr',
        max_hr: maxHr,
        resting_hr: hrForm.resting_hr ? parseInt(hrForm.resting_hr) : undefined,
      }),
    })
    router.push(`/clients/${clientId}`)
    router.refresh()
  }

  const zones = previewZones()

  return (
    <div>
      <div className="mb-6">
        <a href={`/clients/${clientId}`} className="text-sm text-gray-400 hover:text-gray-600">← Back to client</a>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Body Data</h1>
        <p className="text-sm text-gray-500">Enter DEXA scan results or calibrate HR training zones.</p>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-2 mb-6">
        {[{ id: 'dexa', label: 'DEXA Scan Results' }, { id: 'hr', label: 'HR Training Zones' }].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as 'dexa' | 'hr')}
            className={`text-sm px-4 py-2 rounded-lg font-medium transition-colors ${tab === t.id ? 'bg-gray-900 text-white' : 'border border-gray-300 text-gray-600 hover:border-gray-500'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'dexa' && (
        <form onSubmit={saveDexaScan} className="space-y-5">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            <strong>How to read a DEXA report:</strong> Enter values directly from the printout. The most important fields are Total Body Fat %, Lean Mass, and Visceral Fat. All other fields are optional but enable deeper personalization.
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Scan Info</h2>
            <Field label="Scan Date *">
              <input required type="date" value={dexaForm.scan_date} onChange={e => setDexa('scan_date', e.target.value)} className="input" />
            </Field>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Body Composition</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Total Body Fat %" hint="e.g. 22.4"><input type="number" step="0.1" min="1" max="60" value={dexaForm.total_body_fat_pct} onChange={e => setDexa('total_body_fat_pct', e.target.value)} className="input" /></Field>
              <Field label="Lean Mass (lbs)" hint="e.g. 155.2"><input type="number" step="0.1" min="50" max="400" value={dexaForm.lean_mass_lbs} onChange={e => setDexa('lean_mass_lbs', e.target.value)} className="input" /></Field>
              <Field label="Fat Mass (lbs)" hint="e.g. 43.8"><input type="number" step="0.1" min="1" max="300" value={dexaForm.fat_mass_lbs} onChange={e => setDexa('fat_mass_lbs', e.target.value)} className="input" /></Field>
              <Field label="Visceral Fat (grams)" hint="Health flag at 100g+"><input type="number" step="1" min="0" max="2000" value={dexaForm.visceral_fat_mass_g} onChange={e => setDexa('visceral_fat_mass_g', e.target.value)} className="input" /></Field>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Regional Fat Distribution</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Android (Core) Fat %" hint="High = metabolic risk"><input type="number" step="0.1" min="1" max="80" value={dexaForm.android_fat_pct} onChange={e => setDexa('android_fat_pct', e.target.value)} className="input" /></Field>
              <Field label="Gynoid (Hip) Fat %" hint="Lower risk than android"><input type="number" step="0.1" min="1" max="80" value={dexaForm.gynoid_fat_pct} onChange={e => setDexa('gynoid_fat_pct', e.target.value)} className="input" /></Field>
              <Field label="Trunk Fat %" hint="Chest + abdomen"><input type="number" step="0.1" min="1" max="80" value={dexaForm.trunk_fat_pct} onChange={e => setDexa('trunk_fat_pct', e.target.value)} className="input" /></Field>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Muscle & Bone</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Arm Lean Mass (lbs)" hint="Both arms combined"><input type="number" step="0.1" min="0" max="100" value={dexaForm.arm_lean_lbs} onChange={e => setDexa('arm_lean_lbs', e.target.value)} className="input" /></Field>
              <Field label="Leg Lean Mass (lbs)" hint="Both legs combined"><input type="number" step="0.1" min="0" max="150" value={dexaForm.leg_lean_lbs} onChange={e => setDexa('leg_lean_lbs', e.target.value)} className="input" /></Field>
              <Field label="Bone Density (g/cm²)" hint="Normal: 1.0–1.4"><input type="number" step="0.01" min="0.5" max="2.0" value={dexaForm.bone_density} onChange={e => setDexa('bone_density', e.target.value)} className="input" /></Field>
              <Field label="Estimated RMR (cal)" hint="From DEXA report if listed"><input type="number" min="1000" max="5000" value={dexaForm.resting_metabolic_rate} onChange={e => setDexa('resting_metabolic_rate', e.target.value)} className="input" /></Field>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <Field label="Notes">
              <textarea value={dexaForm.notes} onChange={e => setDexa('notes', e.target.value)} rows={3} className="input w-full" placeholder="Observations, comparisons to previous scan, action items..." />
            </Field>
          </div>

          <button type="submit" disabled={saving} className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-700 disabled:opacity-50 transition-colors">
            {saving ? 'Saving...' : 'Save DEXA Scan'}
          </button>
        </form>
      )}

      {tab === 'hr' && (
        <form onSubmit={saveHRZones} className="space-y-5">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">HR Zone Inputs</h2>
            <p className="text-sm text-gray-500 mb-4">
              Enter either a <strong>measured max HR</strong> (from a max effort test or Garmin/Apple Watch) or the client&apos;s age to estimate it.
              Adding resting HR enables the more accurate <strong>Karvonen method</strong>.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <Field label="Age (for estimate)">
                <input type="number" min="18" max="80" value={hrForm.age} onChange={e => setHr('age', e.target.value)} placeholder="42" className="input" />
              </Field>
              <Field label="Measured Max HR" hint="Overrides age estimate">
                <input type="number" min="100" max="230" value={hrForm.max_hr} onChange={e => setHr('max_hr', e.target.value)} placeholder="185" className="input" />
              </Field>
              <Field label="Resting HR (optional)" hint="Enables Karvonen method">
                <input type="number" min="30" max="100" value={hrForm.resting_hr} onChange={e => setHr('resting_hr', e.target.value)} placeholder="58" className="input" />
              </Field>
            </div>
          </div>

          {zones && (
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wider">Zone Preview</h2>
              <div className="space-y-2">
                {zones.map(z => (
                  <div key={z.zone} className={`flex items-center gap-4 rounded-lg p-3 ${z.color}`}>
                    <span className="text-xs font-bold text-gray-600 w-14 shrink-0">{z.zone}</span>
                    <span className="text-sm font-semibold text-gray-900 w-28 shrink-0">{z.range}</span>
                    <span className="text-xs text-gray-600">{z.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                {hrForm.resting_hr ? 'Using Karvonen method (heart rate reserve)' : 'Using simple percentage method'}.
                {hrForm.max_hr ? ` Max HR: ${hrForm.max_hr} bpm` : hrForm.age ? ` Estimated max HR: ${220 - parseInt(hrForm.age)} bpm (220 − age)` : ''}
              </p>
            </div>
          )}

          <button type="submit" disabled={saving || !zones} className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-700 disabled:opacity-50 transition-colors">
            {saving ? 'Saving...' : 'Save HR Zones'}
          </button>
        </form>
      )}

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
