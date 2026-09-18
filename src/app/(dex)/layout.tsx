export default function DexLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="text-lg font-bold text-gray-900 tracking-tight">Dex</a>
          <div className="flex items-center gap-4">
            <a href="/sales" className="text-xs text-gray-500 hover:text-gray-900">Sales Dashboard →</a>
            <span className="text-xs text-gray-400">Personal Knowledge Base</span>
          </div>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
