export type Category = 'identity' | 'goals' | 'preferences'

export interface Entry {
  id: number
  category: Category
  title: string
  content: string
  tags: string[]
  created_at: string
  updated_at: string
}

export interface EntryInput {
  category: Category
  title: string
  content: string
  tags: string[]
}

export const CATEGORY_LABELS: Record<Category, string> = {
  identity: 'Identity & Values',
  goals: 'Goals & Projects',
  preferences: 'Preferences & Habits',
}

export const CATEGORY_COLORS: Record<Category, string> = {
  identity: 'bg-purple-100 text-purple-800',
  goals: 'bg-blue-100 text-blue-800',
  preferences: 'bg-green-100 text-green-800',
}
