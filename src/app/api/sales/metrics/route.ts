import { NextRequest, NextResponse } from 'next/server'
import { computeDashboard } from '@/lib/sales-metrics'
import { PeriodKey } from '@/types/sales'

const VALID: PeriodKey[] = ['today', 'this_week', 'this_month', 'last_month']

export function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('period') ?? 'last_month'
  const period = (VALID.includes(raw as PeriodKey) ? raw : 'last_month') as PeriodKey
  return NextResponse.json(computeDashboard(period))
}
