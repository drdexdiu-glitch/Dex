'use client'

import { useState, useMemo, useEffect } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type BizData = { revenue: number; adSpend: number; opex: number }
type Pipeline = { scheduled: number; taken: number; noShow: number; cancelled: number; closed: number }
type PersonalBudget = {
  home: number; utilities: number; cars: number; golf: number
  food: number; travel: number; baby: number; other: number
}
type KidsFund = {
  monthlyUSD: number; balanceUSD: number; childAgeMonths: number
  targetUSD: number; returnPct: number
}
type CFOState = {
  biz: BizData; pipeline: Pipeline; personal: PersonalBudget
  kids: KidsFund; fxRate: number; taxRate: number
}

// ─── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULTS: CFOState = {
  biz: { revenue: 79200, adSpend: 23144.74, opex: 15000 },
  pipeline: { scheduled: 107, taken: 57, noShow: 34, cancelled: 16, closed: 11 },
  personal: { home: 4750, utilities: 230, cars: 3400, golf: 1200, food: 3750, travel: 1000, baby: 0, other: 0 },
  kids: { monthlyUSD: 1500, balanceUSD: 0, childAgeMonths: 0, targetUSD: 150000, returnPct: 7 },
  fxRate: 1.37,
  taxRate: 25,
}

// ─── Math helpers ─────────────────────────────────────────────────────────────

function fmtUSD(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}
function fmtCAD(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n)
}
function fmtN(n: number, dec = 0) {
  return n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })
}
function pct(a: number, b: number) { return b === 0 ? 0 : Math.round((a / b) * 1000) / 10 }
function fv(pmt: number, n: number, r: number, pv: number) {
  if (n <= 0) return pv
  if (r === 0) return pmt * n + pv
  return pmt * ((Math.pow(1 + r, n) - 1) / r) + pv * Math.pow(1 + r, n)
}

// ─── UI primitives ────────────────────────────────────────────────────────────

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 ${className}`}>{children}</div>
}
function SH({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-bold text-gray-800">{title}</h2>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  )
}
function Row({ label, value, status, sub }: { label: string; value: string; status?: 'g' | 'y' | 'r'; sub?: string }) {
  const dot = status ? { g: 'bg-green-400', y: 'bg-yellow-400', r: 'bg-red-400' }[status] : null
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        {dot && <span className={`w-2 h-2 rounded-full shrink-0 ${dot}`} />}
        {label}
      </div>
      <div className="text-right">
        <span className="text-sm font-semibold text-gray-900">{value}</span>
        {sub && <p className="text-xs text-gray-400">{sub}</p>}
      </div>
    </div>
  )
}
function NumInput({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <input
      type="number"
      value={value}
      onChange={e => onChange(parseFloat(e.target.value) || 0)}
      className="w-28 text-right border border-blue-200 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
    />
  )
}
function KPI({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent: string }) {
  return (
    <div className={`rounded-2xl p-4 ${accent}`}>
      <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</p>
      <p className="text-2xl font-black mt-1">{value}</p>
      {sub && <p className="text-xs opacity-60 mt-0.5">{sub}</p>}
    </div>
  )
}
function Alert({ type, title, body, action }: { type: 'r' | 'y' | 'b' | 'g'; title: string; body: string; action?: string }) {
  const s = { r: 'bg-red-50 border-red-200', y: 'bg-amber-50 border-amber-200', b: 'bg-blue-50 border-blue-200', g: 'bg-emerald-50 border-emerald-200' }[type]
  const ic = { r: '🔴', y: '🟡', b: '💡', g: '✅' }[type]
  return (
    <div className={`border rounded-xl p-4 ${s}`}>
      <div className="flex gap-3 items-start">
        <span className="text-base">{ic}</span>
        <div>
          <p className="text-sm font-bold text-gray-800">{title}</p>
          <p className="text-sm text-gray-600 mt-0.5">{body}</p>
          {action && <p className="text-xs font-medium text-gray-500 mt-2">→ {action}</p>}
        </div>
      </div>
    </div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export default function CFODashboard() {
  const [data, setData] = useState<CFOState>(DEFAULTS)
  const [editing, setEditing] = useState(false)
  const [date, setDate] = useState('2026-05-10')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cfo')
      if (raw) setData(JSON.parse(raw))
      const d = localStorage.getItem('cfo_date')
      if (d) setDate(d)
    } catch {}
  }, [])

  function persist(next: CFOState) {
    setData(next)
    try {
      localStorage.setItem('cfo', JSON.stringify(next))
      localStorage.setItem('cfo_date', new Date().toISOString().split('T')[0])
      setDate(new Date().toISOString().split('T')[0])
    } catch {}
  }

  const upB = (k: keyof BizData, v: number) => persist({ ...data, biz: { ...data.biz, [k]: v } })
  const upP = (k: keyof PersonalBudget, v: number) => persist({ ...data, personal: { ...data.personal, [k]: v } })
  const upPipe = (k: keyof Pipeline, v: number) => persist({ ...data, pipeline: { ...data.pipeline, [k]: v } })
  const upK = (k: keyof KidsFund, v: number) => persist({ ...data, kids: { ...data.kids, [k]: v } })

  const c = useMemo(() => {
    const { biz, pipeline: pl, personal, kids, fxRate, taxRate } = data
    const bizGross = biz.revenue - biz.adSpend
    const bizNet = bizGross - biz.opex
    const taxRes = bizNet * taxRate / 100
    const afterTax = bizNet - taxRes
    const showRate = pct(pl.taken, pl.scheduled)
    const noShowRate = pct(pl.noShow, pl.scheduled)
    const cancelRate = pct(pl.cancelled, pl.scheduled)
    const closeRate = pct(pl.closed, pl.taken)
    const avgDeal = pl.closed > 0 ? biz.revenue / pl.closed : 0
    const costPerLive = pl.taken > 0 ? biz.adSpend / pl.taken : 0
    const costPerBooked = pl.scheduled > 0 ? biz.adSpend / pl.scheduled : 0
    const roas = biz.adSpend > 0 ? biz.revenue / biz.adSpend : 0
    const burnCAD = Object.values(personal).reduce((a, b) => a + b, 0)
    const burnUSD = burnCAD / fxRate
    const savings = afterTax - burnUSD
    const monthsLeft = Math.max(0, 216 - kids.childAgeMonths)
    const r = kids.returnPct / 100 / 12
    const kidsFV = fv(kids.monthlyUSD, monthsLeft, r, kids.balanceUSD)
    const onTrack = kidsFV >= kids.targetUSD
    const neededPMT = monthsLeft > 0 && r > 0
      ? (kids.targetUSD - kids.balanceUSD * Math.pow(1 + r, monthsLeft)) * r / (Math.pow(1 + r, monthsLeft) - 1)
      : 0
    const cesg = Math.min(500, kids.monthlyUSD * fxRate * 12 * 0.2)
    return {
      bizGross, bizNet, taxRes, afterTax,
      showRate, noShowRate, cancelRate, closeRate,
      avgDeal, costPerLive, costPerBooked, roas,
      burnCAD, burnUSD, savings,
      monthsLeft, kidsFV, kidsFVCAD: kidsFV * fxRate, onTrack, neededPMT, cesg,
    }
  }, [data])

  const personalItems: Array<[string, keyof PersonalBudget, number]> = [
    ['Home (mortgage / rent)', 'home', 5000],
    ['Utilities & Phone', 'utilities', 300],
    ['Cars (payments + insurance)', 'cars', 3000],
    ['Golf', 'golf', 800],
    ['Food & Dining', 'food', 2500],
    ['Travel', 'travel', 800],
    ['Baby (new)', 'baby', 0],
    ['Other', 'other', 0],
  ]

  const barColors: Record<keyof PersonalBudget, string> = {
    home: 'bg-blue-500', utilities: 'bg-gray-400', cars: 'bg-red-500',
    golf: 'bg-green-500', food: 'bg-orange-500', travel: 'bg-purple-500',
    baby: 'bg-pink-500', other: 'bg-gray-300',
  }

  const upsideRevenue = Math.round(data.pipeline.scheduled * 0.70 * 0.28 * c.avgDeal)
  const netSurplus = c.savings - data.kids.monthlyUSD

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Personal CFO Dashboard</h1>
          <p className="text-sm text-gray-400 mt-0.5">Updated {date} · 1 USD = {data.fxRate} CAD</p>
        </div>
        <button
          onClick={() => setEditing(!editing)}
          className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all ${editing ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          {editing ? '✓ Done' : '✏ Edit Numbers'}
        </button>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3">
        <KPI label="Monthly Revenue" value={fmtUSD(data.biz.revenue)} sub="USD · cash collected" accent="bg-slate-900 text-white" />
        <KPI label="Net Profit" value={fmtUSD(c.bizNet)} sub={`${fmtN(c.bizNet / data.biz.revenue * 100, 1)}% margin`} accent="bg-emerald-500 text-white" />
        <KPI label="Personal Burn" value={fmtCAD(c.burnCAD)} sub={`≈ ${fmtUSD(c.burnUSD)}`} accent="bg-amber-100 text-amber-900" />
        <KPI
          label="Monthly Surplus"
          value={fmtUSD(Math.max(0, netSurplus))}
          sub={netSurplus > 0 ? 'after expenses & kids fund' : '⚠ Deficit'}
          accent={netSurplus > 15000 ? 'bg-blue-600 text-white' : netSurplus > 0 ? 'bg-blue-100 text-blue-900' : 'bg-red-100 text-red-900'}
        />
      </div>

      {/* Business P&L + Pipeline */}
      <div className="grid md:grid-cols-2 gap-4">

        {/* P&L */}
        <Card>
          <SH title="Business P&L" sub="USD · this period" />
          <Row label="Revenue" value={fmtUSD(data.biz.revenue)} />
          <Row label="− Ad Spend" value={`−${fmtUSD(data.biz.adSpend)}`} status={c.roas > 3 ? 'g' : 'y'} sub={`${fmtN(c.roas, 2)}x ROAS`} />
          <Row label="− Operating Expenses" value={`−${fmtUSD(data.biz.opex)}`} />
          <div className="pt-2 mt-1 border-t border-gray-200 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-gray-700">Net Profit</span>
              <span className="font-bold text-emerald-600">{fmtUSD(c.bizNet)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>Tax Reserve ({data.taxRate}%)</span>
              <span className="text-red-400">−{fmtUSD(c.taxRes)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-100 pt-1">
              <span className="text-gray-900">After-Tax Take-Home</span>
              <span className="text-blue-700">{fmtUSD(c.afterTax)}</span>
            </div>
          </div>
          {editing && (
            <div className="mt-3 space-y-2 pt-3 border-t border-dashed border-gray-200">
              <p className="text-xs font-medium text-gray-400 uppercase">Edit</p>
              {(['revenue', 'adSpend', 'opex'] as (keyof BizData)[]).map(k => (
                <div key={k} className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">{k === 'adSpend' ? 'Ad Spend' : k === 'opex' ? 'Operating Costs' : 'Revenue'}</span>
                  <NumInput value={data.biz[k]} onChange={v => upB(k, v)} />
                </div>
              ))}
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Tax Rate %</span>
                <NumInput value={data.taxRate} onChange={v => persist({ ...data, taxRate: v })} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">USD/CAD Rate</span>
                <NumInput value={data.fxRate} onChange={v => persist({ ...data, fxRate: v })} />
              </div>
            </div>
          )}
        </Card>

        {/* Pipeline */}
        <Card>
          <SH title="Sales Pipeline" sub="Call funnel" />
          <div className="flex gap-1.5 mb-4 text-center">
            {[
              { l: 'Booked', n: data.pipeline.scheduled, cls: 'bg-slate-100 text-slate-700' },
              { l: 'Live', n: data.pipeline.taken, cls: 'bg-blue-100 text-blue-700' },
              { l: 'Closed', n: data.pipeline.closed, cls: 'bg-emerald-100 text-emerald-700' },
            ].map(({ l, n, cls }) => (
              <div key={l} className={`flex-1 rounded-xl py-2.5 ${cls}`}>
                <div className="text-xl font-black">{n}</div>
                <div className="text-xs font-medium">{l}</div>
              </div>
            ))}
          </div>
          <Row label="Show Rate" value={`${c.showRate}%`} status={c.showRate >= 65 ? 'g' : c.showRate >= 50 ? 'y' : 'r'} sub="Target: 65%+" />
          <Row label="No-Show Rate" value={`${c.noShowRate}%`} status={c.noShowRate <= 20 ? 'g' : c.noShowRate <= 30 ? 'y' : 'r'} sub="Target: <20%" />
          <Row label="Close Rate" value={`${c.closeRate}%`} status={c.closeRate >= 25 ? 'g' : c.closeRate >= 15 ? 'y' : 'r'} sub="Target: 25%+" />
          <Row label="Cost per Live Call" value={fmtUSD(c.costPerLive)} />
          <Row label="Avg Deal Size" value={fmtUSD(c.avgDeal)} />
          <div className="mt-3 bg-blue-50 rounded-xl p-3">
            <p className="text-xs font-bold text-blue-700 mb-0.5">Upside: 70% show + 28% close</p>
            <p className="text-lg font-black text-blue-900">{fmtUSD(upsideRevenue)}</p>
            <p className="text-xs text-blue-600">revenue potential · same ad spend</p>
          </div>
          {editing && (
            <div className="mt-3 space-y-2 pt-3 border-t border-dashed border-gray-200">
              <p className="text-xs font-medium text-gray-400 uppercase">Edit Pipeline</p>
              {(['scheduled', 'taken', 'noShow', 'cancelled', 'closed'] as (keyof Pipeline)[]).map(k => (
                <div key={k} className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 capitalize">{k}</span>
                  <NumInput value={data.pipeline[k]} onChange={v => upPipe(k, v)} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Personal Budget */}
      <Card>
        <SH title="Personal Budget" sub="Monthly spend · CAD" />
        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3 space-y-0">
            {personalItems.map(([label, key, softCap]) => (
              <div key={key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  {label}
                  {softCap > 0 && data.personal[key] > softCap * 1.2 && (
                    <span className="text-xs px-1.5 py-0.5 bg-orange-100 text-orange-600 rounded-full font-medium">High</span>
                  )}
                </div>
                {editing
                  ? <NumInput value={data.personal[key]} onChange={v => upP(key, v)} />
                  : <span className="text-sm font-semibold text-gray-900">{fmtCAD(data.personal[key])}</span>
                }
              </div>
            ))}
            <div className="flex justify-between py-2 border-t border-gray-200 mt-1">
              <span className="text-sm font-bold text-gray-800">Total</span>
              <span className="text-sm font-bold text-red-600">{fmtCAD(c.burnCAD)}</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-medium text-gray-400 uppercase mb-3">Breakdown</p>
            <div className="space-y-2">
              {personalItems
                .filter(([, k]) => data.personal[k] > 0)
                .map(([label, key]) => {
                  const w = Math.max(4, Math.round(data.personal[key] / c.burnCAD * 100))
                  return (
                    <div key={key} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-14 shrink-0 truncate">{label.split(' ')[0]}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-3">
                        <div className={`h-3 rounded-full ${barColors[key]}`} style={{ width: `${w}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 w-8 text-right">{w}%</span>
                    </div>
                  )
                })}
            </div>
            <div className="mt-4 bg-gray-50 rounded-xl p-3 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">In USD (÷{data.fxRate})</span>
                <span className="font-bold text-gray-900">{fmtUSD(c.burnUSD)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">% of net profit</span>
                <span className={`font-bold ${c.burnUSD / c.bizNet < 0.35 ? 'text-green-600' : 'text-orange-500'}`}>
                  {fmtN(c.burnUSD / c.bizNet * 100, 1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Cash Flow */}
      <Card>
        <SH title="Monthly Cash Flow" sub="Where every dollar goes" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-emerald-50 rounded-xl p-3">
            <p className="text-xs text-gray-400 font-medium">After-Tax In</p>
            <p className="text-xl font-black text-emerald-700">{fmtUSD(c.afterTax)}</p>
          </div>
          <div className="bg-red-50 rounded-xl p-3">
            <p className="text-xs text-gray-400 font-medium">Personal Burn</p>
            <p className="text-xl font-black text-red-600">−{fmtUSD(c.burnUSD)}</p>
            <p className="text-xs text-gray-400">{fmtCAD(c.burnCAD)}</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-3">
            <p className="text-xs text-gray-400 font-medium">Kids Fund</p>
            <p className="text-xl font-black text-purple-700">−{fmtUSD(data.kids.monthlyUSD)}</p>
          </div>
          <div className={`rounded-xl p-3 ${netSurplus > 0 ? 'bg-blue-600 text-white' : 'bg-red-100'}`}>
            <p className={`text-xs font-medium ${netSurplus > 0 ? 'text-blue-200' : 'text-gray-400'}`}>Net Surplus</p>
            <p className="text-xl font-black">{fmtUSD(Math.max(0, netSurplus))}</p>
            <p className={`text-xs ${netSurplus > 0 ? 'text-blue-200' : 'text-gray-400'}`}>
              {fmtUSD(netSurplus * 12)} / yr
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs font-medium text-gray-400 uppercase mb-3">Recommended Monthly Allocation</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { l: 'Tax Reserve', v: fmtUSD(c.taxRes), note: `${data.taxRate}% of profit`, cls: 'bg-red-50 text-red-800' },
              { l: 'Kids RESP', v: fmtUSD(data.kids.monthlyUSD), note: 'Education fund', cls: 'bg-purple-50 text-purple-800' },
              { l: 'Emergency Buffer', v: fmtUSD(2000), note: 'Build 6-mo runway', cls: 'bg-amber-50 text-amber-800' },
              { l: 'TFSA / Invest', v: fmtUSD(3000), note: 'Long-term wealth', cls: 'bg-blue-50 text-blue-800' },
            ].map(({ l, v, note, cls }) => (
              <div key={l} className={`rounded-xl p-3 ${cls}`}>
                <p className="text-xs font-semibold">{l}</p>
                <p className="text-base font-black mt-0.5">{v}</p>
                <p className="text-xs opacity-60 mt-0.5">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Kids Education Fund */}
      <Card>
        <SH title="Kids Education Fund" sub="RESP · 18-year compound projection" />
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="space-y-2.5">
              {([
                ['Monthly Contribution (USD)', 'monthlyUSD'],
                ['Current Balance (USD)', 'balanceUSD'],
                ["Child's Age (months)", 'childAgeMonths'],
                ['Target at Age 18 (USD)', 'targetUSD'],
                ['Expected Annual Return %', 'returnPct'],
              ] as Array<[string, keyof KidsFund]>).map(([label, key]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{label}</span>
                  {editing
                    ? <NumInput value={data.kids[key]} onChange={v => upK(key, v)} />
                    : <span className="text-sm font-bold text-gray-900">{fmtN(data.kids[key])}{key === 'returnPct' ? '%' : ''}</span>
                  }
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Months to age 18</span>
                <span className="text-sm font-bold">{c.monthsLeft}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Projected at 18 (USD)</span>
                <span className={`text-sm font-bold ${c.onTrack ? 'text-emerald-600' : 'text-orange-500'}`}>
                  {fmtUSD(c.kidsFV)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Projected at 18 (CAD)</span>
                <span className="text-sm font-semibold text-gray-700">{fmtCAD(c.kidsFVCAD)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Status</span>
                <span className={`text-sm font-bold ${c.onTrack ? 'text-emerald-600' : 'text-orange-500'}`}>
                  {c.onTrack ? '✓ On track' : `Need ${fmtUSD(c.neededPMT)}/mo`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">CESG Govt Grant (CAD/yr)</span>
                <span className="text-sm font-bold text-purple-600">+{fmtCAD(c.cesg)}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-400 uppercase mb-3">Growth Milestones</p>
            <div className="space-y-1.5">
              {[1, 3, 5, 10, 15, 18].map(yr => {
                const months = yr * 12 - data.kids.childAgeMonths
                if (months <= 0) return null
                const r = data.kids.returnPct / 100 / 12
                const projected = fv(data.kids.monthlyUSD, months, r, data.kids.balanceUSD)
                const contributed = data.kids.monthlyUSD * months + data.kids.balanceUSD
                const gain = projected - contributed
                const ageAtPoint = Math.floor((data.kids.childAgeMonths + months) / 12)
                return (
                  <div key={yr} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                    <div>
                      <span className="text-sm font-semibold text-gray-700">Age {ageAtPoint}</span>
                      <span className="text-xs text-gray-400 ml-1.5">+{yr}yr</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{fmtUSD(projected)}</p>
                      <p className="text-xs text-emerald-600">+{fmtUSD(gain)} growth</p>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-3 bg-purple-50 rounded-xl p-3">
              <p className="text-xs font-bold text-purple-700">RESP Key Fact</p>
              <p className="text-xs text-purple-600 mt-0.5">
                Contribute ≥ $208 CAD/mo ($2,500/yr) to get the full $500 CAD CESG govt grant annually.
                Lifetime RESP limit: $50,000 CAD per child.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* CFO Alerts */}
      <Card>
        <SH title="CFO Alerts" sub="Priority actions this month" />
        <div className="space-y-3">
          {c.showRate < 65 && (
            <Alert type="r"
              title={`Show Rate ${c.showRate}% — fix this first`}
              body={`You're paying ${fmtUSD(c.costPerBooked)} per booked call but ${fmtN(100 - c.showRate, 1)}% of leads don't show. That's roughly ${fmtUSD(data.biz.adSpend * (1 - c.showRate / 100))} in wasted spend. Fixing show rate to 65% adds ~${Math.round(data.pipeline.scheduled * (0.65 - c.showRate / 100))} more live calls per month at zero extra cost.`}
              action="Add SMS + email reminders 24h and 1h before. Cut booking lag to <72h. Add a confirmation step."
            />
          )}
          {c.closeRate < 25 && (
            <Alert type="y"
              title={`Close Rate ${c.closeRate}% — revenue being left behind`}
              body={`At 25% close you'd convert ${Math.round(data.pipeline.taken * 0.25)} deals vs. ${data.pipeline.closed} now — that's ${fmtUSD((Math.round(data.pipeline.taken * 0.25) - data.pipeline.closed) * c.avgDeal)} extra from the exact same lead pool.`}
              action="Review call recordings weekly. Sharpen objection handling. Add urgency and a clear next step on every call."
            />
          )}
          <Alert type="r"
            title="Tax Reserve: Open a Dedicated Account Today"
            body={`Set aside ${fmtUSD(c.taxRes)}/month (${data.taxRate}%). Annualized that's ${fmtUSD(c.taxRes * 12)} due. If you're not incorporated, talk to your accountant — a corp + salary/dividend split likely saves you significantly at your income level.`}
            action="Open a separate USD account labelled 'Tax Reserve'. Auto-transfer on the 1st each month."
          />
          <Alert type="y"
            title="Food Is Your Biggest Variable Cost"
            body={`${fmtCAD(data.personal.food)}/month on food. Trimming to $2,500 CAD saves ${fmtCAD(Math.max(0, data.personal.food - 2500))}/month (${fmtUSD(Math.max(0, data.personal.food - 2500) / data.fxRate)}) with minimal lifestyle impact.`}
            action="Set a weekly grocery + dining budget. Put all food on a cashback card."
          />
          <Alert type="b"
            title="Baby Budget: Plan Before the Birth"
            body="First-year baby costs in Canada run $500–1,200 CAD/month (diapers, formula, gear, childcare deposits). Add the line item now so the cash flow shift feels planned, not shocking."
            action="Set $800 CAD/month in the baby budget line today and start accruing it."
          />
          <Alert type="g"
            title="The Business Fundamentals Are Strong"
            body={`${fmtUSD(c.bizNet)} net profit at ${fmtN(c.bizNet / data.biz.revenue * 100, 1)}% margin is excellent. With show rate at 70% and close rate at 28% you could reach ${fmtUSD(upsideRevenue)}/month on the exact same ad spend — that's your highest-ROI lever right now.`}
            action="Optimize the sales funnel before increasing ad spend."
          />
        </div>
      </Card>

    </div>
  )
}
