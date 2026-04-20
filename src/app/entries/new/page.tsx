import Link from 'next/link'
import EntryForm from '@/components/EntryForm'

export default function NewEntryPage() {
  return (
    <div>
      <div className="mb-6">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">← Back</Link>
        <h1 className="text-xl font-bold text-gray-900 mt-2">New Entry</h1>
        <p className="text-sm text-gray-500 mt-1">Add something Claude should know about you.</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <EntryForm mode="create" />
      </div>
    </div>
  )
}
