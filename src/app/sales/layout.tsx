import type { Metadata } from 'next'
import Sidebar from '@/components/sales/Sidebar'

export const metadata: Metadata = {
  title: 'Revflo — Sales Analytics',
  description: 'CRM sales dashboard: clean, comparable metrics from your pipeline data.',
}

export default function SalesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <div className="mx-auto max-w-6xl px-5 py-6 md:px-8 md:py-8">{children}</div>
      </div>
    </div>
  )
}
