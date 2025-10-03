import { type UseQueryOptions, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'


export interface OverviewMetricCard {
  title: string
  value: string
  trend?: {
    value: number
    label: string
    isPositive: boolean
  }
  icon: string
  variant: 'blue-light' | 'blue' | 'dark'
}

export interface OverviewMetricsData {
  painters: {
    registered: OverviewMetricCard
    active: OverviewMetricCard
  }
  points: {
    delivered: OverviewMetricCard
    used: OverviewMetricCard
  }
  activities: {
    notes: OverviewMetricCard
    courses: OverviewMetricCard
    findYourPainter: OverviewMetricCard
    vouchers: OverviewMetricCard
  }
}


interface OverviewMetricsParams {
  region?: string
  state?: string
  city?: string
  coordinator?: string
  storeType?: string
  store?: string
  cluster?: string
  startDate?: string
  endDate?: string
  paintersWithCourse?: boolean
  inFindYourPainter?: boolean
  sentNote?: boolean
  redeemed?: boolean
  activityLast30Days?: boolean
  idRevenda?: number
}

export async function fetchOverviewMetrics(params: OverviewMetricsParams = {}): Promise<OverviewMetricsData> {
  const response = await api.get('/overview/metrics', { params })
  return response.data
}


export function useOverviewMetrics(
  params: OverviewMetricsParams = {},
  options?: Partial<UseQueryOptions<OverviewMetricsData, Error>>
) {
  return useQuery({
    queryKey: ['overview-metrics', params],
    queryFn: () => fetchOverviewMetrics(params),
    ...options,
  })
}