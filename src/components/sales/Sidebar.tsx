'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV: { section?: string; items: { href: string; label: string; icon: string }[] }[] = [
  {
    items: [
      { href: '/sales', label: 'Dashboard', icon: '▨' },
      { href: '/sales/sources', label: 'Source Performance', icon: '◎' },
      { href: '/sales/integrations', label: 'Integrations', icon: '⌁' },
    ],
  },
  {
    section: 'Elsewhere',
    items: [{ href: '/', label: 'Dex Knowledge Base', icon: '↩' }],
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 shrink-0 border-r border-gray-200 bg-white min-h-screen hidden md:flex md:flex-col">
      <div className="px-5 py-5 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-sky-500 to-indigo-500 text-white text-sm font-bold">
          R
        </span>
        <span className="font-semibold text-gray-900 tracking-tight">Revflo</span>
      </div>

      <nav className="px-3 pb-6 space-y-6">
        {NAV.map((group, gi) => (
          <div key={gi}>
            {group.section && (
              <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                {group.section}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors ${
                        active
                          ? 'bg-indigo-50 text-indigo-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="w-4 text-center text-gray-400">{item.icon}</span>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
