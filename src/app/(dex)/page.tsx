import Link from 'next/link'
import { getAllEntries } from '@/lib/db'
import { Category, CATEGORY_LABELS, CATEGORY_COLORS } from '@/types'
import EntryCard from '@/components/EntryCard'
import SyncButton from '@/components/SyncButton'

const ALL_CATEGORIES: Category[] = ['identity', 'goals', 'preferences']

interface Props {
  searchParams: { category?: string }
}

export default function Dashboard({ searchParams }: Props) {
  const activeCategory = searchParams.category as Category | undefined
  const entries = getAllEntries(activeCategory)
  const allEntries = getAllEntries()

  const counts = ALL_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = allEntries.filter((e) => e.category === cat).length
    return acc
  }, {} as Record<Category, number>)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Knowledge Base</h1>
          <p className="text-sm text-gray-500 mt-1">{allEntries.length} {allEntries.length === 1 ? 'entry' : 'entries'} about you</p>
        </div>
        <div className="flex gap-2">
          <SyncButton />
          <Link
            href="/entries/new"
            className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
          >
            + New Entry
          </Link>
        </div>
      </div>

      {/* Category stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {ALL_CATEGORIES.map((cat) => (
          <div key={cat} className="bg-white border border-gray-200 rounded-lg p-3">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-2 ${CATEGORY_COLORS[cat]}`}>
              {CATEGORY_LABELS[cat]}
            </span>
            <p className="text-2xl font-bold text-gray-900">{counts[cat]}</p>
          </div>
        ))}
      </div>

      {/* Category filter */}
      <div className="flex gap-2 mb-5 flex-wrap">
        <Link
          href="/"
          className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${!activeCategory ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 text-gray-600 hover:border-gray-500'}`}
        >
          All ({allEntries.length})
        </Link>
        {ALL_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/?category=${cat}`}
            className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${activeCategory === cat ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-300 text-gray-600 hover:border-gray-500'}`}
          >
            {CATEGORY_LABELS[cat]} ({counts[cat]})
          </Link>
        ))}
      </div>

      {/* Entries */}
      {entries.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📖</p>
          <p className="font-medium text-gray-600">No entries yet</p>
          <p className="text-sm mt-1">Add knowledge about yourself so Claude can understand you better.</p>
          <Link href="/entries/new" className="mt-4 inline-block text-sm text-gray-900 underline">
            Create your first entry
          </Link>
        </div>
      ) : (
        <div className="grid gap-3">
          {entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  )
}
