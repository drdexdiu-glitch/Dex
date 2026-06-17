export type ClientPhase = 'foundation' | 'optimization' | 'autopilot' | 'maintenance'
export type ClientStatus = 'active' | 'paused' | 'completed'

export interface Client {
  id: number
  name: string
  email: string
  phone?: string
  age: number
  height_inches: number
  start_date: string
  phase: ClientPhase
  calorie_target?: number
  protein_target?: number
  training_days: number
  notes?: string
  status: ClientStatus
  created_at: string
  updated_at: string
}

export interface ClientInput {
  name: string
  email: string
  phone?: string
  age: number
  height_inches: number
  start_date?: string
  phase?: ClientPhase
  calorie_target?: number
  protein_target?: number
  training_days?: number
  notes?: string
  status?: ClientStatus
}

export interface ClientCheckin {
  id: number
  client_id: number
  week_date: string
  weight_avg?: number
  training_adherence?: number
  nutrition_adherence?: number
  energy_score?: number
  stress_score?: number
  sleep_hours?: number
  biggest_win?: string
  biggest_challenge?: string
  coach_notes?: string
  created_at: string
}

export interface ClientCheckinInput {
  client_id: number
  week_date: string
  weight_avg?: number
  training_adherence?: number
  nutrition_adherence?: number
  energy_score?: number
  stress_score?: number
  sleep_hours?: number
  biggest_win?: string
  biggest_challenge?: string
  coach_notes?: string
}

export interface DexaScan {
  id: number
  client_id: number
  scan_date: string
  total_body_fat_pct?: number
  lean_mass_lbs?: number
  fat_mass_lbs?: number
  visceral_fat_mass_g?: number
  android_fat_pct?: number
  gynoid_fat_pct?: number
  trunk_fat_pct?: number
  arm_lean_lbs?: number
  leg_lean_lbs?: number
  bone_density?: number
  resting_metabolic_rate?: number
  notes?: string
  created_at: string
}

export interface DexaScanInput {
  client_id: number
  scan_date: string
  total_body_fat_pct?: number
  lean_mass_lbs?: number
  fat_mass_lbs?: number
  visceral_fat_mass_g?: number
  android_fat_pct?: number
  gynoid_fat_pct?: number
  trunk_fat_pct?: number
  arm_lean_lbs?: number
  leg_lean_lbs?: number
  bone_density?: number
  resting_metabolic_rate?: number
  notes?: string
}

export interface HRZones {
  id: number
  client_id: number
  max_hr: number
  resting_hr?: number
  zone1_min: number
  zone1_max: number
  zone2_min: number
  zone2_max: number
  zone3_min: number
  zone3_max: number
  zone4_min: number
  zone4_max: number
  zone5_min: number
  zone5_max: number
  updated_at: string
}

export interface CoachingInsight {
  type: 'success' | 'warning' | 'alert' | 'info'
  title: string
  detail: string
  action?: string
}

export const PHASE_LABELS: Record<ClientPhase, string> = {
  foundation: 'Phase 1 — Foundation',
  optimization: 'Phase 2 — Optimization',
  autopilot: 'Phase 3 — Autopilot',
  maintenance: 'Maintenance',
}

export const PHASE_COLORS: Record<ClientPhase, string> = {
  foundation: 'bg-blue-100 text-blue-800',
  optimization: 'bg-purple-100 text-purple-800',
  autopilot: 'bg-green-100 text-green-800',
  maintenance: 'bg-gray-100 text-gray-700',
}

export const STATUS_COLORS: Record<ClientStatus, string> = {
  active: 'bg-green-100 text-green-700',
  paused: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-gray-100 text-gray-600',
}
