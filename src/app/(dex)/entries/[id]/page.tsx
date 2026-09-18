import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEntryById } from '@/lib/db'
import EntryForm from '@/components/EntryForm'
import CategoryBadge from '@/components/CategoryBadge'

interface Props {
  params: { id: string }
}

export default function EditEntryPage({ params }: Props) {
  const entry = getEntryById(Number(params.id))
  if (!entry) notFound()

  return (
    <div>
      <div className="mb-6">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">← Back</Link>
        <div className="flex items-center gap-3 mt-2">
          <h1 className="text-xl font-bold text-gray-900">{entry.title}</h1>
          <CategoryBadge category={entry.category} />
        </div>
        <p className="text-xs text-gray-400 mt-1">Last updated {new Date(entry.updated_at).toLocaleDateString()}</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <EntryForm
          mode="edit"
          initial={{
            id: entry.id,
            category: entry.category,
            title: entry.title,
            content: entry.content,
            tags: entry.tags,
          }}
        />
      </div>
    </div>
  )
}
