import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dex',
  description: 'Your second brain. Everything Claude needs to know about you.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-lg font-bold text-gray-900 tracking-tight">Dex</a>
            <nav className="flex items-center gap-5">
              <a href="/" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Knowledge Base</a>
              <a href="/cfo" className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors">CFO Dashboard</a>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
