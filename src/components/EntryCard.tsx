import Link from 'next/link'
import { Entry } from '@/types'
import CategoryBadge from './CategoryBadge'

export default function EntryCard({ entry }: { entry: Entry }) {
  const preview = entry.content.length > 140
    ? entry.content.slice(0, 140).trim() + '…'
    : entry.content

  return (
    <Link href={`/entries/${entry.id}`} className="block bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-400 hover:shadow-sm transition-all">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug">{entry.title}</h3>
        <CategoryBadge category={entry.category} />
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{preview}</p>
      {entry.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {entry.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
